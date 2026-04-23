import { createClient } from "@supabase/supabase-js";

const url  = process.env.NEXT_PUBLIC_SUPABASE_URL  ?? "https://placeholder.supabase.co";
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder";
const svc  = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "placeholder";

export const supabase      = createClient(url, anon);
export const supabaseAdmin = createClient(url, svc, {
  auth: { autoRefreshToken: false, persistSession: false },
});

export type Addon = {
  id: string;
  menu_item_id: string;
  name: string;
  price: number;
  is_available: boolean;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  inventory_count: number;
  is_available: boolean;
  image_url: string | null;
  addons?: Addon[]; // populated via join when fetched with select("*, addons(*)")
};

export type Order = {
  id: string;
  stripe_session_id: string;
  customer_email: string;
  customer_name: string | null;
  quantity: number;
  total: number;
  status: "paid" | "fulfilled" | "cancelled";
  selected_addons: Addon[];
  created_at: string;
};
