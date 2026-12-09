import { SplitCounters } from "@/atoms/counters.atom";
import { currentOrderAtom } from "@/atoms/currentOrder.atom";
import {
  addToTotalAtom,
  resetCountersAtom,
  TotalAtom,
} from "@/atoms/totalCounter.atom";
import Counter from "@/components/counter";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { Lucide } from "@react-native-vector-icons/lucide";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { Button, Pressable, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const counterAtoms = useAtomValue(SplitCounters);
  const [total, setTotal] = useAtom(TotalAtom);
  const [currentOrder, setCurrentOrder] = useAtom(currentOrderAtom);

  const addToTotal = useSetAtom(addToTotalAtom);
  const resetCounters = useSetAtom(resetCountersAtom);

  const [inputValue, setInputValue] = useState(total.toString());
  const [isResetModalVisible, setIsResetModalVisible] = useState(false);
  const [isOrderModalVisible, setIsOrderModalVisible] = useState(false);
  const [orderNumberInput, setOrderNumberInput] = useState("");
  const [batchInput, setBatchInput] = useState("");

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
      <View className="flex-row items-center justify-between">
        <View>
          {currentOrder ? (
            <>
              <Text className="text-white">{`nr zl: ${currentOrder.orderNumber}`}</Text>
              <Text className="text-white">{`partia: ${currentOrder.batch}`}</Text>
            </>
          ) : (
            <Text className="text-2xl font-bold text-white">
              Brak aktualnego zlecenia
            </Text>
          )}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Edit"
          onPress={() => {
            setOrderNumberInput(currentOrder?.orderNumber ?? "");
            setBatchInput(currentOrder?.batch ?? "");
            setIsOrderModalVisible(true);
          }}
          className="rounded-md border border-white px-4 py-2"
        >
          <Lucide name="pencil" size={24} color="white" />
        </Pressable>
      </View>

      <TextInput
        className={
          "text-white text-4xl font-bold self-center border-2 w-full text-center border-white"
        }
        value={inputValue}
        onChangeText={(text) => setInputValue(text)}
        editable={Boolean(currentOrder)}
        keyboardType="numeric"
        onEndEditing={(e) => CommitInputChange(e.nativeEvent.text)}
      />

      <View className={" flex-row flex-wrap justify-between"}>
        {counterAtoms.map((atom, index) => (
          <Counter
            key={`counter-${index}`}
            atom={atom}
            disabled={!currentOrder}
          />
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        disabled={!currentOrder}
        onPress={() => {
          setIsResetModalVisible(true);
        }}
        className={`self-center rounded-md border border-white px-4 py-2 ${!currentOrder ? "opacity-40" : ""}`}
      >
        <Text className="text-sm text-white">Zakończ paletę</Text>
      </Pressable>

      <Button
        title={"Wrzuć na palete"}
        onPress={() => {
          addToTotal();
        }}
      />

      <ConfirmModal
        visible={isOrderModalVisible}
        title="Aktualne zlecenie"
        onClose={() => setIsOrderModalVisible(false)}
        actions={[
          {
            title: "Zapisz",
            onClick: () => {
              setCurrentOrder({
                orderNumber: orderNumberInput,
                batch: batchInput,
              });
            },
          },
        ]}
      >
        <View className="gap-3">
          <TextInput
            accessibilityLabel="numer zlecenia"
            placeholder="numer zlecenia"
            placeholderTextColor="#a3a3a3"
            value={orderNumberInput}
            onChangeText={setOrderNumberInput}
            className="rounded-md border border-white px-3 py-2 text-white"
          />
          <TextInput
            accessibilityLabel="partia"
            placeholder="partia"
            placeholderTextColor="#a3a3a3"
            value={batchInput}
            onChangeText={setBatchInput}
            className="rounded-md border border-white px-3 py-2 text-white"
          />
        </View>
      </ConfirmModal>

      <ConfirmModal
        visible={isResetModalVisible}
        title="Co chcesz zakończyć?"
        onClose={() => setIsResetModalVisible(false)}
        actions={[
          {
            title: "Zakończ zlecenie",
            onClick: () => {
              resetCounters();
              setCurrentOrder(null);
            },
          },
          {
            title: "Paleta pełna",
            onClick: () => resetCounters(),
          },
        ]}
      />
    </View>
  );
}
