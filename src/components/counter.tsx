import { PrimitiveAtom, useAtom } from "jotai";
import { Button, Text, View } from "react-native";

export default function Counter({ atom }: { atom: PrimitiveAtom<number> }) {
  const [count, setCount] = useAtom(atom);

  return (
    <View className={"gap-5"}>
      <Button title="+5" onPress={() => setCount((c) => c + 5)} />
      <Button title="+1" onPress={() => setCount((c) => c + 1)} />
      <Text className={"text-white text-4xl font-bold self-center"}>
        {count}
      </Text>
      <Button title="-1" onPress={() => setCount((c) => c - 1)} />
      <Button title="-5" onPress={() => setCount((c) => c - 5)} />
    </View>
  );
}
