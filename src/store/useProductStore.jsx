
import { products } from "../data/products";
import {create} from "zustand/react";

export const useProductStore = create((set) => ({
    products,
    category: "All",
    setCategory: (category) => set({ category }),
}));
