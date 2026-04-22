# Nimbus

A small, modern e-commerce storefront built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Stripe Payment Element**. Nimbus is a considered apparel & accessories catalog — the kind of thing a real studio might ship — and the codebase is designed to be readable enough to serve as a reference implementation for a modern checkout flow.

> Live preview: runs locally on `http://localhost:3000`

---

## Highlights

- **Full Stripe checkout flow** with Payment Element + Address Element, server-side Payment Intent creation, and a branded confirmation page.
- **Persistent cart** backed by `localStorage`, hydration-safe, with quantity controls, shipping threshold, and tax estimation.
- **Typed catalog** (`lib/products.ts`) with categories, slugs, ratings, and badges.
- **Dynamic product pages** at `/products/[slug]` with static params generation, per-product Open Graph metadata, and related products.
- **Shop browser** with search, category filter (URL-synced), and sort.
- **Toast notifications** via a purpose-built React context — no runtime dependency.
- **Brand design system**: CSS variables, Fraunces × Inter via `next/font`, sticky-blur navbar, tasteful micro-animations.
- **Routing fallbacks**: custom `not-found`, `error`, and `loading` UI.
- **Accessibility**: semantic landmarks, ARIA live regions, focus-visible outlines, `visually-hidden` utility.
- **No runtime backend dependency** beyond Stripe — easy to clone, easy to deploy.

---

## Getting started

```bash
git clone <repo-url> nimbus
cd nimbus
npm install
cp .env.example .env.local   # add your Stripe test keys
npm run dev
```

Open http://localhost:3000.

### Stripe test mode

The checkout flow works end-to-end with Stripe test keys. Use card `4242 4242 4242 4242`, any future expiry, any CVC, any ZIP.

---

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | yes | Used by `loadStripe` in the browser. |
| `STRIPE_SECRET_KEY` | yes | Server-only, used by the Payment Intent route. |

See `.env.example`.

---

## Project layout

```
app/
  api/create-payment-intent/     # Server-side PaymentIntent creation with validation
  cart/                          # Cart page with order summary
  checkout/                      # Checkout page + embedded Stripe Elements
  products/[slug]/               # Dynamic product detail pages + static params
  shop/                          # Catalog browser (search, filter, sort)
  success/                       # Post-checkout confirmation, clears cart
  error.tsx, not-found.tsx, loading.tsx
  layout.tsx                     # Fonts, metadata, providers
  globals.css                    # Design tokens

components/
  Navbar, Footer, Logo
  ProductCard, ProductList
  ShoppingCartTile               # Reused by cart + checkout summary
  CheckoutForm                   # Stripe Elements form
  Newsletter                     # Email capture (client-side validation)
  ToastViewport                  # Portal for toast notifications

lib/
  CartContext.tsx                # Cart state + localStorage persistence
  ToastContext.tsx               # Toast state + auto-dismiss
  products.ts                    # Catalog, helpers
  stripe.ts                      # Server-only Stripe client
  format.ts                      # Intl.NumberFormat price helper

public/images/                   # Product imagery (PNG + hand-drafted SVGs)
```

---

## Design decisions

**Payment Intent is created once.** Originally the app fetched `/api/create-payment-intent` from both the checkout page and the Stripe form, producing duplicate intents. The current flow locks the amount at checkout mount, creates a single intent, and passes the `clientSecret` into `<Elements>`. If the cart changes after, the UI prompts the user to return to the cart.

**Cart math is centralized.** `CART_CONSTANTS` in `CartContext.tsx` owns the free-shipping threshold, flat shipping, and tax rate. The cart page, checkout page, and order summary all read from the same source so totals never drift.

**No duplicate state for Stripe.** `CheckoutForm` is a pure consumer of `stripe`/`elements` — it doesn't fetch the client secret itself. That eliminated a whole class of race conditions.

**Hydration-safe cart.** The cart reads `localStorage` in an effect, not during render. A guard flag (`isHydrated`) prevents the navbar/cart badge from flashing the wrong count.

**Static product pages.** `generateStaticParams` pre-renders every product route at build time. Metadata (OG + title) is generated per product.

---

## Scripts

```bash
npm run dev      # Next.js dev server (Turbopack)
npm run build    # Production build
npm run start    # Serve the production build
npm run lint     # ESLint with next/core-web-vitals rules
```

---

## Tech stack

- [Next.js](https://nextjs.org) 15 (App Router + Turbopack)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org) (strict)
- [Stripe](https://stripe.com) — `@stripe/stripe-js` + `@stripe/react-stripe-js` + `stripe` server SDK
- CSS Modules + CSS variables
- `next/font` with Inter + Fraunces

---

## Roadmap

Things worth adding if you want to take it further:

- Persist orders to a database and render an order history view
- Wire the newsletter form to a provider (Resend, Loops, etc.)
- Stripe webhook handler to mark orders paid + send a receipt email
- Product reviews UGC with moderation
- Wishlist / favorites backed by `localStorage` or an account
- A light/dark theme toggle built on the existing token system

---

## License

MIT — adapt freely.
