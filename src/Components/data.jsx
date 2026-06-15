import { create } from "zustand";
import nav_data from "../data/nav_data";

export const useNavStore = create((set) => ({
  val: 0,

  setVal: (num) => set({ val: num }),
}));