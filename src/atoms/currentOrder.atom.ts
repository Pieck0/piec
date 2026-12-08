import { createAsyncStorage } from "@react-native-async-storage/async-storage";
import { atomWithStorage, createJSONStorage } from "jotai/utils";

export type CurrentOrder = {
  orderNumber: string;
  batch: string;
} | null;

const storage = createJSONStorage<CurrentOrder>(() =>
  createAsyncStorage("currentOrder"),
);

export const currentOrderAtom = atomWithStorage<CurrentOrder>(
  "currentOrder",
  null,
  storage,
  { getOnInit: true },
);
