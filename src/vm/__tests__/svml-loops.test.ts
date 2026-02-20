import { expect, test } from "vitest";
import { parsePythonToEstreeAst } from "../../py-slang/src/index";

import { compilePreludeToIns, compileToIns } from "../svml-compiler";
import { parse } from "../../parser/parser";
import { createContext } from "../..";
import { Chapter } from "../../langs";
import {
  vmPrelude,
  generatePrimitiveFunctionCode,
  INTERNAL_FUNCTIONS,
} from "../../stdlib/vm.prelude";

function compilePythonToSvmlSnapshot(pyCode: string) {
  const context = createContext(Chapter.SOURCE_3);

  const estreeProgram = parsePythonToEstreeAst(pyCode, 1, false);

  const prelude = compilePreludeToIns(parse(vmPrelude, context)!);
  generatePrimitiveFunctionCode(prelude);
  const vmInternalFunctions = INTERNAL_FUNCTIONS.map(([name]) => name);

  return compileToIns(estreeProgram, prelude, vmInternalFunctions);
}

test("python: while loop (sum 0..4)", async () => {
  const pyCode = `i = 0
s = 0
while i < 5:
    s = s + i
    i = i + 1`;

  const compiled = compilePythonToSvmlSnapshot(pyCode);
  expect(compiled).toMatchInlineSnapshot(`
    Array [
      0,
      Array [
        Array [
          1,
          95,
          0,
          Array [
            Array [
              40,
              Array [
                1,
              ],
            ],
            Array [
              45,
              0,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                2,
              ],
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                3,
              ],
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                4,
              ],
            ],
            Array [
              45,
              3,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                5,
              ],
            ],
            Array [
              45,
              4,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                6,
              ],
            ],
            Array [
              45,
              5,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                7,
              ],
            ],
            Array [
              45,
              6,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                8,
              ],
            ],
            Array [
              45,
              7,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                9,
              ],
            ],
            Array [
              45,
              8,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                10,
              ],
            ],
            Array [
              45,
              9,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                11,
              ],
            ],
            Array [
              45,
              10,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                12,
              ],
            ],
            Array [
              45,
              11,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                13,
              ],
            ],
            Array [
              45,
              12,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                14,
              ],
            ],
            Array [
              45,
              13,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                15,
              ],
            ],
            Array [
              45,
              14,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                16,
              ],
            ],
            Array [
              45,
              15,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                17,
              ],
            ],
            Array [
              45,
              16,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                18,
              ],
            ],
            Array [
              45,
              17,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                19,
              ],
            ],
            Array [
              45,
              18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                20,
              ],
            ],
            Array [
              45,
              19,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                21,
              ],
            ],
            Array [
              45,
              20,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                22,
              ],
            ],
            Array [
              45,
              21,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                23,
              ],
            ],
            Array [
              45,
              22,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                24,
              ],
            ],
            Array [
              45,
              23,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                25,
              ],
            ],
            Array [
              45,
              24,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                26,
              ],
            ],
            Array [
              45,
              25,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                27,
              ],
            ],
            Array [
              45,
              26,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                28,
              ],
            ],
            Array [
              45,
              27,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                29,
              ],
            ],
            Array [
              45,
              28,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                30,
              ],
            ],
            Array [
              45,
              29,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                31,
              ],
            ],
            Array [
              45,
              30,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                32,
              ],
            ],
            Array [
              45,
              31,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                33,
              ],
            ],
            Array [
              45,
              32,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                34,
              ],
            ],
            Array [
              45,
              33,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                35,
              ],
            ],
            Array [
              45,
              34,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                36,
              ],
            ],
            Array [
              45,
              35,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                37,
              ],
            ],
            Array [
              45,
              36,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                38,
              ],
            ],
            Array [
              45,
              37,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                39,
              ],
            ],
            Array [
              45,
              38,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                40,
              ],
            ],
            Array [
              45,
              39,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                41,
              ],
            ],
            Array [
              45,
              40,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                42,
              ],
            ],
            Array [
              45,
              41,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                43,
              ],
            ],
            Array [
              45,
              42,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                44,
              ],
            ],
            Array [
              45,
              43,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                45,
              ],
            ],
            Array [
              45,
              44,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                46,
              ],
            ],
            Array [
              45,
              45,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                47,
              ],
            ],
            Array [
              45,
              46,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                48,
              ],
            ],
            Array [
              45,
              47,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                49,
              ],
            ],
            Array [
              45,
              48,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                50,
              ],
            ],
            Array [
              45,
              49,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                51,
              ],
            ],
            Array [
              45,
              50,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                52,
              ],
            ],
            Array [
              45,
              51,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                53,
              ],
            ],
            Array [
              45,
              52,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                54,
              ],
            ],
            Array [
              45,
              53,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                55,
              ],
            ],
            Array [
              45,
              54,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                56,
              ],
            ],
            Array [
              45,
              55,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                57,
              ],
            ],
            Array [
              45,
              56,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                58,
              ],
            ],
            Array [
              45,
              57,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                59,
              ],
            ],
            Array [
              45,
              58,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                60,
              ],
            ],
            Array [
              45,
              59,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                61,
              ],
            ],
            Array [
              45,
              60,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                62,
              ],
            ],
            Array [
              45,
              61,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                63,
              ],
            ],
            Array [
              45,
              62,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                64,
              ],
            ],
            Array [
              45,
              63,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                65,
              ],
            ],
            Array [
              45,
              64,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                66,
              ],
            ],
            Array [
              45,
              65,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                67,
              ],
            ],
            Array [
              45,
              66,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                68,
              ],
            ],
            Array [
              45,
              67,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                69,
              ],
            ],
            Array [
              45,
              68,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                70,
              ],
            ],
            Array [
              45,
              69,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                71,
              ],
            ],
            Array [
              45,
              70,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                72,
              ],
            ],
            Array [
              45,
              71,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                73,
              ],
            ],
            Array [
              45,
              72,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                74,
              ],
            ],
            Array [
              45,
              73,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                75,
              ],
            ],
            Array [
              45,
              74,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                76,
              ],
            ],
            Array [
              45,
              75,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                77,
              ],
            ],
            Array [
              45,
              76,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                78,
              ],
            ],
            Array [
              45,
              77,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                79,
              ],
            ],
            Array [
              45,
              78,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                80,
              ],
            ],
            Array [
              45,
              79,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                81,
              ],
            ],
            Array [
              45,
              80,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                82,
              ],
            ],
            Array [
              45,
              81,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                83,
              ],
            ],
            Array [
              45,
              82,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                84,
              ],
            ],
            Array [
              45,
              83,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                85,
              ],
            ],
            Array [
              45,
              84,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                86,
              ],
            ],
            Array [
              45,
              85,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                87,
              ],
            ],
            Array [
              45,
              86,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                88,
              ],
            ],
            Array [
              45,
              87,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                89,
              ],
            ],
            Array [
              45,
              88,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                90,
              ],
            ],
            Array [
              45,
              89,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                91,
              ],
            ],
            Array [
              45,
              90,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                92,
              ],
            ],
            Array [
              45,
              91,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                93,
              ],
            ],
            Array [
              45,
              92,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                94,
              ],
            ],
            Array [
              45,
              93,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                95,
              ],
            ],
            Array [
              45,
              94,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                96,
              ],
            ],
            Array [
              64,
              0,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          5,
          3,
          3,
          Array [
            Array [
              42,
              2,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              10,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              0,
              3,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              1,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1000,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          3,
          2,
          Array [
            Array [
              40,
              Array [
                110,
              ],
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              42,
              0,
            ],
            Array [
              12,
            ],
            Array [
              65,
              3,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          2,
          Array [
            Array [
              40,
              Array [
                108,
              ],
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              2,
              0,
            ],
            Array [
              65,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              10,
            ],
            Array [
              13,
              "Expected 1 or more arguments, but got ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              13,
              ".",
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              9,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              1001,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              10,
            ],
            Array [
              13,
              "Expected 1 or more arguments, but got ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              13,
              ".",
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              0,
            ],
            Array [
              1002,
            ],
            Array [
              14,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              31,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              17,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              7,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              31,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              4,
            ],
            Array [
              42,
              0,
            ],
            Array [
              40,
              Array [
                107,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              61,
              15,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              66,
              9,
              2,
            ],
            Array [
              61,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              9,
              2,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              62,
              4,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              37,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              1003,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              10,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              66,
              11,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              18,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              61,
              9,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              12,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              12,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              4,
            ],
            Array [
              10,
            ],
            Array [
              70,
            ],
            Array [
              62,
              11,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              14,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              13,
              2,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "head(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              40,
              Array [
                106,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1004,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1005,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1006,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              10,
            ],
            Array [
              62,
              9,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              61,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              19,
              1,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1007,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1008,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              16,
              1,
            ],
            Array [
              61,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              2,
            ],
            Array [
              37,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              10,
            ],
            Array [
              62,
              23,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              61,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              18,
              1,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              61,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              94,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              61,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              23,
              1,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1009,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1010,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              2,
              0,
            ],
            Array [
              62,
              6,
            ],
            Array [
              2,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              26,
              1,
            ],
            Array [
              17,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              12,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              35,
            ],
            Array [
              61,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              54,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              0,
            ],
            Array [
              67,
              14,
              1,
            ],
            Array [
              62,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              67,
              28,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                105,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              13,
              "null",
            ],
            Array [
              62,
              20,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              61,
              15,
            ],
            Array [
              13,
              "[",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              66,
              30,
              1,
            ],
            Array [
              17,
            ],
            Array [
              13,
              ",",
            ],
            Array [
              17,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              30,
              1,
            ],
            Array [
              17,
            ],
            Array [
              13,
              "]",
            ],
            Array [
              17,
            ],
            Array [
              62,
              3,
            ],
            Array [
              42,
              0,
            ],
            Array [
              67,
              90,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              10,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              31,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1011,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1012,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1013,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1014,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1015,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1016,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1017,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1018,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1019,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1020,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1021,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1022,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1023,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1024,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1025,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1026,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1027,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1028,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1029,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1030,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1031,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1032,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1033,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              4,
              Infinity,
            ],
            Array [
              80,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              35,
            ],
            Array [
              61,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              54,
            ],
            Array [
              42,
              2,
            ],
            Array [
              1034,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              4,
              Infinity,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              35,
            ],
            Array [
              61,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              54,
            ],
            Array [
              42,
              2,
            ],
            Array [
              1035,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1036,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          0,
          0,
          Array [
            Array [
              1037,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1038,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1039,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1040,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1041,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1042,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1043,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1044,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1045,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              12,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              67,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              41,
            ],
            Array [
              75,
            ],
            Array [
              2,
              0,
            ],
            Array [
              42,
              0,
            ],
            Array [
              57,
            ],
            Array [
              75,
            ],
            Array [
              2,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              57,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1046,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              1,
            ],
            Array [
              67,
              89,
              1,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              70,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              18,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              71,
              2,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              71,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          1,
          Array [
            Array [
              40,
              Array [
                104,
              ],
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              12,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          0,
          0,
          Array [
            Array [
              1047,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "set_head(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              57,
            ],
            Array [
              11,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "set_tail(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              57,
            ],
            Array [
              11,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              12,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              35,
            ],
            Array [
              61,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              54,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              67,
              29,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                103,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              15,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              61,
              6,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                102,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              78,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              4,
            ],
            Array [
              10,
            ],
            Array [
              70,
            ],
            Array [
              62,
              11,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              14,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              79,
              2,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              2,
              0,
            ],
            Array [
              62,
              6,
            ],
            Array [
              2,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              66,
              80,
              1,
            ],
            Array [
              17,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              40,
              Array [
                101,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              12,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              82,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              0,
            ],
            Array [
              67,
              14,
              1,
            ],
            Array [
              62,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              67,
              83,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              13,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              1,
            ],
            Array [
              67,
              87,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                100,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              15,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              85,
              2,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                99,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          1,
          Array [
            Array [
              40,
              Array [
                97,
              ],
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              12,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "stream_tail(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              22,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              66,
              18,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              11,
            ],
            Array [
              13,
              "stream_tail(xs) expects a function as the tail of the argument pair xs, ",
            ],
            Array [
              13,
              "but encountered ",
            ],
            Array [
              17,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              65,
              0,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              66,
              88,
              1,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "tail(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1049,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              9,
            ],
            Array [
              13,
              "",
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1050,
            ],
            Array [
              70,
            ],
            Array [
              62,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              1050,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              1051,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1052,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1053,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          4,
          0,
          Array [
            Array [
              11,
            ],
            Array [
              45,
              0,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              11,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              0,
            ],
            Array [
              11,
            ],
            Array [
              29,
            ],
            Array [
              61,
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              42,
              3,
            ],
            Array [
              17,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              3,
            ],
            Array [
              11,
            ],
            Array [
              17,
            ],
            Array [
              45,
              3,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -16,
            ],
            Array [
              11,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              9,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                98,
              ],
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          0,
          0,
          Array [
            Array [
              48,
              1,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              85,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              84,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              81,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              78,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              67,
              77,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              9,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              29,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              17,
            ],
            Array [
              67,
              15,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              17,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              67,
              8,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              48,
              0,
              1,
            ],
            Array [
              35,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              6,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              64,
              1,
            ],
            Array [
              40,
              Array [
                109,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          0,
          0,
          Array [
            Array [
              48,
              2,
              2,
            ],
            Array [
              48,
              0,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              17,
            ],
            Array [
              65,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          5,
          3,
          3,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              29,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              2,
            ],
            Array [
              62,
              12,
            ],
            Array [
              48,
              2,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              64,
              1,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              65,
              3,
            ],
            Array [
              70,
            ],
          ],
        ],
      ],
    ]
  `); // run vitest -u once
});

test("python: for loop (range start/stop/step) + continue", async () => {
  const context = createContext(Chapter.SOURCE_3);

  const pyCode = `s = 0
r = 0
for i in range(0, 5, 1):
    if i == 3:
        r = r + 1
    else:
        r = r - 1
    s = s + i`;

  const estreeProgram = parsePythonToEstreeAst(pyCode, 1, false);

  const prelude = compilePreludeToIns(parse(vmPrelude, context)!);
  generatePrimitiveFunctionCode(prelude);
  const vmInternalFunctions = INTERNAL_FUNCTIONS.map(([name]) => name);

  const compiled = compileToIns(estreeProgram, prelude, vmInternalFunctions);
  expect(compiled).toMatchInlineSnapshot(`
    Array [
      0,
      Array [
        Array [
          1,
          95,
          0,
          Array [
            Array [
              40,
              Array [
                1,
              ],
            ],
            Array [
              45,
              0,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                2,
              ],
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                3,
              ],
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                4,
              ],
            ],
            Array [
              45,
              3,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                5,
              ],
            ],
            Array [
              45,
              4,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                6,
              ],
            ],
            Array [
              45,
              5,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                7,
              ],
            ],
            Array [
              45,
              6,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                8,
              ],
            ],
            Array [
              45,
              7,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                9,
              ],
            ],
            Array [
              45,
              8,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                10,
              ],
            ],
            Array [
              45,
              9,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                11,
              ],
            ],
            Array [
              45,
              10,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                12,
              ],
            ],
            Array [
              45,
              11,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                13,
              ],
            ],
            Array [
              45,
              12,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                14,
              ],
            ],
            Array [
              45,
              13,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                15,
              ],
            ],
            Array [
              45,
              14,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                16,
              ],
            ],
            Array [
              45,
              15,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                17,
              ],
            ],
            Array [
              45,
              16,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                18,
              ],
            ],
            Array [
              45,
              17,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                19,
              ],
            ],
            Array [
              45,
              18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                20,
              ],
            ],
            Array [
              45,
              19,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                21,
              ],
            ],
            Array [
              45,
              20,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                22,
              ],
            ],
            Array [
              45,
              21,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                23,
              ],
            ],
            Array [
              45,
              22,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                24,
              ],
            ],
            Array [
              45,
              23,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                25,
              ],
            ],
            Array [
              45,
              24,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                26,
              ],
            ],
            Array [
              45,
              25,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                27,
              ],
            ],
            Array [
              45,
              26,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                28,
              ],
            ],
            Array [
              45,
              27,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                29,
              ],
            ],
            Array [
              45,
              28,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                30,
              ],
            ],
            Array [
              45,
              29,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                31,
              ],
            ],
            Array [
              45,
              30,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                32,
              ],
            ],
            Array [
              45,
              31,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                33,
              ],
            ],
            Array [
              45,
              32,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                34,
              ],
            ],
            Array [
              45,
              33,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                35,
              ],
            ],
            Array [
              45,
              34,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                36,
              ],
            ],
            Array [
              45,
              35,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                37,
              ],
            ],
            Array [
              45,
              36,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                38,
              ],
            ],
            Array [
              45,
              37,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                39,
              ],
            ],
            Array [
              45,
              38,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                40,
              ],
            ],
            Array [
              45,
              39,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                41,
              ],
            ],
            Array [
              45,
              40,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                42,
              ],
            ],
            Array [
              45,
              41,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                43,
              ],
            ],
            Array [
              45,
              42,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                44,
              ],
            ],
            Array [
              45,
              43,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                45,
              ],
            ],
            Array [
              45,
              44,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                46,
              ],
            ],
            Array [
              45,
              45,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                47,
              ],
            ],
            Array [
              45,
              46,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                48,
              ],
            ],
            Array [
              45,
              47,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                49,
              ],
            ],
            Array [
              45,
              48,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                50,
              ],
            ],
            Array [
              45,
              49,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                51,
              ],
            ],
            Array [
              45,
              50,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                52,
              ],
            ],
            Array [
              45,
              51,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                53,
              ],
            ],
            Array [
              45,
              52,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                54,
              ],
            ],
            Array [
              45,
              53,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                55,
              ],
            ],
            Array [
              45,
              54,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                56,
              ],
            ],
            Array [
              45,
              55,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                57,
              ],
            ],
            Array [
              45,
              56,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                58,
              ],
            ],
            Array [
              45,
              57,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                59,
              ],
            ],
            Array [
              45,
              58,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                60,
              ],
            ],
            Array [
              45,
              59,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                61,
              ],
            ],
            Array [
              45,
              60,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                62,
              ],
            ],
            Array [
              45,
              61,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                63,
              ],
            ],
            Array [
              45,
              62,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                64,
              ],
            ],
            Array [
              45,
              63,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                65,
              ],
            ],
            Array [
              45,
              64,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                66,
              ],
            ],
            Array [
              45,
              65,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                67,
              ],
            ],
            Array [
              45,
              66,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                68,
              ],
            ],
            Array [
              45,
              67,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                69,
              ],
            ],
            Array [
              45,
              68,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                70,
              ],
            ],
            Array [
              45,
              69,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                71,
              ],
            ],
            Array [
              45,
              70,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                72,
              ],
            ],
            Array [
              45,
              71,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                73,
              ],
            ],
            Array [
              45,
              72,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                74,
              ],
            ],
            Array [
              45,
              73,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                75,
              ],
            ],
            Array [
              45,
              74,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                76,
              ],
            ],
            Array [
              45,
              75,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                77,
              ],
            ],
            Array [
              45,
              76,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                78,
              ],
            ],
            Array [
              45,
              77,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                79,
              ],
            ],
            Array [
              45,
              78,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                80,
              ],
            ],
            Array [
              45,
              79,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                81,
              ],
            ],
            Array [
              45,
              80,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                82,
              ],
            ],
            Array [
              45,
              81,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                83,
              ],
            ],
            Array [
              45,
              82,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                84,
              ],
            ],
            Array [
              45,
              83,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                85,
              ],
            ],
            Array [
              45,
              84,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                86,
              ],
            ],
            Array [
              45,
              85,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                87,
              ],
            ],
            Array [
              45,
              86,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                88,
              ],
            ],
            Array [
              45,
              87,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                89,
              ],
            ],
            Array [
              45,
              88,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                90,
              ],
            ],
            Array [
              45,
              89,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                91,
              ],
            ],
            Array [
              45,
              90,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                92,
              ],
            ],
            Array [
              45,
              91,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                93,
              ],
            ],
            Array [
              45,
              92,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                94,
              ],
            ],
            Array [
              45,
              93,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                95,
              ],
            ],
            Array [
              45,
              94,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              40,
              Array [
                96,
              ],
            ],
            Array [
              64,
              0,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          5,
          3,
          3,
          Array [
            Array [
              42,
              2,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              10,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              0,
              3,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              1,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1000,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          3,
          2,
          Array [
            Array [
              40,
              Array [
                110,
              ],
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              42,
              0,
            ],
            Array [
              12,
            ],
            Array [
              65,
              3,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          2,
          Array [
            Array [
              40,
              Array [
                108,
              ],
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              2,
              0,
            ],
            Array [
              65,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              10,
            ],
            Array [
              13,
              "Expected 1 or more arguments, but got ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              13,
              ".",
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              9,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              1001,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              10,
            ],
            Array [
              13,
              "Expected 1 or more arguments, but got ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              13,
              ".",
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              0,
            ],
            Array [
              1002,
            ],
            Array [
              14,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              31,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              17,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              7,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              31,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              4,
            ],
            Array [
              42,
              0,
            ],
            Array [
              40,
              Array [
                107,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              61,
              15,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              66,
              9,
              2,
            ],
            Array [
              61,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              9,
              2,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              62,
              4,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              37,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              1003,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              10,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              66,
              11,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              18,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              61,
              9,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              12,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              12,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              4,
            ],
            Array [
              10,
            ],
            Array [
              70,
            ],
            Array [
              62,
              11,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              14,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              13,
              2,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "head(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              40,
              Array [
                106,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1004,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1005,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1006,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              10,
            ],
            Array [
              62,
              9,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              61,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              19,
              1,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1007,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1008,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              16,
              1,
            ],
            Array [
              61,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              2,
            ],
            Array [
              37,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              10,
            ],
            Array [
              62,
              23,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              61,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              18,
              1,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              61,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              94,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              61,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              23,
              1,
            ],
            Array [
              62,
              2,
            ],
            Array [
              9,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1009,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1010,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              2,
              0,
            ],
            Array [
              62,
              6,
            ],
            Array [
              2,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              26,
              1,
            ],
            Array [
              17,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              12,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              35,
            ],
            Array [
              61,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              54,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              0,
            ],
            Array [
              67,
              14,
              1,
            ],
            Array [
              62,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              67,
              28,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                105,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              13,
              "null",
            ],
            Array [
              62,
              20,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              61,
              15,
            ],
            Array [
              13,
              "[",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              66,
              30,
              1,
            ],
            Array [
              17,
            ],
            Array [
              13,
              ",",
            ],
            Array [
              17,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              30,
              1,
            ],
            Array [
              17,
            ],
            Array [
              13,
              "]",
            ],
            Array [
              17,
            ],
            Array [
              62,
              3,
            ],
            Array [
              42,
              0,
            ],
            Array [
              67,
              90,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              10,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              31,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1011,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1012,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1013,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1014,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1015,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1016,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1017,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1018,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1019,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1020,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1021,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1022,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1023,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1024,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1025,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1026,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1027,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1028,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1029,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1030,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1031,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1032,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1033,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              4,
              Infinity,
            ],
            Array [
              80,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              35,
            ],
            Array [
              61,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              54,
            ],
            Array [
              42,
              2,
            ],
            Array [
              1034,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              4,
              Infinity,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              35,
            ],
            Array [
              61,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              54,
            ],
            Array [
              42,
              2,
            ],
            Array [
              1035,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1036,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          0,
          0,
          Array [
            Array [
              1037,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1038,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1039,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1040,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1041,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1042,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1043,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1044,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1045,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              12,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              67,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              41,
            ],
            Array [
              75,
            ],
            Array [
              2,
              0,
            ],
            Array [
              42,
              0,
            ],
            Array [
              57,
            ],
            Array [
              75,
            ],
            Array [
              2,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              57,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1046,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              1,
            ],
            Array [
              67,
              89,
              1,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              70,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              18,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              71,
              2,
            ],
            Array [
              62,
              8,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              66,
              71,
              2,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          1,
          Array [
            Array [
              40,
              Array [
                104,
              ],
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              12,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          0,
          0,
          Array [
            Array [
              1047,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "set_head(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              57,
            ],
            Array [
              11,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "set_tail(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              57,
            ],
            Array [
              11,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          3,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              12,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              35,
            ],
            Array [
              61,
              16,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              54,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              45,
              2,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              62,
              -18,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              2,
            ],
            Array [
              67,
              29,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                103,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              15,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              61,
              6,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                102,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              78,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              4,
            ],
            Array [
              10,
            ],
            Array [
              70,
            ],
            Array [
              62,
              11,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              14,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              79,
              2,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              2,
              0,
            ],
            Array [
              62,
              6,
            ],
            Array [
              2,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              66,
              80,
              1,
            ],
            Array [
              17,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              64,
              1,
            ],
            Array [
              40,
              Array [
                101,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              12,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              82,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              0,
            ],
            Array [
              67,
              14,
              1,
            ],
            Array [
              62,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              67,
              83,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              13,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              4,
            ],
            Array [
              42,
              1,
            ],
            Array [
              67,
              87,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                100,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              1,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              15,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              37,
            ],
            Array [
              61,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              85,
              2,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                99,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          1,
          Array [
            Array [
              40,
              Array [
                97,
              ],
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              12,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "stream_tail(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              22,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              66,
              18,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              11,
            ],
            Array [
              13,
              "stream_tail(xs) expects a function as the tail of the argument pair xs, ",
            ],
            Array [
              13,
              "but encountered ",
            ],
            Array [
              17,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              65,
              0,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              7,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              66,
              88,
              1,
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              22,
              1,
            ],
            Array [
              27,
            ],
            Array [
              61,
              7,
            ],
            Array [
              13,
              "tail(xs) expects a pair as argument xs, but encountered ",
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              90,
              1,
            ],
            Array [
              17,
            ],
            Array [
              66,
              10,
              1,
            ],
            Array [
              62,
              5,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1049,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          2,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              2,
              1,
            ],
            Array [
              2,
              0,
            ],
            Array [
              37,
            ],
            Array [
              61,
              9,
            ],
            Array [
              13,
              "",
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1050,
            ],
            Array [
              70,
            ],
            Array [
              62,
              6,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              1050,
            ],
            Array [
              70,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          1,
          -1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              54,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              54,
            ],
            Array [
              1051,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              42,
              1,
            ],
            Array [
              1052,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              1053,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          2,
          0,
          Array [
            Array [
              11,
            ],
            Array [
              45,
              0,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              11,
            ],
            Array [
              45,
              1,
            ],
            Array [
              11,
            ],
            Array [
              14,
            ],
            Array [
              11,
            ],
            Array [
              11,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              9,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              40,
              Array [
                98,
              ],
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          0,
          0,
          Array [
            Array [
              48,
              1,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              85,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              84,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              81,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              67,
              78,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              66,
              87,
              1,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              67,
              77,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          4,
          2,
          2,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              66,
              20,
              1,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              1,
            ],
            Array [
              62,
              9,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              66,
              14,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              65,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          1,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              66,
              89,
              1,
            ],
            Array [
              67,
              29,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              17,
            ],
            Array [
              67,
              15,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          0,
          0,
          Array [
            Array [
              48,
              0,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              17,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              67,
              8,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          2,
          1,
          1,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              48,
              0,
              1,
            ],
            Array [
              35,
            ],
            Array [
              61,
              3,
            ],
            Array [
              12,
            ],
            Array [
              62,
              6,
            ],
            Array [
              48,
              1,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              64,
              1,
            ],
            Array [
              40,
              Array [
                109,
              ],
            ],
            Array [
              67,
              68,
              2,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          3,
          0,
          0,
          Array [
            Array [
              48,
              2,
              2,
            ],
            Array [
              48,
              0,
              1,
            ],
            Array [
              2,
              1,
            ],
            Array [
              17,
            ],
            Array [
              65,
              1,
            ],
            Array [
              70,
            ],
          ],
        ],
        Array [
          5,
          3,
          3,
          Array [
            Array [
              42,
              0,
            ],
            Array [
              2,
              0,
            ],
            Array [
              29,
            ],
            Array [
              61,
              3,
            ],
            Array [
              42,
              2,
            ],
            Array [
              62,
              12,
            ],
            Array [
              48,
              2,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              2,
              1,
            ],
            Array [
              19,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              1,
            ],
            Array [
              42,
              0,
            ],
            Array [
              64,
              1,
            ],
            Array [
              42,
              2,
            ],
            Array [
              66,
              68,
              2,
            ],
            Array [
              65,
              3,
            ],
            Array [
              70,
            ],
          ],
        ],
      ],
    ]
  `);
});
