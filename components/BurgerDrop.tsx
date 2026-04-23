"use client";

import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { supabase, type MenuItem, type Addon } from "@/lib/supabase";
import { useCart } from "./CartProvider";

interface Props {
  initial: MenuItem | null;
  addons: Addon[];
}

export default function BurgerDrop({ initial, addons }: Props) {
  const [item, setItem]               = useState<MenuItem | null>(initial);
  const [quantity, setQuantity]       = useState(1);
  const [selectedAddons, setSelected] = useState<Addon[]>([]);
  const [itemPrice, setItemPrice]     = useState(initial?.price ?? 1800);
  const { addItem } = useCart();

  useEffect(() => {
    if (initial?.price) setItemPrice(initial.price);
  }, [initial?.price]);

  useEffect(() => {
    if (!initial) return;
    const channel = supabase
      .channel("menu-items-realtime")
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "menu_items" },
        (payload) => {
          const updated = payload.new as MenuItem;
          setItem(updated);
          setItemPrice(updated.price);
        }
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [initial]);

  function toggleAddon(addon: Addon) {
    setSelected(prev =>
      prev.find(a => a.id === addon.id)
        ? prev.filter(a => a.id !== addon.id)
        : [...prev, addon]
    );
  }

  function handleAdd() {
    if (soldOut) return;
    addItem(selectedAddons, quantity, itemPrice);
    setQuantity(1);
    setSelected([]);
  }

  const soldOut  = !item || !item.is_available || item.inventory_count <= 0;
  const lowStock = item && item.inventory_count > 0 && item.inventory_count <= 10;

  return (
    <section id="menu" className="pt-32 pb-24 px-8 max-w-2xl mx-auto">

      <div className="mb-12">
        <h1 className="text-[#0000ff] text-1xl font-extrabold">The Blue Brother Chorizo Burger.</h1>
      </div>

      <div className="w-full aspect-[4/3] border border-[rgba(0,0,255,0.1)] mb-10 relative overflow-hidden">
        <Image
          src="/burger.png"
          alt="The Blue Brother Chorizo Burger"
          fill
          className="object-cover"
          priority
        />
        {soldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80">
            <span className="text-[#0000ff] text-xs tracking-widest uppercase border border-[#0000ff] px-4 py-2">
              Sold Out
            </span>
          </div>
        )}
      </div>

      <div className="mb-8 space-y-1.5">
        <p className="text-[#0000ff] text-sm opacity-70">
          80/20 beef patty combined with mexican spiced chorizo, topped with housemade pickled red onions,
          a crema lime mayo spread, fresh mozzarella, and creamy avocado slices if you like.
        </p>
      </div>

      <div className="border-t border-[rgba(0,0,255,0.1)] mb-8" />

      <div className="flex items-baseline justify-between mb-6">
        <span className="num text-[#0000ff] text-sm">
          ${(itemPrice / 100).toFixed(2)}
        </span>
        {lowStock && !soldOut && (
          <span className="num text-[#0000ff] opacity-50 text-xs">{item!.inventory_count} remaining</span>
        )}
      </div>

      {addons.length > 0 && (
        <div className="mb-8 space-y-3">
          {addons.map((addon) => {
            const selected = selectedAddons.some(a => a.id === addon.id);
            return (
              <label key={addon.id} className="flex items-center justify-between cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div
                    onClick={() => toggleAddon(addon)}
                    className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                      selected
                        ? "border-[#0000ff] bg-[#0000ff]"
                        : "border-[rgba(0,0,255,0.25)] group-hover:border-[#0000ff]"
                    }`}
                  >
                    {selected && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span className="text-[#0000ff] text-sm opacity-70 group-hover:opacity-100 transition-opacity">
                    Add {addon.name}
                  </span>
                </div>
                <span className="num text-[#0000ff] text-xs opacity-40">+${(addon.price / 100).toFixed(2)}</span>
              </label>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setQuantity(q => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            className="text-[#0000ff] opacity-40 hover:opacity-100 disabled:opacity-20 transition-opacity"
          >
            <Minus size={14} strokeWidth={1.5} />
          </button>
          <span className="num text-[#0000ff] text-sm w-4 text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(q => Math.min(4, q + 1))}
            disabled={quantity >= 4}
            className="text-[#0000ff] opacity-40 hover:opacity-100 disabled:opacity-20 transition-opacity"
          >
            <Plus size={14} strokeWidth={1.5} />
          </button>
        </div>

        <button
          onClick={handleAdd}
          disabled={soldOut}
          className="flex-1 border border-[#0000ff] text-[#0000ff] text-xs tracking-widest uppercase py-3 hover:bg-[#0000ff] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          {soldOut ? "Sold Out" : "Add to Order"}
        </button>
      </div>
    </section>
  );
}
