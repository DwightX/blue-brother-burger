import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig  = req.headers.get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("[webhook] signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session       = event.data.object as Stripe.Checkout.Session;
    const totalQuantity = parseInt(session.metadata?.totalQuantity ?? "1", 10);
    const items         = JSON.parse(session.metadata?.items ?? "[]") as {
      menuItemId: string;
      quantity: number;
      addons: { id: string; name: string; price: number }[];
    }[];

    // Decrement inventory per menu item
    const quantityPerItem: Record<string, number> = {};
    for (const item of items) {
      quantityPerItem[item.menuItemId] = (quantityPerItem[item.menuItemId] ?? 0) + item.quantity;
    }

    const menuItemIds = Object.keys(quantityPerItem);
    if (menuItemIds.length > 0) {
      const { data: menuItems } = await supabaseAdmin
        .from("menu_items")
        .select("id, inventory_count")
        .in("id", menuItemIds);

      if (menuItems) {
        for (const mi of menuItems) {
          await supabaseAdmin
            .from("menu_items")
            .update({
              inventory_count: Math.max(0, mi.inventory_count - (quantityPerItem[mi.id] ?? 0)),
              updated_at: new Date().toISOString(),
            })
            .eq("id", mi.id);
        }
      }
    }

    // Record order
    await supabaseAdmin.from("orders").insert({
      stripe_session_id: session.id,
      customer_email:    session.customer_details?.email ?? "unknown",
      customer_name:     session.customer_details?.name  ?? null,
      quantity:          totalQuantity,
      total:             session.amount_total ?? 0,
      status:            "paid",
      selected_addons:   items,
    });
  }

  return NextResponse.json({ received: true });
}
