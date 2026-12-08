import { createAsyncStorage } from "@react-native-async-storage/async-storage";
import { atom } from "jotai";
import { atomWithStorage, createJSONStorage } from "jotai/utils";
import { CounterAtom } from "./counters.atom";

const storage = createJSONStorage<number>(() =>
  createAsyncStorage("totalCounter"),
);

export const TotalAtom = atomWithStorage<number>("total", 0, storage, {
  getOnInit: true,
});

export const addToTotalAtom = atom(null, async (get, set) => {
  const counters = get(CounterAtom);
  const updatedCounters = counters.reduce((acc, curr) => acc + curr, 0);
  const total = await get(TotalAtom);
  await set(TotalAtom, total + updatedCounters);
  set(CounterAtom, [0, 0, 0, 0, 0, 0]);
});

export const resetCountersAtom = atom(null, async (_get, set) => {
  set(CounterAtom, [0, 0, 0, 0, 0, 0]);
  await set(TotalAtom, 0);
});
