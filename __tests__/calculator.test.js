import { divide } from "../src/calculator.js";

describe("divide function tests", () => {

    // positive test case
  test("divides two valid numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  // negative test cases : non -number inputs,
  test("throws error if arguments are not numbers", () => {
    expect(() => divide("10", 2)).toThrow(TypeError);
  });

  // negative test case : NaN inputs
  test("throws error if argument is NaN", () => {
    expect(() => divide(NaN, 2)).toThrow(TypeError);
  });

  // negative test case : division by zero
  test("throws error when dividing by zero", () => {
    expect(() => divide(10, 0)).toThrow(RangeError);
  });


  // negative test case : second argument is NaN
  test("throws error if second argument is NaN", () => {
    expect(() => divide(10, NaN)).toThrow(TypeError);
  });

});
