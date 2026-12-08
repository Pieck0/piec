import { PrimitiveAtom, useAtom } from "jotai";
import { useEffect, useState } from "react";
import { Button, TextInput, View } from "react-native";

export default function Counter({
  atom,
  disabled = false,
}: {
  atom: PrimitiveAtom<number>;
  disabled?: boolean;
}) {
  const [count, setCount] = useAtom(atom);

  async function handleChange(value: number) {
    if (value < 0) setCount(0);
    else setCount(value);
  }

  const [inputValue, setInputValue] = useState(count.toString());

  function CommitInputChange(text: string) {
    const num = Number(text);
    if (text === "") setCount(0);
    else if (isNaN(num) || num < 0 || num % 1 != 0)
      setInputValue(count.toString());
    else setCount(num);
  }

  useEffect(() => {
    setInputValue(count.toString());
  }, [count]);

  return (
    <View className={"gap-5"}>
      <Button disabled={disabled} title="+5" onPress={() => handleChange(count + 5)} />
      <Button disabled={disabled} title="+1" onPress={() => handleChange(count + 1)} />
      <TextInput
        className={
          "text-white text-4xl font-bold self-center border-2 w-full text-center border-white"
        }
        value={inputValue}
        editable={!disabled}
        onChangeText={(text) => setInputValue(text)}
        keyboardType="numeric"
        onChange={(e) => CommitInputChange(e.nativeEvent.text)}
      />
      <Button disabled={disabled} title="-1" onPress={() => handleChange(count - 1)} />
    </View>
  );
}
