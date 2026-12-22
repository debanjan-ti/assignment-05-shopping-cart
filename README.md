# Assignment 5 — Online Shopping Cart

A supermarket and home appliances storefront (*FreshMart*) built with React **`useReducer` + Context API**, percentage coupon discounts, and **India GST 2.0 slab billing**.

## Live Demo
- **Deployment:** https://debanjan-ti.github.io/assignment-05-shopping-cart/
- **Repository:** https://github.com/debanjan-ti/assignment-05-shopping-cart

## Features
- 16 supermarket & home appliance products across 5 categories with search and category pills
- Global cart state via `useReducer` + `Context API` (`ADD_ITEM`, `REMOVE_ITEM`, `UPDATE_QTY`, `APPLY_COUPON`, `REMOVE_COUPON`, `CLEAR_CART`)
- Quantity steppers directly on product cards and inside the cart drawer
- Percentage coupon system (with automatic removal if cart falls below minimum spend):
  - `FRESH10` — 10% off (no minimum)
  - `STUDENT5` — 5% off (no minimum)
  - `SUPER15` — 15% off on orders ≥ ₹1,500
  - `HOME20` — 20% off on orders ≥ ₹10,000
- **INR (`₹`) GST 2.0 Calculation**: per-item slabs (**0%** fresh essentials, **5%** packaged foods/care, **18%** appliances, **40%** aerated beverages) with live slab breakdown and **CGST / SGST (50/50) split**

## Tech Stack
- React 18 (`useReducer`, `Context API`, `useMemo`)
- Vite 6
- External CSS3

## Run Locally
```bash
npm install
npm run dev
```
