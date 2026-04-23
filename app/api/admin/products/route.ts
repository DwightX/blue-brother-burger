import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { isAuthorized } from "../_auth";

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Try with addons join; fall back to plain select if the FK migration hasn't been run yet
  let result = await supabaseAdmin
    .from("menu_items")
    .select("*, addons(*)")
    .order("created_at", { ascending: true });

  if (result.error) {
    result = await supabaseAdmin
      .from("menu_items")
      .select("*")
      .order("created_at", { ascending: true });
  }

  if (result.error) return NextResponse.json({ error: result.error.message }, { status: 500 });

  const products = (result.data ?? []).map((p: Record<string, unknown>) => ({
    ...p,
    addons: Array.isArray(p.addons) ? p.addons : [],
  }));

  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json() as {
    name: string;
    description: string;
    price: number;         // cents
    inventory_count: number;
    image_url: string | null;
    is_available: boolean;
  };

  const { data, error } = await supabaseAdmin
    .from("menu_items")
    .insert({
      name:            body.name,
      description:     body.description,
      price:           body.price,
      inventory_count: body.inventory_count,
      image_url:       body.image_url || null,
      is_available:    body.is_available,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ product: data });
}
