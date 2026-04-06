import { create } from "zustand";
import { initialTransactions } from "../data/mockData";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
  (set) => ({
  // 1. Global State Variables
  role: "viewer",
  transactions: initialTransactions,

  // 2. Actions (Functions to change the state)
  setRole: (newRole) => set({ role: newRole }),

  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [transaction, ...state.transactions],
    })),

  editTransaction: (updatedTransaction) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === updatedTransaction.id ? updatedTransaction : t,
      ),
    })),

  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),
})));
