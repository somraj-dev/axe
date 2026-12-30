# AXE COMPANY — Premium Fashion E-Commerce Platform

Modern, responsive fashion and lifestyle e-commerce storefront built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

> **Brand Notice:** AXE COMPANY is an original storefront brand. All components, branding, logo, and data structures are built cleanly for independent deployment.

---

## Tech Stack

- **Language:** TypeScript (strict mode)
- **Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM
- **State Management:** Zustand (with `localStorage` persistence)
- **Icons:** Lucide React
- **Forms & Validation:** React Hook Form + Zod
- **Notifications:** React Hot Toast

---

## Getting Started

```bash
cd AXE-COMPANY
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Type-check and build the production bundle (`dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run oxlint across the project |
| `npm run typecheck` | Run TypeScript type checking without emitting files |
| `npm run format` | Format source files with Prettier |

---

## Project Structure

```text
AXE-COMPANY/
├── .env.example
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── components/
    │   ├── Breadcrumb/
    │   ├── CategoryMenu/
    │   ├── FilterSidebar/
    │   ├── Footer/
    │   ├── Logo/
    │   ├── Navbar/
    │   ├── PriceSlider/
    │   ├── ProductCard/
    │   ├── ProductGrid/
    │   └── SearchBar/
    ├── data/
    │   ├── categories.ts
    │   └── products.ts
    ├── hooks/
    │   └── useDebounce.ts
    ├── layouts/
    │   └── MainLayout.tsx
    ├── pages/
    │   ├── Category/
    │   ├── Home/
    │   ├── Login/
    │   ├── ProductDetails/
    │   ├── Profile/
    │   ├── ShoppingBag/
    │   └── Wishlist/
    ├── routes/
    │   └── AppRoutes.tsx
    ├── store/
    │   ├── authStore.ts
    │   ├── cartStore.ts
    │   └── wishlistStore.ts
    ├── types/
    │   ├── product.ts
    │   └── user.ts
    └── utils/
        ├── filterProducts.ts
        └── format.ts
```

---

## Implemented Features

- **Sticky Navigation Bar:** Original AXE COMPANY logo, 7 category links with hover mega-menus, live search bar with instant product suggestions, Profile, Wishlist (with item badge), Shopping Bag (with item badge), and mobile hamburger drawer.
- **Homepage:** Hero banner, promotional strips, Shop By Category grid, Men → Clothing → T-Shirts showcase, and Top Rated picks.
- **Product Catalogue & Filtering:** 5-column responsive grid (desktop) scaling down cleanly to tablet/mobile, breadcrumb trail, sorting dropdown, active filter chips, and collapsible left Filter Sidebar (Gender, Brand with search, dual-handle Price slider, Color swatches, Discount, Size, Customer Rating, Availability, Product Type, Fabric, Occasion, Sleeve Length) + mobile slide-out drawer.
- **Product Details Page:** Multi-image gallery with hover zoom, rating summary, size & quantity selection, Add to Bag / Wishlist actions, Delivery PIN code checker, specifications table, and similar products.
- **Shopping Bag:** Quantity & size updates, remove/move to wishlist, demo coupon codes (`AXE10`, `FIRST200`), real-time MRP/discount/delivery/total calculation, and simulated order placement.
- **Wishlist:** Saved items grid persisted in `localStorage` with one-click Move to Bag.
- **Profile & Demo Auth:** Simulated Sign In / Register (React Hook Form + Zod; no passwords stored), order history, saved addresses CRUD, and account settings.

---

## Limitations & Next Steps (Backend Integration)

This initial release runs purely on the frontend with mock data (`src/data/products.ts`) and browser `localStorage` persistence.

To connect a real backend later:

1. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to your API endpoint.
2. Replace `PRODUCTS` imports with API calls (`GET /products`, `GET /products/:id`).
3. Replace `authStore.ts` demo methods with real server-side authentication (HTTP-only cookies / JWT).
4. Replace the demo checkout handler in `ShoppingBagPage.tsx` with a real payment gateway (e.g., Razorpay/Stripe) using server-verified order totals.
