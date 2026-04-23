"use client";

import { useEffect, useState } from "react";
import { X, Minus, Plus, Loader2, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { items, updateQuantity, removeItem, isOpen, closeCart, total } = useCart();
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(i => ({
            menuItemId: i.menuItemId,
            quantity: i.quantity,
            addons: i.addons.map(a => ({ id: a.id })),
          })),
        }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else throw new Error(data.error ?? "Checkout failed");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-40 bg-white/60 backdrop-blur-sm transition-opacity duration-200 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 h-full z-50 w-full max-w-xs bg-white border-l border-[rgba(0,0,255,0.1)] flex flex-col transform transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(0,0,255,0.08)]">
          <span className="text-[#0000ff] text-xs tracking-widest uppercase">Order</span>
          <button onClick={closeCart} className="text-[#0000ff] opacity-40 hover:opacity-100 transition-opacity">
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {items.length === 0 ? (
            <p className="text-[#0000ff] opacity-30 text-xs">Nothing added yet.</p>
          ) : (
            items.map((item, i) => {
              const addonTotal = item.addons.reduce((s, a) => s + a.price, 0);
              const lineTotal  = (item.unitPrice + addonTotal) * item.quantity;
              return (
                <div key={item.id} className={i > 0 ? "pt-6 border-t border-[rgba(0,0,255,0.06)]" : ""}>
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex-1 min-w-0">
                      <span className="text-[#0000ff] text-sm">The Blue Brother</span>
                      {item.addons.length > 0 && (
                        <p className="text-[#0000ff] opacity-50 text-xs mt-0.5">
                          + {item.addons.map(a => a.name).join(", ")}
                        </p>
                      )}
                    </div>
                    <span className="num text-[#0000ff] text-sm ml-3">${(lineTotal / 100).toFixed(2)}</span>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-[#0000ff] opacity-40 hover:opacity-100 transition-opacity"
                      >
                        <Minus size={13} strokeWidth={1.5} />
                      </button>
                      <span className="num text-[#0000ff] text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= 4}
                        className="text-[#0000ff] opacity-40 hover:opacity-100 disabled:opacity-20 transition-opacity"
                      >
                        <Plus size={13} strokeWidth={1.5} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#0000ff] opacity-20 hover:opacity-60 transition-opacity"
                    >
                      <Trash2 size={13} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="px-6 py-6 border-t border-[rgba(0,0,255,0.08)] space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-[#0000ff] opacity-40 text-xs uppercase tracking-widest">Total</span>
            <span className="num text-[#0000ff] text-sm">${(total / 100).toFixed(2)}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={loading || items.length === 0}
            className="w-full border border-[#0000ff] text-[#0000ff] text-xs tracking-widest uppercase py-3.5 hover:bg-[#0000ff] hover:text-white disabled:opacity-30 flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? <Loader2 size={13} className="animate-spin" /> : "Checkout"}
          </button>
          <p className="text-[#0000ff] opacity-25 text-[10px] text-center">Secured by Stripe</p>
        </div>
      </aside>
    </>
  );
}
