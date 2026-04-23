import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import CartDrawer from "@/components/CartDrawer";
import Navbar from "@/components/Navbar";
import ClockFlag from "@/components/ClockFlag";
import BouncingBurger from "@/components/BouncingBurger";

export const metadata: Metadata = {
  title: "Blue Brother Burger. — Pop-Up · Clearwater, FL",
  description: "Handcrafted flavors. Limited drops. Clearwater, Florida.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body className="min-h-full bg-white text-[#0000ff]">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          {children}
          <div className="fixed bottom-6 left-8 z-40 pointer-events-none">
            <p className="text-[#0000ff] opacity-40 text-xs tracking-widest">Blue Brother Burger.</p>
          </div>
          <ClockFlag />
          <BouncingBurger />
        </CartProvider>
      </body>
    </html>
  );
}
