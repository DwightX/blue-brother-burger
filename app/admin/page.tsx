"use client";

import { useState, useEffect, useCallback } from "react";
import {
  LogOut, RefreshCw, ChevronUp, ChevronDown, Loader2,
  CheckCheck, Download, Eye, EyeOff, Plus, Pencil, Trash2, X, Check,
} from "lucide-react";
import type { Order, MenuItem, Addon } from "@/lib/supabase";

type ProductWithAddons = MenuItem & { addons: Addon[] };

// ── Shared input style ─────────────────────────────────────────────────────
const INPUT = "w-full border border-[rgba(0,0,255,0.2)] focus:border-[#0000ff] text-[#0000ff] placeholder-[rgba(0,0,255,0.3)] px-3 py-2 text-sm outline-none transition-colors bg-white";
const LABEL = "text-[#0000ff] opacity-40 text-[10px] uppercase tracking-widest block mb-1";

// ── Auth gate ──────────────────────────────────────────────────────────────

function LoginGate({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const [showPass, setShowPass] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) onSuccess();
    else setError("Wrong password.");
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-8">
      <div className="w-full max-w-xs">
        <p className="text-[#0000ff] opacity-40 text-xs tracking-widest uppercase mb-6">Admin</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={INPUT + " pr-9"}
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0000ff] opacity-30 hover:opacity-80 transition-opacity"
            >
              {showPass ? <EyeOff size={14} strokeWidth={1.5} /> : <Eye size={14} strokeWidth={1.5} />}
            </button>
          </div>
          {error && <p className="text-[#0000ff] text-xs">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full border border-[#0000ff] text-[#0000ff] text-xs tracking-widest uppercase py-3 hover:bg-[#0000ff] hover:text-white disabled:opacity-30 flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? <Loader2 size={13} className="animate-spin" /> : "Enter"}
          </button>
        </form>
      </div>
    </div>
  );
}

// ── Product form (shared for create + edit) ────────────────────────────────

interface ProductDraft {
  name: string;
  description: string;
  price: string;           // dollars, e.g. "18.00"
  inventory_count: string;
  image_url: string;
  is_available: boolean;
}

const emptyDraft = (): ProductDraft => ({
  name: "", description: "", price: "18.00",
  inventory_count: "50", image_url: "", is_available: true,
});

function itemToDraft(item: MenuItem): ProductDraft {
  return {
    name:            item.name,
    description:     item.description,
    price:           (item.price / 100).toFixed(2),
    inventory_count: String(item.inventory_count),
    image_url:       item.image_url ?? "",
    is_available:    item.is_available,
  };
}

function draftToPayload(d: ProductDraft) {
  return {
    name:            d.name.trim(),
    description:     d.description.trim(),
    price:           Math.round(parseFloat(d.price || "0") * 100),
    inventory_count: parseInt(d.inventory_count || "0", 10),
    image_url:       d.image_url.trim() || null,
    is_available:    d.is_available,
  };
}

function ProductForm({
  draft, onChange, onSave, onCancel, saving, submitLabel,
}: {
  draft: ProductDraft;
  onChange: (d: ProductDraft) => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
  submitLabel: string;
}) {
  const set = (key: keyof ProductDraft) => (
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange({ ...draft, [key]: e.target.value })
  );

  return (
    <div className="border border-[rgba(0,0,255,0.1)] p-5 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={LABEL}>Name</label>
          <input value={draft.name} onChange={set("name")} placeholder="The Blue Brother" className={INPUT} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL}>Price ($)</label>
            <input
              value={draft.price}
              onChange={set("price")}
              type="number"
              min="0"
              step="0.01"
              placeholder="18.00"
              className={INPUT}
            />
          </div>
          <div>
            <label className={LABEL}>Stock</label>
            <input
              value={draft.inventory_count}
              onChange={set("inventory_count")}
              type="number"
              min="0"
              placeholder="50"
              className={INPUT}
            />
          </div>
        </div>
      </div>

      <div>
        <label className={LABEL}>Description</label>
        <textarea
          value={draft.description}
          onChange={set("description")}
          placeholder="Beef & chorizo patty, pickled red onions…"
          rows={2}
          className={INPUT + " resize-none"}
        />
      </div>

      <div>
        <label className={LABEL}>Image URL (optional)</label>
        <input value={draft.image_url} onChange={set("image_url")} placeholder="https://…" className={INPUT} />
      </div>

      <div className="flex items-center justify-between pt-1">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <div
            onClick={() => onChange({ ...draft, is_available: !draft.is_available })}
            className={`w-4 h-4 border flex items-center justify-center transition-colors ${
              draft.is_available ? "border-[#0000ff] bg-[#0000ff]" : "border-[rgba(0,0,255,0.25)]"
            }`}
          >
            {draft.is_available && (
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
          <span className="text-[#0000ff] text-xs opacity-60">Available for ordering</span>
        </label>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="text-[#0000ff] opacity-40 hover:opacity-100 transition-opacity"
          >
            <X size={15} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={saving || !draft.name.trim()}
            className="border border-[#0000ff] text-[#0000ff] text-xs tracking-widest uppercase px-4 py-2 hover:bg-[#0000ff] hover:text-white disabled:opacity-30 flex items-center gap-2 transition-colors"
          >
            {saving ? <Loader2 size={12} className="animate-spin" /> : submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Products tab ───────────────────────────────────────────────────────────

const emptyAddonDraft = () => ({ name: "", price: "0.00" });

function ProductsTab() {
  const [products,        setProducts]        = useState<ProductWithAddons[]>([]);
  const [loading,         setLoading]         = useState(true);
  const [editingId,       setEditingId]        = useState<string | null>(null);
  const [editDraft,       setEditDraft]        = useState<ProductDraft>(emptyDraft());
  const [newDraft,        setNewDraft]         = useState<ProductDraft>(emptyDraft());
  const [showNew,         setShowNew]          = useState(false);
  const [savingId,        setSavingId]         = useState<string | null>(null);
  const [savingNew,       setSavingNew]        = useState(false);
  const [confirmDel,      setConfirmDel]       = useState<string | null>(null);
  // Addon state
  const [addingAddonFor,  setAddingAddonFor]   = useState<string | null>(null);
  const [newAddonDraft,   setNewAddonDraft]    = useState(emptyAddonDraft());
  const [editingAddonId,  setEditingAddonId]   = useState<string | null>(null);
  const [editAddonDraft,  setEditAddonDraft]   = useState(emptyAddonDraft());
  const [savingAddonId,   setSavingAddonId]    = useState<string | null>(null);
  const [confirmDelAddon, setConfirmDelAddon]  = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/products");
    if (res.ok) {
      const d = await res.json();
      setProducts(d.products ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function startEdit(item: ProductWithAddons) {
    setEditingId(item.id);
    setEditDraft(itemToDraft(item));
    setShowNew(false);
  }

  async function saveEdit() {
    if (!editingId) return;
    setSavingId(editingId);
    const res = await fetch(`/api/admin/products/${editingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draftToPayload(editDraft)),
    });
    if (res.ok) {
      const d = await res.json();
      setProducts((prev) => prev.map((p) =>
        p.id === editingId ? { ...d.product, addons: p.addons } : p
      ));
      setEditingId(null);
    }
    setSavingId(null);
  }

  async function createProduct() {
    setSavingNew(true);
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draftToPayload(newDraft)),
    });
    if (res.ok) {
      const d = await res.json();
      setProducts((prev) => [...prev, { ...d.product, addons: [] }]);
      setShowNew(false);
      setNewDraft(emptyDraft());
    }
    setSavingNew(false);
  }

  async function deleteProduct(id: string) {
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) setProducts((prev) => prev.filter((p) => p.id !== id));
    setConfirmDel(null);
  }

  // ── Addon helpers ──────────────────────────────────────────────────────────

  async function createAddon(menuItemId: string) {
    setSavingAddonId(`new-${menuItemId}`);
    const res = await fetch("/api/admin/addons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        menu_item_id: menuItemId,
        name:         newAddonDraft.name.trim(),
        price:        Math.round(parseFloat(newAddonDraft.price || "0") * 100),
        is_available: true,
      }),
    });
    if (res.ok) {
      const d = await res.json();
      setProducts(prev => prev.map(p =>
        p.id === menuItemId ? { ...p, addons: [...p.addons, d.addon] } : p
      ));
      setAddingAddonFor(null);
      setNewAddonDraft(emptyAddonDraft());
    }
    setSavingAddonId(null);
  }

  async function saveAddonEdit(addonId: string, menuItemId: string) {
    setSavingAddonId(addonId);
    const res = await fetch(`/api/admin/addons/${addonId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name:  editAddonDraft.name.trim(),
        price: Math.round(parseFloat(editAddonDraft.price || "0") * 100),
      }),
    });
    if (res.ok) {
      const d = await res.json();
      setProducts(prev => prev.map(p =>
        p.id === menuItemId
          ? { ...p, addons: p.addons.map(a => a.id === addonId ? d.addon : a) }
          : p
      ));
      setEditingAddonId(null);
    }
    setSavingAddonId(null);
  }

  async function toggleAddon(addon: Addon, menuItemId: string) {
    setSavingAddonId(addon.id);
    const res = await fetch(`/api/admin/addons/${addon.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_available: !addon.is_available }),
    });
    if (res.ok) {
      const d = await res.json();
      setProducts(prev => prev.map(p =>
        p.id === menuItemId
          ? { ...p, addons: p.addons.map(a => a.id === addon.id ? d.addon : a) }
          : p
      ));
    }
    setSavingAddonId(null);
  }

  async function deleteAddon(addonId: string, menuItemId: string) {
    const res = await fetch(`/api/admin/addons/${addonId}`, { method: "DELETE" });
    if (res.ok) {
      setProducts(prev => prev.map(p =>
        p.id === menuItemId ? { ...p, addons: p.addons.filter(a => a.id !== addonId) } : p
      ));
    }
    setConfirmDelAddon(null);
  }

  if (loading) {
    return <div className="py-12 flex justify-center"><Loader2 size={16} className="text-[#0000ff] opacity-30 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <p className="text-[#0000ff] opacity-40 text-xs tracking-widest uppercase">Items</p>
        <button
          onClick={() => { setShowNew((v) => !v); setEditingId(null); setNewDraft(emptyDraft()); }}
          className="flex items-center gap-1.5 text-[#0000ff] text-xs border border-[rgba(0,0,255,0.2)] hover:border-[#0000ff] px-3 py-1.5 transition-colors"
        >
          <Plus size={12} strokeWidth={1.5} /> New Item
        </button>
      </div>

      {/* New item form */}
      {showNew && (
        <ProductForm
          draft={newDraft}
          onChange={setNewDraft}
          onSave={createProduct}
          onCancel={() => setShowNew(false)}
          saving={savingNew}
          submitLabel="Create"
        />
      )}

      {/* Item list */}
      {products.length === 0 && !showNew ? (
        <p className="text-[#0000ff] opacity-30 text-sm">No items yet.</p>
      ) : (
        <div className="space-y-3">
          {products.map((item) => (
            <div key={item.id} className="border border-[rgba(0,0,255,0.1)]">
              {editingId === item.id ? (
                <div className="p-0">
                  <ProductForm
                    draft={editDraft}
                    onChange={setEditDraft}
                    onSave={saveEdit}
                    onCancel={() => setEditingId(null)}
                    saving={savingId === item.id}
                    submitLabel="Save"
                  />
                </div>
              ) : (
                <div className="px-5 py-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span className="text-[#0000ff] text-sm">{item.name}</span>
                      <span className="text-[#0000ff] opacity-40 text-xs num">
                        ${(item.price / 100).toFixed(2)}
                      </span>
                      <span className="text-[#0000ff] opacity-40 text-xs num">
                        {item.inventory_count} in stock
                      </span>
                      <span className={`text-[10px] uppercase tracking-widest ${item.is_available ? "text-[#0000ff]" : "text-[#0000ff] opacity-30"}`}>
                        {item.is_available ? "Available" : "Hidden"}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-[#0000ff] opacity-40 text-xs mt-1 truncate max-w-sm">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <button
                      onClick={() => startEdit(item)}
                      className="text-[#0000ff] opacity-30 hover:opacity-100 transition-opacity"
                      title="Edit"
                    >
                      <Pencil size={13} strokeWidth={1.5} />
                    </button>
                    {confirmDel === item.id ? (
                      <div className="flex items-center gap-2">
                        <span className="text-[#0000ff] opacity-50 text-xs">Delete?</span>
                        <button onClick={() => deleteProduct(item.id)} className="text-[#0000ff] opacity-60 hover:opacity-100 transition-opacity">
                          <Check size={13} strokeWidth={1.5} />
                        </button>
                        <button onClick={() => setConfirmDel(null)} className="text-[#0000ff] opacity-30 hover:opacity-100 transition-opacity">
                          <X size={13} strokeWidth={1.5} />
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => setConfirmDel(item.id)} className="text-[#0000ff] opacity-20 hover:opacity-70 transition-opacity">
                        <Trash2 size={13} strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ── Addon section ─────────────────────────────────────────── */}
              <div className="border-t border-[rgba(0,0,255,0.06)] px-5 py-3 space-y-2">
                <p className="text-[#0000ff] opacity-30 text-[10px] uppercase tracking-widest mb-2">Options</p>

                {item.addons.length === 0 && addingAddonFor !== item.id && (
                  <p className="text-[#0000ff] opacity-20 text-xs">No options yet.</p>
                )}

                {item.addons.map((addon) => (
                  <div key={addon.id} className="flex items-center gap-3 min-h-[28px]">
                    {editingAddonId === addon.id ? (
                      <>
                        <input
                          value={editAddonDraft.name}
                          onChange={e => setEditAddonDraft(d => ({ ...d, name: e.target.value }))}
                          placeholder="Name"
                          className={INPUT + " flex-1"}
                        />
                        <input
                          value={editAddonDraft.price}
                          onChange={e => setEditAddonDraft(d => ({ ...d, price: e.target.value }))}
                          type="number" min="0" step="0.01" placeholder="0.00"
                          className={INPUT + " w-20"}
                        />
                        <button
                          onClick={() => saveAddonEdit(addon.id, item.id)}
                          disabled={savingAddonId === addon.id || !editAddonDraft.name.trim()}
                          className="text-[#0000ff] opacity-50 hover:opacity-100 disabled:opacity-20 transition-opacity"
                        >
                          {savingAddonId === addon.id
                            ? <Loader2 size={12} className="animate-spin" />
                            : <Check size={13} strokeWidth={1.5} />}
                        </button>
                        <button onClick={() => setEditingAddonId(null)} className="text-[#0000ff] opacity-30 hover:opacity-100 transition-opacity">
                          <X size={13} strokeWidth={1.5} />
                        </button>
                      </>
                    ) : (
                      <>
                        {/* Available toggle */}
                        <button
                          onClick={() => toggleAddon(addon, item.id)}
                          disabled={savingAddonId === addon.id}
                          className={`w-3.5 h-3.5 border flex-shrink-0 flex items-center justify-center transition-colors disabled:opacity-40 ${
                            addon.is_available
                              ? "border-[#0000ff] bg-[#0000ff]"
                              : "border-[rgba(0,0,255,0.25)]"
                          }`}
                          title={addon.is_available ? "Disable" : "Enable"}
                        >
                          {addon.is_available && (
                            <svg width="7" height="5" viewBox="0 0 8 6" fill="none">
                              <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </button>
                        <span className={`text-xs flex-1 ${addon.is_available ? "text-[#0000ff]" : "text-[#0000ff] opacity-30"}`}>
                          {addon.name}
                        </span>
                        <span className="num text-[#0000ff] opacity-40 text-xs">
                          +${(addon.price / 100).toFixed(2)}
                        </span>
                        <button
                          onClick={() => {
                            setEditingAddonId(addon.id);
                            setEditAddonDraft({ name: addon.name, price: (addon.price / 100).toFixed(2) });
                          }}
                          className="text-[#0000ff] opacity-20 hover:opacity-70 transition-opacity"
                          title="Edit option"
                        >
                          <Pencil size={11} strokeWidth={1.5} />
                        </button>
                        {confirmDelAddon === addon.id ? (
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => deleteAddon(addon.id, item.id)} className="text-[#0000ff] opacity-60 hover:opacity-100 transition-opacity">
                              <Check size={11} strokeWidth={1.5} />
                            </button>
                            <button onClick={() => setConfirmDelAddon(null)} className="text-[#0000ff] opacity-30 hover:opacity-100 transition-opacity">
                              <X size={11} strokeWidth={1.5} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDelAddon(addon.id)}
                            className="text-[#0000ff] opacity-20 hover:opacity-60 transition-opacity"
                            title="Delete option"
                          >
                            <Trash2 size={11} strokeWidth={1.5} />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                ))}

                {/* New addon form */}
                {addingAddonFor === item.id ? (
                  <div className="flex items-center gap-3 pt-1">
                    <input
                      value={newAddonDraft.name}
                      onChange={e => setNewAddonDraft(d => ({ ...d, name: e.target.value }))}
                      placeholder="Option name"
                      autoFocus
                      className={INPUT + " flex-1"}
                    />
                    <input
                      value={newAddonDraft.price}
                      onChange={e => setNewAddonDraft(d => ({ ...d, price: e.target.value }))}
                      type="number" min="0" step="0.01" placeholder="0.00"
                      className={INPUT + " w-20"}
                    />
                    <button
                      onClick={() => createAddon(item.id)}
                      disabled={savingAddonId === `new-${item.id}` || !newAddonDraft.name.trim()}
                      className="text-[#0000ff] opacity-50 hover:opacity-100 disabled:opacity-20 transition-opacity"
                    >
                      {savingAddonId === `new-${item.id}`
                        ? <Loader2 size={12} className="animate-spin" />
                        : <Check size={13} strokeWidth={1.5} />}
                    </button>
                    <button
                      onClick={() => { setAddingAddonFor(null); setNewAddonDraft(emptyAddonDraft()); }}
                      className="text-[#0000ff] opacity-30 hover:opacity-100 transition-opacity"
                    >
                      <X size={13} strokeWidth={1.5} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => { setAddingAddonFor(item.id); setNewAddonDraft(emptyAddonDraft()); setEditingAddonId(null); }}
                    className="flex items-center gap-1 text-[#0000ff] opacity-30 hover:opacity-80 text-xs transition-opacity pt-1"
                  >
                    <Plus size={11} strokeWidth={1.5} /> Add option
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Orders tab ─────────────────────────────────────────────────────────────

function OrdersTab() {
  const [orders,    setOrders]    = useState<Order[]>([]);
  const [inventory, setInventory] = useState({ count: 0, available: true });
  const [saving,    setSaving]    = useState(false);
  const [loading,   setLoading]   = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const [oRes, iRes] = await Promise.all([
      fetch("/api/admin/orders"),
      fetch("/api/admin/inventory"),
    ]);
    if (oRes.ok) { const d = await oRes.json(); setOrders(d.orders ?? []); }
    if (iRes.ok) { const d = await iRes.json(); setInventory({ count: d.inventory_count, available: d.is_available }); }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function saveInventory(patch: Partial<typeof inventory>) {
    setSaving(true);
    const next = { ...inventory, ...patch };
    setInventory(next);
    await fetch("/api/admin/inventory", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inventory_count: next.count, is_available: next.available }),
    });
    setSaving(false);
  }

  async function markFulfilled(id: string) {
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "fulfilled" }),
    });
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: "fulfilled" } : o)));
  }

  function exportCSV() {
    const headers = ["Date", "Name", "Email", "Qty", "Add-ons", "Total", "Status", "Stripe Session"];
    const rows = orders.map((o) => [
      new Date(o.created_at).toLocaleString("en-US"),
      o.customer_name ?? "",
      o.customer_email,
      o.quantity,
      o.selected_addons?.map((a) => a.name).join("; ") ?? "",
      `$${(o.total / 100).toFixed(2)}`,
      o.status,
      o.stripe_session_id ?? "",
    ]);
    const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const csv  = [headers, ...rows].map((r) => r.map(escape).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url;
    a.download = `blue-brother-orders-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const paidOrders = orders.filter((o) => o.status === "paid");
  const totalUnits = orders.reduce((s, o) => s + o.quantity, 0);
  const totalRev   = orders.reduce((s, o) => s + o.total, 0);

  if (loading) {
    return <div className="py-12 flex justify-center"><Loader2 size={16} className="text-[#0000ff] opacity-30 animate-spin" /></div>;
  }

  return (
    <div className="space-y-10">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-px border border-[rgba(0,0,255,0.1)] bg-[rgba(0,0,255,0.1)]">
        {[
          { label: "Pending", value: String(paidOrders.length) },
          { label: "Units",   value: String(totalUnits) },
          { label: "Revenue", value: `$${(totalRev / 100).toFixed(2)}` },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white px-5 py-4">
            <p className="text-[#0000ff] opacity-40 text-[10px] uppercase tracking-widest">{label}</p>
            <p className="num text-[#0000ff] text-lg mt-1">{value}</p>
          </div>
        ))}
      </div>

      {/* Inventory quick-control */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-[#0000ff] opacity-40 text-xs tracking-widest uppercase">Inventory</p>
          {saving && <Loader2 size={12} className="text-[#0000ff] opacity-40 animate-spin" />}
        </div>
        <div className="border border-[rgba(0,0,255,0.1)] p-5 space-y-5">
          <div>
            <p className={LABEL}>Units available</p>
            <div className="flex items-center gap-5">
              <button onClick={() => saveInventory({ count: Math.max(0, inventory.count - 1) }) } className="text-[#0000ff] opacity-40 hover:opacity-100 transition-opacity">
                <ChevronDown size={16} strokeWidth={1.5} />
              </button>
              <span className="num text-[#0000ff] text-3xl w-12 text-center">{inventory.count}</span>
              <button onClick={() => saveInventory({ count: inventory.count + 1 })} className="text-[#0000ff] opacity-40 hover:opacity-100 transition-opacity">
                <ChevronUp size={16} strokeWidth={1.5} />
              </button>
              <div className="flex gap-2 ml-4">
                {[10, 25, 50, 100].map((n) => (
                  <button key={n} onClick={() => saveInventory({ count: n })}
                    className="text-[#0000ff] opacity-30 hover:opacity-100 text-xs border border-[rgba(0,0,255,0.15)] hover:border-[#0000ff] px-2.5 py-1 transition-colors">
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <p className={LABEL}>Ordering</p>
            <button
              onClick={() => saveInventory({ available: !inventory.available })}
              className={`text-xs tracking-widest uppercase px-4 py-2 border transition-colors ${
                inventory.available
                  ? "border-[#0000ff] text-[#0000ff] bg-[rgba(0,0,255,0.05)]"
                  : "border-[rgba(0,0,255,0.2)] text-[#0000ff] opacity-40"
              }`}
            >
              {inventory.available ? "Open" : "Closed"}
            </button>
          </div>
        </div>
      </div>

      {/* Orders list */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-[#0000ff] opacity-40 text-xs tracking-widest uppercase">Orders</p>
          <button
            onClick={exportCSV}
            disabled={orders.length === 0}
            className="flex items-center gap-1.5 text-[#0000ff] opacity-30 hover:opacity-100 disabled:opacity-10 text-xs transition-opacity"
          >
            <Download size={13} strokeWidth={1.5} /> Export CSV
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="text-[#0000ff] opacity-30 text-sm">No orders yet.</p>
        ) : (
          <div className="border border-[rgba(0,0,255,0.1)]">
            {orders.map((order, i) => (
              <div key={order.id} className={`px-5 py-4 ${i !== orders.length - 1 ? "border-b border-[rgba(0,0,255,0.06)]" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span className="text-[#0000ff] text-sm">{order.customer_name ?? "—"}</span>
                      <span className="text-[#0000ff] opacity-40 text-xs">{order.customer_email}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-1.5 flex-wrap">
                      <span className="num text-[#0000ff] opacity-60 text-xs">{order.quantity}× burger</span>
                      {order.selected_addons?.length > 0 && (
                        <span className="text-[#0000ff] opacity-60 text-xs">+ {order.selected_addons.map((a) => a.name).join(", ")}</span>
                      )}
                      <span className="num text-[#0000ff] opacity-60 text-xs">${(order.total / 100).toFixed(2)}</span>
                      <span className={`text-[10px] uppercase tracking-widest ${order.status === "fulfilled" ? "text-[#0000ff] opacity-30" : "text-[#0000ff]"}`}>
                        {order.status}
                      </span>
                      <span className="text-[#0000ff] opacity-25 text-[10px]">
                        {new Date(order.created_at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  </div>
                  {order.status === "paid" && (
                    <button
                      onClick={() => markFulfilled(order.id)}
                      className="flex items-center gap-1.5 text-[#0000ff] opacity-40 hover:opacity-100 text-[10px] uppercase tracking-widest border border-[rgba(0,0,255,0.15)] hover:border-[#0000ff] px-2.5 py-1.5 transition-colors whitespace-nowrap flex-shrink-0"
                    >
                      <CheckCheck size={11} /> Fulfill
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Dashboard shell ────────────────────────────────────────────────────────

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<"orders" | "products">("orders");

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    onLogout();
  }

  return (
    <div className="max-w-3xl mx-auto px-8 pt-24 pb-16 space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[#0000ff] opacity-40 text-xs tracking-widest uppercase">Admin</p>
          <h1 className="text-[#0000ff] text-xl font-extrabold mt-1">Dashboard</h1>
        </div>
        <button
          onClick={handleLogout}
          className="text-[#0000ff] opacity-30 hover:opacity-100 transition-opacity flex items-center gap-1.5 text-xs"
        >
          <LogOut size={13} strokeWidth={1.5} /> Log out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-[rgba(0,0,255,0.1)]">
        {(["orders", "products"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-3 text-xs uppercase tracking-widest transition-colors ${
              tab === t
                ? "text-[#0000ff] border-b border-[#0000ff] -mb-px"
                : "text-[#0000ff] opacity-30 hover:opacity-60"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "orders"   && <OrdersTab />}
      {tab === "products" && <ProductsTab />}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/admin/orders")
      .then((r) => setAuthed(r.ok))
      .catch(() => setAuthed(false));
  }, []);

  if (authed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={16} className="text-[#0000ff] opacity-30 animate-spin" />
      </div>
    );
  }

  if (!authed) return <LoginGate onSuccess={() => setAuthed(true)} />;
  return <Dashboard onLogout={() => setAuthed(false)} />;
}
