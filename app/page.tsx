import { supabaseAdmin } from "@/lib/supabase";
import BurgerDrop from "@/components/BurgerDrop";
import { Mail, Phone } from "lucide-react";
import type { MenuItem, Addon } from "@/lib/supabase";

const FALLBACK_BURGER: MenuItem = {
  id: "demo",
  name: "The Blue Brother",
  description:
    "Beef & Mexican chorizo patty · Homemade pickled red onions · Green chili aioli · Fresh mozzarella · Brioche bun",
  price: 1800,
  inventory_count: 50,
  is_available: true,
  image_url: null,
};

const FALLBACK_ADDONS: Addon[] = [
  { id: "avocado-fallback", name: "Avocado", price: 300, is_available: true },
];

async function getData() {
  try {
    const [burgerRes, addonsRes] = await Promise.all([
      supabaseAdmin.from("menu_items").select("*").single(),
      supabaseAdmin.from("addons").select("*").eq("is_available", true),
    ]);
    return {
      burger: burgerRes.data ?? FALLBACK_BURGER,
      addons: addonsRes.data && addonsRes.data.length > 0 ? addonsRes.data : FALLBACK_ADDONS,
    };
  } catch {
    return { burger: FALLBACK_BURGER, addons: FALLBACK_ADDONS };
  }
}

export default async function HomePage() {
  const { burger, addons } = await getData();

  return (
    <main className="max-w-2xl mx-auto px-8">

      <BurgerDrop initial={burger} addons={addons} />

      <div className="border-t border-[rgba(0,0,255,0.08)]" />

      <section id="about" className="py-20">
        <p className="text-[#0000ff] opacity-40 text-xs tracking-widest uppercase mb-6">About</p>
        <p className="text-[#0000ff] text-sm font-bold leading-relaxed max-w-md mb-4">
          Growing up in southern California, your guranteed to have a In and Out Burger and to be fully emersed in various cultures. Blue Brother Burger. is what happens
          when I blend both of those things together. A love letter to the classic American burger, with a little bit of love to the hispanic culture that I was raised around.
        </p>
        <p className="text-[#0000ff] opacity-60 text-sm font-bold leading-relaxed max-w-md mb-4">
          The patty is half beef, half Mexican chorizo, Topped with
          red onions we pickle ourselves, a green chili aioli made from scratch, and fresh mozzarella
          instead of the usual american. Avocado if you want it (HIGHLY Recomended).
        </p>
        <p className="text-[#0000ff] opacity-60 text-sm font-bold leading-relaxed max-w-md">
          Pop-up only. Saturdays. Clearwater, Florida.
        </p>
      </section>

      <div className="border-t border-[rgba(0,0,255,0.08)]" />

      <footer className="py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <a href="mailto:hello@bluebrother.la" className="text-[#0000ff] opacity-40 hover:opacity-100 transition-opacity">
            <Mail size={14} strokeWidth={1.5} />
          </a>
          <a href="tel:+13105550100" className="text-[#0000ff] opacity-40 hover:opacity-100 transition-opacity">
            <Phone size={14} strokeWidth={1.5} />
          </a>
        </div>
        <p className="text-[#0000ff] opacity-25 text-xs">
          © {new Date().getFullYear()} Blue Brother Burger. · Clearwater, Florida
        </p>
      </footer>

    </main>
  );
}
