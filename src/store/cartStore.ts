import React from "react";
import { create } from "zustand";

export type CartItem = {
  id: number;
  heading: string;
  price: string;
  cancelPrice?: string;
  discount?: string;
  rating?: number;
  qty: number;
  Img?: React.FC<{ width?: number; height?: number }>;
};

type CartState = {
  items: Record<number, CartItem>;
  totalItems: number;
  totalAmount: number;
  addItem: (item: Omit<CartItem, "qty">) => void;
  increment: (id: number) => void;
  decrement: (id: number) => void;
  removeItem: (id: number) => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: {},
  totalItems: 0,
  totalAmount: 0,

  addItem: (item) =>
    set((state) => {
      const prev = state.items[item.id];
      const items = {
        ...state.items,
        [item.id]: prev
          ? { ...prev, qty: prev.qty + 1 }
          : { ...item, qty: 1 },
      };
      return { items, ...calculateTotals(items) };
    }),

  increment: (id) =>
    set((state) => {
      const prev = state.items[id];
      if (!prev) return state;
      const items = {
        ...state.items,
        [id]: { ...prev, qty: prev.qty + 1 },
      };
      return { items, ...calculateTotals(items) };
    }),

  decrement: (id) =>
    set((state) => {
      const prev = state.items[id];
      if (!prev) return state;
      const items = { ...state.items };
      if (prev.qty > 1) {
        items[id] = { ...prev, qty: prev.qty - 1 };
      } else {
        delete items[id];
      }
      return { items, ...calculateTotals(items) };
    }),

  removeItem: (id) =>
    set((state) => {
      const items = { ...state.items };
      delete items[id];
      return { items, ...calculateTotals(items) };
    }),
}));

function calculateTotals(items: Record<number, CartItem>) {
  const itemsArray = Object.values(items);
  const totalItems = itemsArray.reduce((sum, item) => sum + (item.qty || 0), 0);
  const totalAmount = itemsArray.reduce((sum, item) => {
    const priceStr = String(item.price || '0');
    const price = parseFloat(priceStr.replace(/[^0-9.-]+/g, ''));
    const validPrice = isNaN(price) ? 0 : price;
    const validQty = item.qty || 0;
    return sum + (validPrice * validQty);
  }, 0);

  return { totalItems, totalAmount };
}