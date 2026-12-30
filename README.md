# ÉLAN — The Art of Everyday Style

A contemporary, inclusive luxury fashion e-commerce experience built with **HTML5, CSS3, Vanilla JavaScript, LocalStorage, Google Fonts, and Lucide Icons** — designed as a flagship web design and frontend engineering portfolio project.

> **"STYLE HAS NO AGE. STYLE HAS NO LIMITS."**  
> Serving Women, Men, Kids, Babies & Adults aged **0 to 50+** — from everyday essentials under ₹299 to tailored studio pieces.

---

## Key Features

### Editorial Luxury Storefront
- Warm neutral minimalist design system (`#F6F2EC`, `#E9E1D7`, `#92765D`, `#191919`) pairing `Cormorant Garamond` / `Playfair Display` headings with `Inter`.
- Full-screen asymmetric hero campaign, transparent-to-solid scroll navigation, editorial marquee, staggered category grid, dark cinematic manifesto section, horizontal bestsellers rail, and interactive magazine lookbook.
- Restrained motion & micro-interactions respecting `prefers-reduced-motion`, floating back-to-top button, toast notifications, and subtle desktop custom cursor.

### Universal Catalog & Multi-Angle Product Presentation
- **108 curated products** across Women, Men, Kids, Babies, Unisex, Footwear, Bags, Watches, Jewellery, Sunglasses, Belts, and Beauty & Lifestyle.
- **5 labeled views per product** (`Front Look`, `Fit Close-Up`, `Fabric & Detail`, `Silhouette View`, `Styled Look`) with **hover auto-slide carousels** and pagination dots on product cards.
- **Interactive Hover-Zoom Lens & Fullscreen Gallery Lightbox** on product detail pages with keyboard (`←` / `→` / `Esc`) navigation and zoom toggle.
- **Model reference stats** & multi-angle **Quick View** modal.

### Myntra-Class Shopping Experience
- **Universal Natural-Language Search** (`js/search-engine.js`) — parses queries like `"Black shirt under ₹500"`, `"Men's formal shoes"`, `"Baby clothes under ₹800"`, `"Cotton sarees under ₹2,000"`, and `"Comfortable trousers for adults over 50"` with typo tolerance, autocomplete, recent searches, and smart filter chips.
- **Multi-Facet Filtering & Budget Tiers** — Filter simultaneously by department, age group (`0–12m` to `50+`), category, min/max price, budget tiers (`Under ₹299` to `Premium ₹2,000+`), size, colour, material, brand, occasion, availability, and discount.
- **Ratings, Fit Feedback Meter & Reviews** — Rating pills, breakdown bars, **True to Size / Runs Small / Runs Large** meter, and a working **Write a Review** form persisted in `localStorage`. *(Sample reviews are demo data.)*
- **Delivery Pincode Estimator** — Live 6-digit Indian PIN code validation showing dynamic ETA dates, zone label, COD availability, and 14-day return info.
- **Offers & Working Coupon Engine** — Copy and apply coupons directly in the Shopping Bag drawer, Cart, and Checkout:
  - `FIRST200` — Flat ₹200 off above ₹999
  - `ELAN10` — Extra 10% off (up to ₹600) above ₹1,499
  - `BUNDLE15` — 15% off (up to ₹1,200) above ₹2,999
- **View Similar Slide-Over Drawer** — Accessible from every product card and product detail page.
- **Find Your Perfect Fit** (`fit-finder.html`) — 6-step privacy-first measurement assistant comparing real body measurements (inches or cm) against actual garment size charts for Women, Men, Kids, and Footwear.
- **ÉLAN Style Discovery** (`style-discovery.html`) — Rule-based personalized wardrobe & outfit recommender tailored to department, age group, budget, style, colour palette, and occasion.
- **Complete The Look & Shop The Look** — Interactive cross-category bundle builder with budget-friendly alternative swaps and combined total calculation.
- **Smart Shopping Bag, Wishlist & Demo Checkout** — Persistent `localStorage` cart and wishlist drawers, complimentary shipping progress bar (`₹1,999` threshold), recently viewed tracking, and a validated demonstration checkout *(no real payments are processed or stored)*.

---

## Pages

| Page | Purpose |
| :--- | :--- |
| `index.html` | Editorial homepage with universal segments, age/budget discovery, lookbook & manifesto |
| `shop.html` | Full 108-piece catalog with multi-facet filters, budget tiers & mobile filter drawer |
| `product.html` | Multi-angle PDP, hover zoom, lightbox, pincode checker, offers, specs & reviews |
| `fit-finder.html` | 6-step **Find Your Perfect Fit** measurement wizard |
| `style-discovery.html` | **ÉLAN Style Discovery** personalized recommendation engine |
| `cart.html` | Full-page shopping bag with coupon support, shipping tracker & recommendations |
| `checkout.html` | Validated demonstration checkout & order confirmation screen |
| `about.html` | Brand story, manifesto & craftsmanship |
| `contact.html` | Styling concierge form, shipping/returns, privacy policy & terms |

---

## Technologies Used

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties design system, CSS Grid/Flexbox, responsive breakpoints (`360px` to `1440px+`), animations
- **Vanilla JavaScript (ES6+)** — Zero frameworks; modular architecture across 11 JS files
- **LocalStorage** — Persistent cart, wishlist, recently viewed, coupons, reviews, search history, style preferences & private fit entries
- **Google Fonts** — `Cormorant Garamond`, `Playfair Display`, `Inter`
- **Lucide Icons** — Minimal crisp vector icons

---

## Project Structure

```text
elan-fashion-store/
├── index.html
├── shop.html
├── product.html
├── fit-finder.html
├── style-discovery.html
├── cart.html
├── checkout.html
├── about.html
├── contact.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── products.js
│   ├── search-engine.js
│   ├── recommendations.js
│   ├── myntra-features.js
│   ├── fit-assistant.js
│   ├── cart.js
│   ├── wishlist.js
│   ├── main.js
│   ├── shop.js
│   ├── product.js
│   └── checkout.js
├── assets/
│   ├── banners/
│   ├── images/
│   │   ├── catalog/
│   │   └── angles/
│   └── icons/
├── .gitignore
└── README.md
```

---

## Getting Started Locally

Clone the repository and serve the folder with any static HTTP server:

```bash
git clone https://github.com/Yogasri29/elan-fashion-store.git
cd elan-fashion-store
python -m http.server 8090
```

Then open `http://localhost:8090` in your browser.

---

## Notes & Disclaimer

- This is a **portfolio & demonstration e-commerce project**. No real payment processing takes place, and no personal or card credentials are collected or transmitted.
- All user state (bag, wishlist, fit measurements, submitted reviews, and coupon selection) is stored strictly inside your browser's `localStorage`.

---

## License

Created by **Yogasri29** for portfolio and educational showcase purposes.
