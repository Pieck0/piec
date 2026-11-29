import { SplitCounters } from "@/atoms/counters.atom";
import { addToTotalAtom, TotalAtom } from "@/atoms/totalCounter.atom";
import Counter from "@/components/counter";
import { useAtomValue, useSetAtom } from "jotai";
import { Button, Text, View } from "react-native";

export default function HomeScreen() {
  const counterAtoms = useAtomValue(SplitCounters);
  const total = useAtomValue(TotalAtom);

  const addToTotal = useSetAtom(addToTotalAtom);

  return (
    <View className={"flex-1 border-2 border-white p-5 justify-between"}>
      <Text className={"text-white text-4xl font-bold self-center"}>
        {total}
      </Text>

      <View className={" flex-row flex-wrap justify-between"}>
        {counterAtoms.map((atom, index) => (
          <Counter key={`counter-${index}`} atom={atom} />
        ))}
      </View>

      <Button
        title={"Wrzuć na palete"}
        onPress={() => {
          addToTotal();
        }}
      />
    </View>
  );
}
