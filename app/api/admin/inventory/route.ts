import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { isAuthorized } from "../_auth";

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { data, error } = await supabaseAdmin
      .from("menu_items")
      .select("inventory_count, is_available")
      .single();

    if (error || !data) {
      return NextResponse.json({ inventory_count: 50, is_available: true });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ inventory_count: 50, is_available: true });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json() as { inventory_count?: unknown; is_available?: unknown };

  // Whitelist — only these two fields may be updated
  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (typeof body.inventory_count === "number" && Number.isInteger(body.inventory_count) && body.inventory_count >= 0) {
    update.inventory_count = body.inventory_count;
  }
  if (typeof body.is_available === "boolean") {
    update.is_available = body.is_available;
  }

  const { error } = await supabaseAdmin
    .from("menu_items")
    .update(update)
    .not("id", "is", null);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
