import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { isAuthorized } from "../_auth";

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json() as Record<string, unknown>;

  if (typeof body.menu_item_id !== "string" || !body.menu_item_id) {
    return NextResponse.json({ error: "menu_item_id required" }, { status: 400 });
  }
  if (typeof body.name !== "string" || !body.name.trim()) {
    return NextResponse.json({ error: "name required" }, { status: 400 });
  }
  if (typeof body.price !== "number" || !Number.isInteger(body.price) || body.price < 0) {
    return NextResponse.json({ error: "price must be a non-negative integer (cents)" }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("addons")
    .insert({
      menu_item_id: body.menu_item_id,
      name:         body.name.trim(),
      price:        body.price,
      is_available: typeof body.is_available === "boolean" ? body.is_available : true,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ addon: data });
}
