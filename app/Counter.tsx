import { Button, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../redux/counterSlice";
import { Rootstate } from "../redux/store";

export default function Counter() {
  const count = useSelector((state: Rootstate) => state.counter.value);

  const dispatch = useDispatch();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Button title="+" testID="incBtn" onPress={() => dispatch(increment())} />

      <Text testID="count">{count}</Text>

      <Button title="-" testID="decBtn" onPress={() => dispatch(decrement())} />
    </View>
  );
}
