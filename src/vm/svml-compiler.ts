import es, { type BinaryExpression, type UnaryExpression } from 'estree'

import { UNKNOWN_LOCATION } from '../constants'
import { ConstAssignment, UndefinedVariable } from '../errors/errors'
import { parse } from '../parser/parser'
import {
  CONSTANT_PRIMITIVES,
  generatePrimitiveFunctionCode,
  INTERNAL_FUNCTIONS,
  PRIMITIVE_FUNCTION_NAMES,
  vmPrelude
} from '../stdlib/vm.prelude'
import type { Context, ContiguousArrayElements, Node, NodeTypeToNode } from '../types'
import * as create from '../utils/ast/astCreator'
import { getSourceVariableDeclaration } from '../utils/ast/helpers'
import { recursive, simple } from '../utils/ast/walkers'
import OpCodes from './opcodes'

const VALID_UNARY_OPERATORS: { [op in UnaryExpression['operator']]?: OpCodes } = {
  '!': OpCodes.NOTG,
  '-': OpCodes.NEGG
}

const VALID_BINARY_OPERATORS: { [op in BinaryExpression['operator']]?: OpCodes } = {
  '+': OpCodes.ADDG,
  '-': OpCodes.SUBG,
  '*': OpCodes.MULG,
  '/': OpCodes.DIVG,
  '%': OpCodes.MODG,
  '<': OpCodes.LTG,
  '>': OpCodes.GTG,
  '<=': OpCodes.LEG,
  '>=': OpCodes.GEG,
  '===': OpCodes.EQG,
  '!==': OpCodes.NEQG
}

export type Offset = number // instructions to skip
export type Address = [
  number, // function index
  number? // instruction index within function; optional
]
export type Instruction = [OpCodes, Argument?, Argument?]
export type Argument = number | boolean | string | Offset | Address
export type SVMFunction = [
  number, // stack size
  number, // environment size
  number, // number of arguments
  Instruction[] // code
]
export type Program = [
  number, // index of entry point function
  SVMFunction[]
]

// Array of function headers in the compiled program
let SVMFunctions: SVMFunction[] = []
function updateFunction(index: number, stackSize: number, ins: Instruction[]) {
  const f = SVMFunctions[index]
  f[0] = stackSize
  f[3] = ins
}

// Individual function's machine code
let functionCode: Instruction[] = []
// three insert functions (nullary, unary, binary)
function addNullaryInstruction(opCode: OpCodes) {
  const ins: Instruction = [opCode]
  functionCode.push(ins)
}

function addUnaryInstruction(opCode: OpCodes, arg1: Argument) {
  const ins: Instruction = [opCode, arg1]
  functionCode.push(ins)
}

function addBinaryInstruction(opCode: OpCodes, arg1: Argument, arg2: Argument) {
  const ins: Instruction = [opCode, arg1, arg2]
  functionCode.push(ins)
}

type CompileTask = [es.BlockStatement | es.Program, Address, Map<string, EnvEntry>[]]
// toCompile stack keeps track of remaining compiler work:
// these are function bodies that still need to be compiled
let toCompile: CompileTask[] = []
function popToCompile(): CompileTask {
  const next = toCompile.pop()
  if (!next) {
    throw new Error('Unable to compile')
  }
  return next
}
function pushToCompile(task: CompileTask) {
  toCompile.push(task)
}

// to compile a function body, we need an index table
// to get the environment indices for each name
// (parameters, globals and locals)
// Each compile function returns the max operand stack
// size needed for running the code. When compilation of
// a function body is done, the function continueToCompile
// writes the max operand stack size and the address of the
// function body to the given addresses.
// must ensure body passed in is something that has an array of nodes
// Program or BlockStatement

function makeToCompileTask(
  body: es.BlockStatement | es.Program,
  functionAddress: Address,
  indexTable: Map<string, EnvEntry>[]
): CompileTask {
  return [body, functionAddress, indexTable]
}
function toCompileTaskBody(toCompileTask: CompileTask): es.BlockStatement | es.Program {
  return toCompileTask[0]
}
function toCompileTaskFunctionAddress(toCompileTask: CompileTask): Address {
  return toCompileTask[1]
}
function toCompileTaskIndexTable(toCompileTask: CompileTask): Map<string, EnvEntry>[] {
  return toCompileTask[2]
}

// indexTable keeps track of environment addresses
// assigned to names
function makeEmptyIndexTable(): Map<string, EnvEntry>[] {
  return []
}
function makeIndexTableWithPrimitivesAndInternals(
  vmInternalFunctions?: string[]
): Map<string, EnvEntry>[] {
  const names = new Map<string, EnvEntry>()
  for (let i = 0; i < PRIMITIVE_FUNCTION_NAMES.length; i++) {
    const name = PRIMITIVE_FUNCTION_NAMES[i]
    names.set(name, { index: i, isVar: false, type: 'primitive' })
  }
  if (vmInternalFunctions) {
    for (let i = 0; i < vmInternalFunctions.length; i++) {
      const name = vmInternalFunctions[i]
      names.set(name, { index: i, isVar: false, type: 'internal' })
    }
  }
  return extendIndexTable(makeEmptyIndexTable(), names)
}
function extendIndexTable(indexTable: Map<string, EnvEntry>[], names: Map<string, EnvEntry>) {
  return indexTable.concat([names])
}
function indexOf(indexTable: Map<string, EnvEntry>[], node: es.Identifier) {
  const name = node.name
  for (let i = indexTable.length - 1; i >= 0; i--) {
    if (indexTable[i].has(name)) {
      const envLevel = indexTable.length - 1 - i
      const { index, isVar, type } = indexTable[i].get(name)!
      return { envLevel, index, isVar, type }
    }
  }
  throw new UndefinedVariable(name, node)
}

// a small complication: the toplevel function
// needs to return the value of the last statement
let toplevel = true

const toplevelReturnNodes = new Set([
  'Literal',
  'UnaryExpression',
  'BinaryExpression',
  'CallExpression',
  'Identifier',
  'ArrayExpression',
  'LogicalExpression',
  'MemberExpression',
  'AssignmentExpression',
  'ArrowFunctionExpression',
  'IfStatement',
  'VariableDeclaration'
])

function continueToCompile() {
  while (toCompile.length !== 0) {
    const nextToCompile = popToCompile()
    const functionAddress = toCompileTaskFunctionAddress(nextToCompile)
    const indexTable = toCompileTaskIndexTable(nextToCompile)
    const body = toCompileTaskBody(nextToCompile) as TaggedBlockStatement
    body.isFunctionBlock = true
    const { maxStackSize } = compile(body, indexTable, true)

    const functionIndex = functionAddress[0]
    updateFunction(functionIndex, maxStackSize, functionCode)
    functionCode = []
    toplevel = false
  }
}
interface EnvEntry {
  index: number
  isVar: boolean
  type?: 'primitive' | 'internal' // for functions
}

// extracts all name declarations within a function or block,
// renaming every declaration if rename is true.
// if rename is true, rename to name_line_col and recursively rename identifiers in ast if no same scope declaration
// (check for variable, function declaration in each block. Check for params in each function call)
// for any duplicates, rename recursively within scope
// recurse for any blocks with rename = true
function extractAndRenameNames(
  baseNode: es.BlockStatement | es.Program,
  names: Map<string, EnvEntry>,
  rename: boolean = true
) {
  // get all declared names of current scope and keep track of names to rename
  const namesToRename = new Map<string, string>()
  for (const stmt of baseNode.body) {
    if (stmt.type === 'VariableDeclaration') {
      let {
        id: { name }
      } = getSourceVariableDeclaration(stmt)

      if (rename) {
        const loc = (stmt.loc ?? UNKNOWN_LOCATION).start
        const oldName = name
        do {
          name = `${name}-${loc.line}-${loc.column}`
        } while (names.has(name))
        namesToRename.set(oldName, name)
      }
      const isVar = stmt.kind === 'let'
      const index = names.size
      names.set(name, { index, isVar })
    } else if (stmt.type === 'FunctionDeclaration') {
      const node = stmt
      if (node.id === null) {
        throw new Error(
          'Encountered a FunctionDeclaration node without an identifier. This should have been caught when parsing.'
        )
      }
      let name = node.id.name
      if (rename) {
        const loc = (node.loc ?? UNKNOWN_LOCATION).start
        const oldName = name
        do {
          name = `${name}-${loc.line}-${loc.column}`
        } while (names.has(name))
        namesToRename.set(oldName, name)
      }
      const isVar = false
      const index = names.size
      names.set(name, { index, isVar })
    }
  }

  // rename all references within blocks if nested block does not redeclare name
  renameVariables(baseNode, namesToRename)

  // recurse for blocks. Need to manually add all cases to recurse
  for (const stmt of baseNode.body) {
    if (stmt.type === 'BlockStatement') {
      extractAndRenameNames(stmt, names, true)
    }
    if (stmt.type === 'IfStatement') {
      let nextAlt = stmt as es.IfStatement | es.BlockStatement
      while (nextAlt.type === 'IfStatement') {
        // if else if...
        const { consequent, alternate } = nextAlt
        extractAndRenameNames(consequent as es.BlockStatement, names, true)
        // Source spec must have alternate
        nextAlt = alternate as es.IfStatement | es.BlockStatement
      }
      extractAndRenameNames(nextAlt, names, true)
    }
    if (stmt.type === 'WhileStatement') {
      extractAndRenameNames(stmt.body as es.BlockStatement, names, true)
    }
  }
  return names
}

// rename variables if nested scope does not redeclare names
// redeclaration occurs on VariableDeclaration and FunctionDeclaration
function renameVariables(
  baseNode: es.BlockStatement | es.Program,
  namesToRename: Map<string, string>
) {
  if (namesToRename.size === 0) return
  let baseScope = true

  function recurseBlock(
    node: es.BlockStatement,
    inactive: Set<string>,
    c: (node: Node, state: Set<string>) => void
  ) {
    // get names in current scope
    const locals = getLocalsInScope(node)
    // add names to state
    const oldActive = new Set(inactive)
    for (const name of locals) {
      inactive.add(name)
    }
    // recurse
    for (const stmt of node.body) {
      c(stmt, inactive)
    }
    // reset state to normal
    for (const name of locals) {
      if (oldActive.has(name)) {
        continue
      }
      inactive.delete(name) // delete if not in old scope
    }
  }

  recursive(baseNode, new Set<string>(), {
    VariablePattern(node: es.Identifier, inactive, _c) {
      // for declarations
      const name = node.name
      if (inactive.has(name)) {
        return
      }
      if (namesToRename.has(name)) {
        node.name = namesToRename.get(name)!
      }
    },
    Identifier(node: es.Identifier, inactive, _c) {
      // for lone references
      const name = node.name
      if (inactive.has(name)) {
        return
      }
      if (namesToRename.has(name)) {
        node.name = namesToRename.get(name)!
      }
    },
    BlockStatement(node: es.BlockStatement, inactive, c) {
      if (baseScope) {
        baseScope = false
        for (const stmt of node.body) {
          c(stmt, inactive)
        }
      } else {
        recurseBlock(node, inactive, c)
      }
    },
    IfStatement(node: es.IfStatement, inactive, c) {
      c(node.test, inactive)
      let nextAlt = node as es.IfStatement | es.BlockStatement
      while (nextAlt.type === 'IfStatement') {
        const { consequent, alternate } = nextAlt
        recurseBlock(consequent as es.BlockStatement, inactive, c)
        c(nextAlt.test, inactive)
        nextAlt = alternate as es.IfStatement | es.BlockStatement
      }
      recurseBlock(nextAlt, inactive, c)
    },
    Function(node: es.Function, inactive, c) {
      if (node.type === 'FunctionDeclaration') {
        if (node.id === null) {
          throw new Error(
            'Encountered a FunctionDeclaration node without an identifier. This should have been caught when parsing.'
          )
        }
        c(node.id, inactive)
      }
      const oldActive = new Set(inactive)
      const locals = new Set<string>()
      for (const param of node.params) {
        const id = param as es.Identifier
        locals.add(id.name)
      }
      for (const name of locals) {
        inactive.add(name)
      }
      c(
        node.body,
        inactive,
        node.type === 'ArrowFunctionExpression' && node.expression ? 'Expression' : 'Statement'
      )
      for (const name of locals) {
        if (oldActive.has(name)) {
          continue
        }
        inactive.delete(name) // delete if not in old scope
      }
    },
    WhileStatement(node: es.WhileStatement, inactive, c) {
      c(node.test, inactive)
      recurseBlock(node.body as es.BlockStatement, inactive, c)
    }
  })
}

function getLocalsInScope(node: es.BlockStatement | es.Program) {
  const locals = new Set<string>()
  for (const stmt of node.body) {
    if (stmt.type === 'VariableDeclaration') {
      const {
        id: { name }
      } = getSourceVariableDeclaration(stmt)
      locals.add(name)
    } else if (stmt.type === 'FunctionDeclaration') {
      if (stmt.id === null) {
        throw new Error(
          'Encountered a FunctionDeclaration node without an identifier. This should have been caught when parsing.'
        )
      }
      const name = stmt.id.name
      locals.add(name)
    }
  }
  return locals
}

function compileArguments(exprs: Node[], indexTable: Map<string, EnvEntry>[]) {
  let maxStackSize = 0
  for (let i = 0; i < exprs.length; i++) {
    const { maxStackSize: curExpSize } = compile(exprs[i], indexTable, false)
    maxStackSize = Math.max(i + curExpSize, maxStackSize)
  }
  return maxStackSize
}

// tuple of loop type, breaks, continues and continueDestinationIndex
// break and continue need to know how much to offset for the branch
// instruction. When compiling the individual instruction, that info
// is not available, so need to keep track of the break and continue
// instruction's index to update the offset when the compiler finishes
// compiling the loop. We need to keep track of continue destination as
// a for loop needs to know where the assignment instructions are.
// This works because of the way a for loop is transformed to a while loop.
// If the loop is a for loop, the last statement in the while loop block
// is always the assignment expression
let loopTracker: ['for' | 'while', number[], number[], number][] = []
const LOOP_TYPE = 0
const BREAK_INDEX = 1
const CONT_INDEX = 2
const CONT_DEST_INDEX = 3

type TaggedWhileStatement = es.WhileStatement & { isFor?: boolean }

// tag loop blocks when compiling. Untagged (i.e. undefined) would mean
// the block is not a loop block.
// for loop blocks, need to ensure the last statement is also popped to prevent
// stack overflow. also note that compileStatements for loop blocks will always
// have insertFlag: false
// need to detect function blocks due to compilation issues with empty blocks.
// compiler does not know when to return
type TaggedBlockStatement = (es.Program | es.BlockStatement) & {
  isLoopBlock?: boolean
  isFunctionBlock?: boolean
}

// used to compile block bodies
function compileStatements(
  node: TaggedBlockStatement,
  indexTable: Map<string, EnvEntry>[],
  insertFlag: boolean
) {
  const statements = node.body
  let maxStackSize = 0
  for (let i = 0; i < statements.length; i++) {
    if (
      node.isLoopBlock &&
      i === statements.length - 1 &&
      loopTracker[loopTracker.length - 1][LOOP_TYPE] === 'for'
    ) {
      loopTracker[loopTracker.length - 1][CONT_DEST_INDEX] = functionCode.length
    }
    const { maxStackSize: curExprSize } = compile(
      statements[i],
      indexTable,
      i === statements.length - 1 ? insertFlag : false
    )
    if (i !== statements.length - 1 || node.isLoopBlock) {
      addNullaryInstruction(OpCodes.POPG)
    }
    maxStackSize = Math.max(maxStackSize, curExprSize)
  }
  if (statements.length === 0 && !node.isLoopBlock) {
    addNullaryInstruction(OpCodes.LGCU)
    if (insertFlag || node.isFunctionBlock) {
      addNullaryInstruction(OpCodes.RETG)
    }
    maxStackSize++
  }
  return { maxStackSize, insertFlag: false }
}

type NodeCompiler<T extends Node> = (
  node: T,
  indexTable: Map<string, EnvEntry>[],
  insertFlag: boolean,
  isTailCallPosition?: boolean
) => ReturnType<typeof compileStatements>

type Compilers = {
  [K in Node['type']]?: NodeCompiler<NodeTypeToNode<K>>
}

// each compiler should return a maxStackSize
const compilers: Compilers = {
  // array declarations
  ArrayExpression(node, indexTable, insertFlag) {
    addNullaryInstruction(OpCodes.NEWA)
    const elements = node.elements as ContiguousArrayElements
    let maxStackSize = 1
    for (let i = 0; i < elements.length; i++) {
      // special case when element wasnt specified
      // i.e. [,]. Treat as undefined element
      if (elements[i] === null) {
        continue
      }
      // keep the array in the stack
      addNullaryInstruction(OpCodes.DUP)
      addUnaryInstruction(OpCodes.LGCI, i)
      const { maxStackSize: m1 } = compile(elements[i], indexTable, false)
      addNullaryInstruction(OpCodes.STAG)
      maxStackSize = Math.max(1 + 2 + m1, maxStackSize)
    }
    return { maxStackSize, insertFlag }
  },
  ArrowFunctionExpression(node, indexTable, insertFlag) {
    // node.body is either a block statement or a single node to return
    const bodyNode =
      node.body.type === 'BlockStatement'
        ? node.body
        : create.blockStatement([create.returnStatement(node.body)])
    const names = new Map<string, EnvEntry>()
    for (let param of node.params) {
      param = param as es.Identifier
      const index = names.size
      names.set(param.name, { index, isVar: true })
    }
    extractAndRenameNames(bodyNode, names)
    const extendedIndexTable = extendIndexTable(indexTable, names)

    const newSVMFunction: SVMFunction = [NaN, names.size, node.params.length, []]
    const functionIndex = SVMFunctions.length
    SVMFunctions.push(newSVMFunction)
    pushToCompile(makeToCompileTask(bodyNode, [functionIndex], extendedIndexTable))

    addUnaryInstruction(OpCodes.NEWC, [functionIndex])

    return { maxStackSize: 1, insertFlag }
  },
  AssignmentExpression(node, indexTable, insertFlag) {
    if (node.left.type === 'Identifier') {
      const { envLevel, index, isVar } = indexOf(indexTable, node.left)
      if (!isVar) {
        throw new ConstAssignment(node.left, node.left.name)
      }
      const { maxStackSize } = compile(node.right, indexTable, false)
      if (envLevel === 0) {
        addUnaryInstruction(OpCodes.STLG, index)
      } else {
        addBinaryInstruction(OpCodes.STPG, index, envLevel)
      }
      addNullaryInstruction(OpCodes.LGCU)
      return { maxStackSize, insertFlag }
    } else if (node.left.type === 'MemberExpression' && node.left.computed === true) {
      // case for array member assignment
      const { maxStackSize: m1 } = compile(node.left.object, indexTable, false)
      const { maxStackSize: m2 } = compile(node.left.property, indexTable, false)
      const { maxStackSize: m3 } = compile(node.right, indexTable, false)
      addNullaryInstruction(OpCodes.STAG)
      addNullaryInstruction(OpCodes.LGCU)
      return { maxStackSize: Math.max(m1, 1 + m2, 2 + m3), insertFlag }
    }
    // property assignments are not supported
    throw new Error('Property assignments are not supported')
  },
  BinaryExpression(node, indexTable, insertFlag) {
    const opCode = VALID_BINARY_OPERATORS[node.operator]
    if (opCode !== undefined) {
      const { maxStackSize: m1 } = compile(node.left, indexTable, false)
      const { maxStackSize: m2 } = compile(node.right, indexTable, false)
      addNullaryInstruction(opCode)
      return { maxStackSize: Math.max(m1, 1 + m2), insertFlag }
    }
    throw new Error(`Unsupported operator for BinaryExpression: ${node.operator}`)
  },
  BlockStatement: compileStatements,
  BreakStatement(node, indexTable, insertFlag) {
    loopTracker[loopTracker.length - 1][BREAK_INDEX].push(functionCode.length)
    addUnaryInstruction(OpCodes.BR, NaN)
    return { maxStackSize: 0, insertFlag }
  },
  // Three types of calls, normal function calls declared by the Source program,
  // primitive function calls that are predefined, and internal calls.
  // We differentiate them with callType.
  CallExpression(node, indexTable, insertFlag, isTailCallPosition = false) {
    // --- Python lowering helpers: compile them as direct ops (no runtime prelude needed) ---
    if (node.callee.type === 'Identifier') {
      const name = node.callee.name

      // __py_adder(a, b)  ==> a b ADDG
      if (name === '__py_adder' && node.arguments.length === 2) {
        const a = node.arguments[0] as any
        const b = node.arguments[1] as any
        const { maxStackSize: m1 } = compile(a, indexTable, false)
        const { maxStackSize: m2 } = compile(b, indexTable, false)
        addNullaryInstruction(OpCodes.ADDG)
        return { maxStackSize: Math.max(m1, 1 + m2), insertFlag }
      }

      // Optional: add these if your lowering uses them
      if (name === '__py_subber' && node.arguments.length === 2) {
        const a = node.arguments[0] as any
        const b = node.arguments[1] as any
        const { maxStackSize: m1 } = compile(a, indexTable, false)
        const { maxStackSize: m2 } = compile(b, indexTable, false)
        addNullaryInstruction(OpCodes.SUBG)
        return { maxStackSize: Math.max(m1, 1 + m2), insertFlag }
      }

      if (name === '__py_multiplier' && node.arguments.length === 2) {
        const a = node.arguments[0] as any
        const b = node.arguments[1] as any
        const { maxStackSize: m1 } = compile(a, indexTable, false)
        const { maxStackSize: m2 } = compile(b, indexTable, false)
        addNullaryInstruction(OpCodes.MULG)
        return { maxStackSize: Math.max(m1, 1 + m2), insertFlag }
      }

      if (name === '__py_modder' && node.arguments.length === 2) {
        const a = node.arguments[0] as any
        const b = node.arguments[1] as any
        const { maxStackSize: m1 } = compile(a, indexTable, false)
        const { maxStackSize: m2 } = compile(b, indexTable, false)
        addNullaryInstruction(OpCodes.MODG)
        return { maxStackSize: Math.max(m1, 1 + m2), insertFlag }
      }
    }
    let maxStackOperator = 0
    let callType: 'normal' | 'primitive' | 'internal' = 'normal'
    let callValue: any = NaN
    if (node.callee.type === 'Identifier') {
      const callee = node.callee
      const { envLevel, index, type } = indexOf(indexTable, callee)
      if (type === 'primitive' || type === 'internal') {
        callType = type
        callValue = index
      } else if (envLevel === 0) {
        addUnaryInstruction(OpCodes.LDLG, index)
      } else {
        addBinaryInstruction(OpCodes.LDPG, index, envLevel)
      }
    } else {
      ;({ maxStackSize: maxStackOperator } = compile(node.callee, indexTable, false))
    }

    let maxStackOperands = compileArguments(node.arguments, indexTable)

    if (callType === 'primitive') {
      addBinaryInstruction(
        isTailCallPosition ? OpCodes.CALLTP : OpCodes.CALLP,
        callValue,
        node.arguments.length
      )
    } else if (callType === 'internal') {
      addBinaryInstruction(
        isTailCallPosition ? OpCodes.CALLTV : OpCodes.CALLV,
        callValue,
        node.arguments.length
      )
    } else {
      // normal call. only normal function calls have the function on the stack
      addUnaryInstruction(isTailCallPosition ? OpCodes.CALLT : OpCodes.CALL, node.arguments.length)
      maxStackOperands++
    }
    // need at least 1 stack slot for the return value!
    return { maxStackSize: Math.max(maxStackOperator, maxStackOperands, 1), insertFlag }
  },
  ConditionalExpression(node, indexTable, insertFlag, isTailCallPosition = false) {
    const { test, consequent, alternate } = node
    const { maxStackSize: m1 } = compile(test, indexTable, false)
    addUnaryInstruction(OpCodes.BRF, NaN)
    const BRFIndex = functionCode.length - 1
    const { maxStackSize: m2 } = compile(consequent, indexTable, insertFlag, isTailCallPosition)
    let BRIndex = NaN
    if (!insertFlag) {
      addUnaryInstruction(OpCodes.BR, NaN)
      BRIndex = functionCode.length - 1
    }
    functionCode[BRFIndex][1] = functionCode.length - BRFIndex
    const { maxStackSize: m3 } = compile(alternate, indexTable, insertFlag, isTailCallPosition)
    if (!insertFlag) {
      functionCode[BRIndex][1] = functionCode.length - BRIndex
    }
    const maxStackSize = Math.max(m1, m2, m3)
    return { maxStackSize, insertFlag: false }
  },
  ContinueStatement(node, indexTable, insertFlag) {
    // keep track of continue instruction
    // no need to POPENV as continue will go to the end of the while loop
    loopTracker[loopTracker.length - 1][CONT_INDEX].push(functionCode.length)
    addUnaryInstruction(OpCodes.BR, NaN)
    return { maxStackSize: 0, insertFlag }
  },
  DebuggerStatement() {
    throw new Error('DebuggerStatements are not supported')
  },
  ExpressionStatement: ({ expression }, indexTable, insertFlag) =>
    compile(expression, indexTable, insertFlag),
  ForStatement() {
    throw new Error('ForStatements are not supported')
  },
  // wrapper, compile as an arrow function expression instead
  FunctionDeclaration(node, indexTable, insertFlag) {
    if (node.id === null) {
      throw new Error(
        'Encountered a FunctionDeclaration node without an identifier. This should have been caught when parsing.'
      )
    }
    return compile(
      create.constantDeclaration(
        node.id.name,
        create.arrowFunctionExpression(node.params, node.body)
      ),
      indexTable,
      insertFlag
    )
  },
  Identifier(node, indexTable, insertFlag) {
    let envLevel
    let index
    let type
    try {
      ;({ envLevel, index, type } = indexOf(indexTable, node))
      if (type === 'primitive') {
        addUnaryInstruction(OpCodes.NEWCP, index)
      } else if (type === 'internal') {
        addUnaryInstruction(OpCodes.NEWCV, index)
      } else if (envLevel === 0) {
        addUnaryInstruction(OpCodes.LDLG, index)
      } else {
        addBinaryInstruction(OpCodes.LDPG, index, envLevel)
      }
    } catch (error) {
      // only possible to have UndefinedVariable error
      const matches = CONSTANT_PRIMITIVES.filter(f => f[0] === error.name)
      if (matches.length === 0) {
        throw error
      }
      if (typeof matches[0][1] === 'number') {
        // for NaN and Infinity
        addUnaryInstruction(OpCodes.LGCF32, matches[0][1])
      } else if (matches[0][1] === undefined) {
        addNullaryInstruction(OpCodes.LGCU)
      } else {
        throw new Error('Unknown primitive constant')
      }
    }
    return { maxStackSize: 1, insertFlag }
  },
  IfStatement({ test, consequent, alternate }, indexTable, insertFlag) {
    const { maxStackSize: m1 } = compile(test, indexTable, false)
    addUnaryInstruction(OpCodes.BRF, NaN)
    const BRFIndex = functionCode.length - 1
    const { maxStackSize: m2 } = compile(consequent, indexTable, false)
    addUnaryInstruction(OpCodes.BR, NaN)
    const BRIndex = functionCode.length - 1
    functionCode[BRFIndex][1] = functionCode.length - BRFIndex
    // source spec: must have alternate
    const { maxStackSize: m3 } = compile(alternate!, indexTable, false)
    functionCode[BRIndex][1] = functionCode.length - BRIndex
    const maxStackSize = Math.max(m1, m2, m3)
    return { maxStackSize, insertFlag }
  },
  // string, boolean, number or null
  Literal({ value }, indexTable, insertFlag) {
  // ✅ Treat "undefined literal" as VM undefined sentinel (Python None lowering)
  if (value === undefined) {
    addNullaryInstruction(OpCodes.LGCU)
    return { maxStackSize: 1, insertFlag }
  }

  if (value === null) {
    addNullaryInstruction(OpCodes.LGCN)
    return { maxStackSize: 1, insertFlag }
  }

  switch (typeof value) {
    case 'boolean':
      addNullaryInstruction(value ? OpCodes.LGCB1 : OpCodes.LGCB0)
      break
    case 'number':
      if (Number.isInteger(value) && -2_147_483_648 <= value && value <= 2_147_483_647) {
        addUnaryInstruction(OpCodes.LGCI, value)
      } else {
        addUnaryInstruction(OpCodes.LGCF64, value)
      }
      break
    case 'string':
      addUnaryInstruction(OpCodes.LGCS, value)
      break
    default:
      throw new Error(`Unsupported literal: ${String(value)}`)
  }

  return { maxStackSize: 1, insertFlag }
}
,
  // convert logical expressions to conditional expressions
  LogicalExpression(node, indexTable, insertFlag, isTailCallPosition = false) {
    if (node.operator === '&&') {
      const { maxStackSize } = compile(
        create.conditionalExpression(node.left, node.right, create.literal(false)),
        indexTable,
        false,
        isTailCallPosition
      )
      return { maxStackSize, insertFlag }
    } else if (node.operator === '||') {
      const { maxStackSize } = compile(
        create.conditionalExpression(node.left, create.literal(true), node.right),
        indexTable,
        false,
        isTailCallPosition
      )
      return { maxStackSize, insertFlag }
    }
    throw new Error(`Unsupported operation in LogicalExpression ${node.operator}`)
  },
  MemberExpression(node, indexTable, insertFlag) {
    if (node.computed) {
      const { maxStackSize: m1 } = compile(node.object, indexTable, false)
      const { maxStackSize: m2 } = compile(node.property, indexTable, false)
      addNullaryInstruction(OpCodes.LDAG)
      return { maxStackSize: Math.max(m1, 1 + m2), insertFlag }
    }
    // properties are not supported
    throw new Error('Property accesses on MemberExpressions are not supported')
  },
  ObjectExpression() {
    throw new Error('ObjectExpressions are unsupported')
  },
  Program: compileStatements,
  Property() {
    throw new Error('Properties are not supported')
  },
  // handled by insertFlag in compile function
  ReturnStatement(node, indexTable) {
    if (loopTracker.length > 0) {
      throw new Error('return not allowed in loops')
    }
    const { maxStackSize } = compile(node.argument!, indexTable, false, true)
    return { maxStackSize, insertFlag: true }
  },
  UnaryExpression(node, indexTable, insertFlag) {
    const opCode = VALID_UNARY_OPERATORS[node.operator]
    if (opCode !== undefined) {
      const { maxStackSize } = compile(node.argument, indexTable, false)
      addNullaryInstruction(opCode)
      return { maxStackSize, insertFlag }
    }
    throw new Error(`Unsupported UnaryExpression operator ${node.operator}`)
  },
  VariableDeclaration(node, indexTable, insertFlag) {
    // py-slang often lowers `x = ...` into `var x = ...`
    // In our VM, Python bindings should behave like mutable `let`.
    const kind = node.kind === 'var' ? 'let' : node.kind

    // supports const / let (and var-as-let)
    if (kind === 'const' || kind === 'let') {
      const { id, init } = getSourceVariableDeclaration(node)

      const { envLevel, index } = indexOf(indexTable, id)
      const { maxStackSize } = compile(init, indexTable, false)

      if (envLevel === 0) {
        addUnaryInstruction(OpCodes.STLG, index)
      } else {
        // this should never happen for declarations in current design
        addBinaryInstruction(OpCodes.STPG, index, envLevel)
      }

      addNullaryInstruction(OpCodes.LGCU)
      return { maxStackSize, insertFlag }
    }

    throw new Error(`${node.kind} VariableDeclarations not supported`)
  }
,

  /**
   * 
   * WhileStatementOld(rawNode, indexTable, insertFlag) {
    // (1) Parse node + for/while tagging (compile-time only)
    const node = rawNode as TaggedWhileStatement
    const isFor = node.isFor

    // (2) Mark the start of the condition check in the instruction stream.
    //     This is where the loop back-edge will jump to.
    const condIndex = functionCode.length

    // (3) Compile the loop condition.
    //     Runtime: pushes boolean onto stack (or truthy value depending on language).
    const { maxStackSize: m1 } = compile(node.test, indexTable, false)

    // (4) Emit "branch if false" with a placeholder offset.
    //     Runtime: if condition is false, jump out of the loop.
    addUnaryInstruction(OpCodes.BRF, NaN)
    const BRFIndex = functionCode.length - 1  // remember where BRF is to patch later

    // (5) Push loop metadata for patching breaks/continues later (compile-time only)
    loopTracker.push([isFor ? 'for' : 'while', [], [], NaN])

    // ============================================================
    // (6) Per-iteration loop environment (THIS is the JS-ish part)
    // ============================================================

    // (6a) Compile-time: discover locals declared inside the loop body,
    //      rename to avoid clashes, treat them as block-scoped loop locals.
    const locals = extractAndRenameNames(node.body as es.BlockStatement, new Map())

    // (6b) Runtime: CREATE a new environment frame for the loop body.
    //      Because this instruction is after condIndex and before the back-edge,
    //      it runs EVERY ITERATION.
    addUnaryInstruction(OpCodes.NEWENV, locals.size)

    // (6c) Compile-time: extend the index table so body variables resolve into this new env.
    const extendedIndexTable = extendIndexTable(indexTable, locals)

    // (6d) Tag body and compile it.
    //      Runtime: executes the loop body in the fresh env created by NEWENV.
    const body = node.body as TaggedBlockStatement
    body.isLoopBlock = true
    const { maxStackSize: m2 } = compile(body, extendedIndexTable, false)

    // ============================================================
    // (7) Continue destination setup (while case)
    // ============================================================

    if (!isFor) {
      // (7a) For a real while-loop, continue should jump to "end of body",
      //      not to the condition.
      //
      // Why? Because in this design, you WANT continue to still hit POPENV
      // (which is about to be emitted next), so the per-iteration env is cleaned up.
      loopTracker[loopTracker.length - 1][CONT_DEST_INDEX] = functionCode.length
    }

    // ============================================================
    // (8) Per-iteration environment teardown
    // ============================================================

    // (8a) Runtime: POP the environment created earlier by NEWENV.
    //      This happens EVERY ITERATION (unless control flow jumps out).
    addNullaryInstruction(OpCodes.POPENV)

    // ============================================================
    // (9) Loop back-edge: jump back to re-check the condition
    // ============================================================

    const endLoopIndex = functionCode.length

    // (9a) Runtime: unconditional branch back to condIndex.
    //      Because condIndex is before NEWENV, this re-enters the loop
    //      by re-checking condition then re-running NEWENV again -> per-iteration env.
    addUnaryInstruction(OpCodes.BR, condIndex - endLoopIndex)

    // ============================================================
    // (10) Patch the BRF to jump out of the loop
    // ============================================================

    // (10a) Now that we know how long the loop body is, patch BRF offset.
    //       Runtime: if condition is false at the top, it jumps here (after the BR).
    functionCode[BRFIndex][1] = functionCode.length - BRFIndex

    // ============================================================
    // (11) Patch break and continue instructions emitted inside the loop
    // ============================================================

    const curLoop = loopTracker.pop()!

    // (11a) Patch each break: jump to after the loop.
    //       NOTE: your BreakStatement emitted a POPENV before BR (in the old code),
    //       so break does "pop env now, then branch out".
    for (const b of curLoop[BREAK_INDEX]) {
      functionCode[b][1] = functionCode.length - b
    }

    // (11b) Patch each continue: jump to CONT_DEST_INDEX.
    //       For while loops, CONT_DEST_INDEX was set to just before POPENV,
    //       so continue branches to the "cleanup point" and then loops back.
    for (const c of curLoop[CONT_INDEX]) {
      functionCode[c][1] = curLoop[CONT_DEST_INDEX] - c
    }

    // ============================================================
    // (12) Push undefined as the value of the while statement (statement-as-expression design)
    // ============================================================

    addNullaryInstruction(OpCodes.LGCU)
    return { maxStackSize: Math.max(m1, m2), insertFlag }
  },
   *
   */

  WhileStatement(rawNode, indexTable, insertFlag) {
    const node = rawNode as TaggedWhileStatement
    const isFor = node.isFor

    // (1) Condition label (continue should jump here for while loops)
    const condIndex = functionCode.length

    // (2) Compile condition + placeholder exit branch
    const { maxStackSize: m1 } = compile(node.test, indexTable, false)
    addUnaryInstruction(OpCodes.BRF, NaN)
    const BRFIndex = functionCode.length - 1

    // (3) Track break/continue sites for later patching
    loopTracker.push([isFor ? 'for' : 'while', [], [], NaN])

    // (4) Continue destination:
    //     - while: re-check condition
    //     - for (transformed): compileStatements will set it to the update expression
    if (!isFor) {
      loopTracker[loopTracker.length - 1][CONT_DEST_INDEX] = condIndex
    }

    // (5) Compile loop body in the SAME environment (Pythonic: no loop scope)
    const body = node.body as TaggedBlockStatement
    body.isLoopBlock = true
    const { maxStackSize: m2 } = compile(body, indexTable, false)

    // (6) Back-edge to condition
    const backEdgeIndex = functionCode.length
    addUnaryInstruction(OpCodes.BR, condIndex - backEdgeIndex)

    // (7) Exit label (first instruction after the loop)
    const exitIndex = functionCode.length

    // (8) Patch BRF to exit label
    functionCode[BRFIndex][1] = exitIndex - BRFIndex

    // (9) Patch break and continue jumps
    const curLoop = loopTracker.pop()!
    for (const b of curLoop[BREAK_INDEX]) {
      functionCode[b][1] = exitIndex - b
    }
    for (const c of curLoop[CONT_INDEX]) {
      functionCode[c][1] = curLoop[CONT_DEST_INDEX] - c
    }

    // (10) While as an expression yields undefined (keep your language design)
    addNullaryInstruction(OpCodes.LGCU)

    return { maxStackSize: Math.max(m1, m2), insertFlag }
  },

  EmptyStatement(_node, _indexTable, insertFlag) {
    // no-op statement: still produce a value so compileStatements can POPG safely
    addNullaryInstruction(OpCodes.LGCU)
    return { maxStackSize: 1, insertFlag }
  }

}

const compile: NodeCompiler<Node> = (expr, indexTable, insertFlag, isTailCallPosition = false) => {
  const compiler = compilers[expr.type] as NodeCompiler<Node>
  if (!compiler) {
    throw new Error(`${expr.type}s are not supported`)
  }
  const { maxStackSize: temp, insertFlag: newInsertFlag } = compiler(
    expr,
    indexTable,
    insertFlag,
    isTailCallPosition
  )
  let maxStackSize = temp

  // insertFlag decides whether we need to introduce a RETG instruction. For some functions
  // where return is not specified, there is an implicit "return undefined", which we do here.
  // Source programs should return the last evaluated statement, which is what toplevel handles.
  // TODO: Don't emit an unnecessary RETG after a tail call. (This is harmless, but wastes an instruction.)
  // (There are unnecessary RETG for many cases at the top level)
  // TODO: Source programs should return last evaluated statement.
  if (newInsertFlag) {
    if (expr.type === 'ReturnStatement') {
      addNullaryInstruction(OpCodes.RETG)
    } else if (toplevel && toplevelReturnNodes.has(expr.type)) {
      // conditional expressions already handled
      addNullaryInstruction(OpCodes.RETG)
    } else if (
      expr.type === 'Program' ||
      expr.type === 'ExpressionStatement' ||
      expr.type === 'BlockStatement' ||
      expr.type === 'FunctionDeclaration'
    ) {
      // do nothing for wrapper nodes
    } else {
      maxStackSize += 1
      addNullaryInstruction(OpCodes.LGCU)
      addNullaryInstruction(OpCodes.RETG)
    }
  }

  return { maxStackSize, insertFlag: newInsertFlag }
}

export function compileForConcurrent(program: es.Program, context: Context) {
  // assume vmPrelude is always a correct program
  const prelude = compilePreludeToIns(parse(vmPrelude, context)!)
  generatePrimitiveFunctionCode(prelude)
  const vmInternalFunctions = INTERNAL_FUNCTIONS.map(([name]) => name)

  return compileToIns(program, prelude, vmInternalFunctions)
}

export function compilePreludeToIns(program: es.Program): Program {
  // reset variables
  SVMFunctions = []
  functionCode = []
  toCompile = []
  loopTracker = []
  toplevel = true

  transformForLoopsToWhileLoops(program)
  // don't rename names at the top level, because we need them for linking
  const locals = extractAndRenameNames(program, new Map<string, EnvEntry>(), false)
  const topFunction: SVMFunction = [NaN, locals.size, 0, []]
  const topFunctionIndex = 0 // GE + # primitive func
  SVMFunctions[topFunctionIndex] = topFunction

  const extendedTable = extendIndexTable(makeIndexTableWithPrimitivesAndInternals(), locals)
  pushToCompile(makeToCompileTask(program, [topFunctionIndex], extendedTable))
  continueToCompile()
  return [0, SVMFunctions]
}

export function compileToIns(
  program: es.Program,
  prelude?: Program,
  vmInternalFunctions?: string[]
): Program {
  // reset variables
  SVMFunctions = []
  functionCode = []
  toCompile = []
  loopTracker = []
  toplevel = true

  transformForLoopsToWhileLoops(program)
  insertEmptyElseBlocks(program)
  const locals = extractAndRenameNames(program, new Map<string, EnvEntry>())
  const topFunction: SVMFunction = [NaN, locals.size, 0, []]
  if (prelude) {
    SVMFunctions.push(...prelude[1])
  }
  const topFunctionIndex = prelude ? PRIMITIVE_FUNCTION_NAMES.length + 1 : 0 // GE + # primitive func
  SVMFunctions[topFunctionIndex] = topFunction

  const extendedTable = extendIndexTable(
    makeIndexTableWithPrimitivesAndInternals(vmInternalFunctions),
    locals
  )
  pushToCompile(makeToCompileTask(program, [topFunctionIndex], extendedTable))
  continueToCompile()
  return [0, SVMFunctions]
}

// transform according to Source 3 spec. Refer to spec for the way of transformation
function transformForLoopsToWhileLoops(program: es.Program) {
  let gensym = 0
  const fresh = (base: string, loc?: es.SourceLocation | null) => {
    const l = loc?.start.line ?? 0
    const c = loc?.start.column ?? 0
    gensym++
    return `${base}-${l}-${c}-${gensym}`
  }

  function forceBlock(stmt: es.Statement): es.BlockStatement {
    return stmt.type === 'BlockStatement' ? stmt : create.blockStatement([stmt as any])
  }

  // Extract loop var name + start expr from init
  function parseInit(init: es.ForStatement['init']) {
    if (!init) return null

    // case: for (let/const i = e1; ...; ...)
    if (init.type === 'VariableDeclaration') {
      const decl = getSourceVariableDeclaration(init)
      if (decl.id.type !== 'Identifier' || !decl.init) return null
      return {
        kind: init.kind, // 'let' | 'const'
        loopVar: decl.id, // Identifier
        start: decl.init as es.Expression,
        loc: init.loc
      }
    }

    // If you want to support: for (i = e1; ...; ...) you can add it here.
    return null
  }

  // Accept only i < e2 (you can expand this later)
  function parseTest(test: es.ForStatement['test'], loopVarName: string) {
    if (!test || test.type !== 'BinaryExpression') return null
    if (test.operator !== '<') return null
    if (test.left.type !== 'Identifier' || test.left.name !== loopVarName) return null
    return test.right as es.Expression
  }

  // Extract step e3 from common update forms
  function parseStep(update: es.ForStatement['update'], loopVarName: string): es.Expression | null {
    if (!update) return null

    // i++
    if (
      update.type === 'UpdateExpression' &&
      update.operator === '++' &&
      update.argument.type === 'Identifier' &&
      update.argument.name === loopVarName
    ) {
      return create.literal(1) as any
    }

    // i--
    if (
      update.type === 'UpdateExpression' &&
      update.operator === '--' &&
      update.argument.type === 'Identifier' &&
      update.argument.name === loopVarName
    ) {
      return create.literal(-1) as any
    }

    // i += e3
    if (
      update.type === 'AssignmentExpression' &&
      update.operator === '+=' &&
      update.left.type === 'Identifier' &&
      update.left.name === loopVarName
    ) {
      return update.right as es.Expression
    }

    // i = i + e3
    if (
      update.type === 'AssignmentExpression' &&
      update.operator === '=' &&
      update.left.type === 'Identifier' &&
      update.left.name === loopVarName &&
      update.right.type === 'BinaryExpression' &&
      update.right.operator === '+' &&
      update.right.left.type === 'Identifier' &&
      update.right.left.name === loopVarName
    ) {
      return update.right.right as es.Expression
    }

    return null
  }

  // Manual var decl builders (safe regardless of what helpers exist)
  function constDecl(name: string, init: es.Expression, loc?: es.SourceLocation | null): es.VariableDeclaration {
    const d: es.VariableDeclaration = {
      type: 'VariableDeclaration',
      kind: 'const',
      declarations: [
        {
          type: 'VariableDeclarator',
          id: { type: 'Identifier', name },
          init
        }
      ]
    }
    if (loc) d.loc = loc
    return d
  }

  function letDecl(name: string, init: es.Expression, loc?: es.SourceLocation | null): es.VariableDeclaration {
    const d: es.VariableDeclaration = {
      type: 'VariableDeclaration',
      kind: 'let',
      declarations: [
        {
          type: 'VariableDeclarator',
          id: { type: 'Identifier', name },
          init
        }
      ]
    }
    if (loc) d.loc = loc
    return d
  }

  simple(program, {
    ForStatement(node) {
      const { test, body, init, update } = node as es.ForStatement

      // Only apply this scheme if it matches the canonical "range-like" pattern.
      const parsedInit = parseInit(init)
      if (!parsedInit) return

      const loopVarName = parsedInit.loopVar.name
      const endExpr = parseTest(test, loopVarName)
      if (!endExpr) return

      const stepExpr = parseStep(update, loopVarName)
      if (!stepExpr) return

      // ------------------------------------------------------------
      // Fix we discussed:
      // If the original loop variable was declared as const,
      // we must make it let, because we will generate: i = _i_
      // and your AssignmentExpression compiler rejects const assignment.
      // ------------------------------------------------------------
      if (init && init.type === 'VariableDeclaration' && init.kind === 'const') {
        init.kind = 'let'
      }

      const bodyBlock = forceBlock(body)

      // Fresh temp names
      const e1 = fresh('_e1', node.loc)
      const e2 = fresh('_e2', node.loc)
      const e3 = fresh('_e3', node.loc)
      const ii = fresh('_i', node.loc)

      // _e1 = e1; _e2 = e2; _e3 = e3;
      const e1Decl = constDecl(e1, parsedInit.start, parsedInit.loc)
      const e2Decl = constDecl(e2, endExpr, parsedInit.loc)
      const e3Decl = constDecl(e3, stepExpr, parsedInit.loc)

      // _i = _e1;
      const iDecl = letDecl(ii, create.identifier(e1) as any, parsedInit.loc)

      // i = _i;     
      const assignLoopVar = create.expressionStatement(
        create.assignmentExpression(
          create.identifier(loopVarName),
          create.identifier(ii)
        ) as any
      ) as any

      // Update: _i_ = _i_ + _e3_
      const updateI = create.expressionStatement(
        create.assignmentExpression(
          create.identifier(ii),
          create.binaryExpression("+", create.identifier(ii), create.identifier(e3)) as any
        ) as any
      ) as any


      // while (_i < _e2) { i = _i; <body>; _i = _i + _e3; }
      // Note: this is the positive-step condition; we can extend to negative-step later.
      const whileCond = create.binaryExpression('<', create.identifier(ii), create.identifier(e2)) as any
      const newWhileBody = create.blockStatement([
        assignLoopVar,
        ...bodyBlock.body,
        updateI
      ]) as any

      const newLoop = create.whileStatement(newWhileBody, whileCond) as TaggedWhileStatement
      newLoop.isFor = true

      // Replace ForStatement with:
      // {
      //   const _e1 = e1; const _e2 = e2; const _e3 = e3;
      //   let _i = _e1;
      //   <original init (now let) or you can omit it>
      //   while (...) { ... }
      // }
      //
      // IMPORTANT: we do NOT keep the original "update" because updateI replaces it.
      // We also don't need the original init statement separately because e1Decl captures start.
      // But we DO want the user variable to exist in scope (let i = ...), so we keep init (now let).
      const initStmt = init as any // already in correct AST form

      const newBlockBody = [
        e1Decl as any,
        e2Decl as any,
        e3Decl as any,
        initStmt,          // ensures user loop variable is declared (and now 'let' if it was const)
        iDecl as any,
        newLoop as any
      ]

      ;(node as any).type = 'BlockStatement'
      ;(node as any).body = newBlockBody
    }
  })
}



function insertEmptyElseBlocks(program: es.Program) {
  simple(program, {
    IfStatement(node: es.IfStatement) {
      node.alternate ??= {
        type: 'BlockStatement',
        body: []
      }
    }
  })
}
