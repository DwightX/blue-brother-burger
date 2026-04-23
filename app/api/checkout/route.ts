import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";

interface OrderItem {
  menuItemId: string;
  quantity: number;
  addons: { id: string }[]; // prices resolved server-side — never trust client
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const items: OrderItem[] = body?.items;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items in order" }, { status: 400 });
    }

    for (const item of items) {
      if (typeof item.menuItemId !== "string" || !item.menuItemId) {
        return NextResponse.json({ error: "Invalid item" }, { status: 400 });
      }
      if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 4) {
        return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
      }
    }

    const totalQuantity = items.reduce((s, i) => s + i.quantity, 0);
    if (totalQuantity > 20) {
      return NextResponse.json({ error: "Too many items" }, { status: 400 });
    }

    // Fetch all needed menu items
    const menuItemIds = [...new Set(items.map(i => i.menuItemId))];
    const { data: menuItems } = await supabaseAdmin
      .from("menu_items")
      .select("id, name, price, inventory_count, is_available")
      .in("id", menuItemIds);

    if (!menuItems || menuItems.length !== menuItemIds.length) {
      return NextResponse.json({ error: "Invalid item selection" }, { status: 400 });
    }

    const menuItemMap = Object.fromEntries(menuItems.map(m => [m.id, m]));

    // Check availability and inventory per menu item
    for (const menuItemId of menuItemIds) {
      const mi = menuItemMap[menuItemId];
      if (!mi.is_available) {
        return NextResponse.json({ error: `${mi.name} is not available` }, { status: 409 });
      }
      const itemQty = items
        .filter(i => i.menuItemId === menuItemId)
        .reduce((s, i) => s + i.quantity, 0);
      if (mi.inventory_count < itemQty) {
        return NextResponse.json(
          { error: `Sorry — not enough inventory for ${mi.name}.` },
          { status: 409 }
        );
      }
    }

    // Resolve addon prices from DB — validate each belongs to the correct menu item
    const addonIds = [...new Set(items.flatMap(i => i.addons.map(a => a.id)))];
    const addonMap: Record<string, { id: string; name: string; price: number; is_available: boolean; menu_item_id: string }> = {};

    if (addonIds.length > 0) {
      const { data: dbAddons } = await supabaseAdmin
        .from("addons")
        .select("id, name, price, is_available, menu_item_id")
        .in("id", addonIds);

      if (!dbAddons || dbAddons.length !== addonIds.length) {
        return NextResponse.json({ error: "Invalid addon selection" }, { status: 400 });
      }

      for (const addon of dbAddons) {
        if (!addon.is_available) {
          return NextResponse.json({ error: `${addon.name} is no longer available` }, { status: 409 });
        }
        addonMap[addon.id] = addon;
      }

      // Verify each addon belongs to the menu item it's paired with
      for (const orderItem of items) {
        for (const addonRef of orderItem.addons) {
          const addon = addonMap[addonRef.id];
          if (addon.menu_item_id !== orderItem.menuItemId) {
            return NextResponse.json({ error: "Invalid addon for this item" }, { status: 400 });
          }
        }
      }
    }

    const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

    type LineItem = {
      price_data: { currency: string; unit_amount: number; product_data: { name: string; description?: string } };
      quantity: number;
    };

    const lineItems: LineItem[] = [];
    const resolvedItems: { menuItemId: string; quantity: number; addons: { id: string; name: string; price: number }[] }[] = [];

    for (const orderItem of items) {
      const mi = menuItemMap[orderItem.menuItemId];
      const resolvedAddons = orderItem.addons.map(a => addonMap[a.id]).filter(Boolean);
      const addonTotal = resolvedAddons.reduce((s, a) => s + a.price, 0);
      const unitAmount = mi.price + addonTotal;
      const addonNames = resolvedAddons.map(a => a.name).join(", ");

      lineItems.push({
        price_data: {
          currency: "usd",
          unit_amount: unitAmount,
          product_data: {
            name: mi.name,
            description: addonNames ? `+ ${addonNames}` : undefined,
          },
        },
        quantity: orderItem.quantity,
      });

      resolvedItems.push({
        menuItemId: orderItem.menuItemId,
        quantity: orderItem.quantity,
        addons: resolvedAddons,
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      metadata: {
        totalQuantity: String(totalQuantity),
        items: JSON.stringify(resolvedItems),
      },
      success_url: `${base}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/`,
      billing_address_collection: "auto",
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
