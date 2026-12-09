# Kaabe Stationery — Your Brand. On Everything.

A working prototype of the Kaabe branding, printing and corporate merchandise platform:
storefront, Brand Kit manager, one-click **Apply My Brand**, layered design studio,
cart and quotations, order tracking, and a role-based staff dashboard — in English and Somali.

## Live routes

| Path | Opens |
|---|---|
| `/` | Website home |
| `/shop` | Catalogue |
| `/brand` | Brand Kit manager |
| `/studio` | Kaabe Studio editor |
| `/track` | Order tracking |
| `/admin` or `/dashboard` | Staff dashboard (sign-in required) |

## Demo accounts (password `kaabe123`)

| Role | Email |
|---|---|
| Administrator | admin@kaabe.demo |
| Designer | design@kaabe.demo |
| Production | production@kaabe.demo |
| Sales | sales@kaabe.demo |
| Customer | amina@hodan-logistics.demo |
| Customer | bilan@bilan-coffee.demo |

## Project layout

```
index.html      Built single-page app (deployed as-is, no build step)
src/            Source parts: head, layout, styles, core data, renderer, store, pages, studio, admin
build.py        Concatenates src/ into index.html  →  python3 build.py
vercel.json     Clean routes (/admin, /studio …) and security headers
```

Edit files in `src/`, run `python3 build.py`, commit and push — Vercel redeploys automatically.

## What is real vs. demonstration

- **Implemented:** Brand Kits, 11 immutable master templates with semantic brand placeholders,
  single and batch branding, studio (layers, text, colours, fonts, drag/resize/rotate, undo/redo,
  zoom, guides, auto-save, versions), preflight, PNG 300 DPI / SVG / RGB proof PDF exports,
  cart with MOQ, tier pricing and discount codes, design approval, quotation → order pipeline,
  invoices, staff dashboard with 15 modules and 4 staff roles, EN/SO.
- **Demonstration:** authentication and data are stored in each visitor's browser (localStorage);
  payments run in a labelled development mode.
- **Planned:** Supabase (Postgres, Auth, Storage, row-level security) for shared data across devices,
  ZAAD / eDahab merchant integration, CMYK / PDF-X pre-press pipeline, Expo mobile apps.
