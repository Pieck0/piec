import { SplitCounters } from "@/atoms/counters.atom";
import {
  addToTotalAtom,
  resetCountersAtom,
  TotalAtom,
} from "@/atoms/totalCounter.atom";
import Counter from "@/components/counter";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { Button, Pressable, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const counterAtoms = useAtomValue(SplitCounters);
  const [total, setTotal] = useAtom(TotalAtom);

  const addToTotal = useSetAtom(addToTotalAtom);
  const resetCounters = useSetAtom(resetCountersAtom);

  const [inputValue, setInputValue] = useState(total.toString());
  const [isResetModalVisible, setIsResetModalVisible] = useState(false);

  function CommitInputChange(text: string) {
    const num = Number(text);
    if (text === "") setTotal(0);
    else if (isNaN(num) || num < 0 || num % 1 != 0)
      setInputValue(total.toString());
    else setTotal(num);
  }

  useEffect(() => {
    setInputValue(total.toString());
  }, [total]);

  return (
    <View className={"flex-1 border-2 border-white p-5 justify-between"}>
      <TextInput
        className={
          "text-white text-4xl font-bold self-center border-2 w-full text-center border-white"
        }
        value={inputValue}
        onChangeText={(text) => setInputValue(text)}
        keyboardType="numeric"
        onEndEditing={(e) => CommitInputChange(e.nativeEvent.text)}
      />

      <View className={" flex-row flex-wrap justify-between"}>
        {counterAtoms.map((atom, index) => (
          <Counter key={`counter-${index}`} atom={atom} />
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setIsResetModalVisible(true);
        }}
        className="self-center rounded-md border border-white px-4 py-1"
      >
        <Text className="text-sm text-white">reset</Text>
      </Pressable>

      <Button
        title={"Wrzuć na palete"}
        onPress={() => {
          addToTotal();
        }}
      />

      <ConfirmModal
        visible={isResetModalVisible}
        title="Czy na pewno chcesz zresetować wszystkie liczniki?"
        onClose={() => setIsResetModalVisible(false)}
        onConfirm={() => {
          void resetCounters();
        }}
      />
    </View>
  );
}
