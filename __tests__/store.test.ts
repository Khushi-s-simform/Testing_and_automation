import reducer, { increment } from "@/redux/counterSlice";
import { configureStore } from "@reduxjs/toolkit";

describe("Store", () => {
  test("dispatch increment", () => {
    const store = configureStore({
      reducer: {
        counter: reducer,
      },
    });

    expect(store.getState().counter.value).toBe(0);

    store.dispatch(increment());

    expect(store.getState().counter.value).toBe(1);
  });
});
