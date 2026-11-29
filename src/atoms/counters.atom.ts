import { atom } from "jotai";
import { splitAtom } from "jotai/utils";

export const CounterAtom = atom([0, 0, 0, 0, 0, 0]);
export const SplitCounters = splitAtom(CounterAtom);
