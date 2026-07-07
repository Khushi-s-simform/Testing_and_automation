import reducer, { decrement, increment } from "../redux/counterSlice";

describe("Counter Slice", () => {
  test("initial state", () => {
    expect(reducer(undefined, { type: "" })).toEqual({ value: 0 });
  });

  test("increment state", () => {
    expect(reducer({ value: 0 }, increment())).toEqual({ value: 1 });
  });

  test("decrement state", () => {
    expect(reducer({ value: 2 }, decrement())).toEqual({ value: 1 });
  });
});
