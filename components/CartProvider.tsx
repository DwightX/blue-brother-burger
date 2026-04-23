"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { Addon } from "@/lib/supabase";

export interface CartItem {
  id: string;          // menuItemId:addonIds — unique per item+config combo
  menuItemId: string;
  itemName: string;
  quantity: number;
  addons: Addon[];
  unitPrice: number;   // base item price in cents
}

function cartKey(menuItemId: string, addons: Addon[]): string {
  const sorted = [...addons].sort((a, b) => a.id.localeCompare(b.id)).map(a => a.id);
  return `${menuItemId}:${sorted.length ? sorted.join("|") : "plain"}`;
}

interface CartContextType {
  items: CartItem[];
  addItem: (menuItemId: string, itemName: string, addons: Addon[], quantity: number, unitPrice: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  isOpen: boolean;
  inCart: boolean;
  openCart: () => void;
  closeCart: () => void;
  total: number;
  totalQuantity: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  function addItem(menuItemId: string, itemName: string, addons: Addon[], quantity: number, unitPrice: number) {
    const key = cartKey(menuItemId, addons);
    setItems(prev => {
      const existing = prev.find(i => i.id === key);
      if (existing) {
        return prev.map(i =>
          i.id === key ? { ...i, quantity: Math.min(4, i.quantity + quantity) } : i
        );
      }
      return [...prev, { id: key, menuItemId, itemName, quantity: Math.min(4, quantity), addons, unitPrice }];
    });
    setIsOpen(true);
  }

  function updateQuantity(id: string, quantity: number) {
    if (quantity <= 0) {
      setItems(prev => prev.filter(i => i.id !== id));
    } else {
      setItems(prev =>
        prev.map(i => i.id === id ? { ...i, quantity: Math.min(4, quantity) } : i)
      );
    }
  }

  function removeItem(id: string) {
    setItems(prev => prev.filter(i => i.id !== id));
  }

  const total = items.reduce((sum, item) => {
    const addonSum = item.addons.reduce((s, a) => s + a.price, 0);
    return sum + (item.unitPrice + addonSum) * item.quantity;
  }, 0);

  const totalQuantity = items.reduce((s, i) => s + i.quantity, 0);
  const inCart = items.length > 0;

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      updateQuantity,
      removeItem,
      isOpen,
      inCart,
      openCart:  () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      total,
      totalQuantity,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
