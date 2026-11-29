import { atom } from "jotai";
import { CounterAtom } from "./counters.atom";

export const TotalAtom = atom<number>(0);

export const addToTotalAtom = atom(null, (get, set) => {
  const counters = get(CounterAtom);
  const updatedCounters = counters.reduce((acc, curr) => acc + curr, 0);
  const total = get(TotalAtom);
  set(TotalAtom, total + updatedCounters);
  set(CounterAtom, [0, 0, 0, 0, 0, 0]);
});
