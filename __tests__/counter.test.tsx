import Counter from "@/app/Counter";
import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, waitFor } from "@testing-library/react-native";
import { Provider } from "react-redux";
import counterReducer from "../redux/counterSlice";

const createStore = () =>
  configureStore({
    reducer: {
      counter: counterReducer,
    },
  });

describe("Counter Component", () => {
  test("renders initial count", async () => {
    const store = createStore();

    const screen = await render(
      <Provider store={store}>
        <Counter />
      </Provider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("count").props.children).toBe(0);
    });
  });

  test("increments value", async () => {
    const store = createStore();

    const screen = await render(
      <Provider store={store}>
        <Counter />
      </Provider>,
    );

    fireEvent.press(screen.getByText("+"));

    await waitFor(() => {
      expect(screen.getByTestId("count").props.children).toBe(1);
    });
  });

  test("decrements value", async () => {
    const store = createStore();

    const screen = await render(
      <Provider store={store}>
        <Counter />
      </Provider>,
    );

    fireEvent.press(screen.getByText("+"));

    await waitFor(() => {
      expect(screen.getByTestId("count").props.children).toBe(1);
    });

    fireEvent.press(screen.getByText("-"));

    await waitFor(() => {
      expect(screen.getByTestId("count").props.children).toBe(0);
    });
  });
});
