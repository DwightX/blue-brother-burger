# Blue Brother Burger.

A full-stack e-commerce web app built for a real pop-up burger operation in Clearwater, Florida. Handles live inventory, multi-variation ordering, and payment processing end-to-end.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Supabase (PostgreSQL) |
| Realtime | Supabase Realtime (WebSocket subscriptions) |
| Payments | Stripe Checkout + Webhooks |
| Hosting | Vercel |
| Font | Inter (variable, rsms.me/inter) |

---

## Features

**Customer-facing**
- Single-product storefront with live inventory counter that updates across all open tabs via Supabase Realtime
- Multi-variation cart — customers can order the same item with different configurations as separate line items (e.g. 2 with avocado, 2 without)
- Per-configuration quantity controls with a maximum of 4 per variation
- Stripe-hosted checkout with automatic email receipts

**Admin**
- Password-protected dashboard at `/admin`
- Toggle availability and adjust inventory count in real time
- Order history with status management (paid → fulfilled → cancelled)
- Product management (name, price, description, availability)

**UI/UX**
- Minimal blue-on-white design with Inter OpenType features (`ss02` disambiguation, `ss05` circular numerals, `tnum` tabular figures)
- Live clock with visitor country flag via IP geolocation
- Animated burger mascot using `requestAnimationFrame`
- Logo colorized client-side via canvas pixel manipulation (avoids CSS filter artifacts)

---

## Architecture

```
Customer browser
  └── BurgerDrop (client) ←──── Supabase Realtime (WebSocket)
  └── CartProvider (React context)
  └── CartDrawer → POST /api/checkout
                        └── Supabase: inventory check
                        └── Stripe: create Checkout Session
                        └── redirect → Stripe hosted checkout
                              └── Stripe webhook → POST /api/webhook
                                    └── Supabase: decrement inventory
                                    └── Supabase: insert order record
```

Two Supabase clients are used deliberately: an `anon` client in the browser (read-only public data) and a `service_role` client exclusively in server-side API routes (writes, admin reads). The service role key never reaches the browser.

---

## Security

Addressed against OWASP Top 10 where applicable to this project's attack surface:

**Price integrity (A04)**  
The checkout API accepts only addon IDs from the client. Prices are fetched from the database server-side before creating the Stripe session. A malicious payload with modified prices is ignored entirely.

**Mass assignment prevention (A03)**  
All admin PATCH endpoints explicitly whitelist the fields they will write. Sending extra fields in the request body has no effect.

**Input validation (A03)**  
Order quantities are validated as positive integers within allowed bounds. Order status updates are validated against an explicit allowlist (`paid`, `fulfilled`, `cancelled`). Addon IDs are verified to exist and be available in the database before checkout proceeds.

**Brute force protection (A07)**  
The admin login endpoint applies an in-memory rate limiter: maximum 10 attempts per IP per 60-second window, returning `429 Too Many Requests` once exceeded.

**Secure session cookie (A02)**  
The admin session cookie is `httpOnly`, `SameSite=strict`, and `secure` in production (HTTPS only). Sessions expire after 24 hours.

**Webhook integrity (A08)**  
Stripe webhook events are verified using `stripe.webhooks.constructEvent` with a signing secret before any business logic runs. Requests without a valid signature are rejected with `400`.

**Not applicable**  
SQL injection is mitigated by Supabase's parameterized query client. XSS is mitigated by React's default output escaping. CSRF is mitigated by `SameSite=strict` on the session cookie combined with no state-changing GET endpoints. There is no user-supplied URL handling, so SSRF is not a concern.

---

## Project Structure

```
app/
├── page.tsx                     # Storefront
├── contact/page.tsx             # Contact page
├── order-success/page.tsx       # Post-payment confirmation
├── admin/page.tsx               # Admin dashboard
└── api/
    ├── checkout/route.ts        # Stripe Checkout Session creation
    ├── webhook/route.ts         # Stripe webhook handler
    └── admin/
        ├── _auth.ts             # Shared auth guard
        ├── login/route.ts       # Session cookie issue / revoke
        ├── inventory/route.ts   # Inventory count + availability
        ├── orders/route.ts      # Order list + status updates
        └── products/[id]/       # Product CRUD

components/
├── CartProvider.tsx             # Cart state (React context)
├── CartDrawer.tsx               # Slide-in order panel
├── BurgerDrop.tsx               # Product card + real-time inventory
├── Navbar.tsx                   # Nav with live cart badge
├── BlueLogo.tsx                 # Logo with canvas colorization
├── ClockFlag.tsx                # Live clock + geolocation flag
└── BouncingBurger.tsx           # Animated mascot

lib/
├── supabase.ts                  # Anon + service-role clients, shared types
└── stripe.ts                    # Stripe instance
```

---

## Local Development

See `APP_MANUAL.md` for environment setup, Supabase schema, Stripe webhook configuration, and test credentials.

```bash
npm install
cp .env.local.example .env.local   # fill in keys
npm run dev
```

---

## Author

Dwight Carter — [bluebrotherburger@gmail.com](mailto:bluebrotherburger@gmail.com)
