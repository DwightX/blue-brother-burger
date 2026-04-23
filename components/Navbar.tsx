"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import BlueLogo from "./BlueLogo";
import { useCart } from "./CartProvider";

export default function Navbar() {
  const { totalQuantity, inCart, openCart } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-white/90 backdrop-blur-sm">
      <Link href="/" className="hover:opacity-70 transition-opacity">
        <BlueLogo className="h-[48px] w-auto" />
      </Link>

      <div className="flex items-center gap-6">
        <button
          onClick={openCart}
          aria-label="Open cart"
          className="relative text-[#0000ff] opacity-60 hover:opacity-100 transition-opacity"
        >
          <ShoppingBag size={16} strokeWidth={1.5} />
          {inCart && (
            <span className="absolute -top-1 -right-1 bg-[#0000ff] text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center leading-none">
              {totalQuantity}
            </span>
          )}
        </button>
        <Link href="/contact" className="text-[#0000ff] text-sm opacity-50 hover:opacity-100 transition-opacity tracking-wide">
          Contact
        </Link>
      </div>
    </nav>
  );
}
