# ShopVault – React Product Listing App

> Assignment 10 | Full Stack Development V8

A dynamic product listing application built with React JS demonstrating core React concepts including components, state management, props, event handling, and responsive design.

---

## 🚀 Features

| Feature | Details |
|---|---|
| Product Grid | 10 products in responsive 1–3 column grid |
| Search | Real-time, case-insensitive name search |
| Filter | Filter by category (Electronics, Fashion, Home, Sports) |
| Sort | Price ↑↓ / Name A–Z / Z–A |
| Add to Cart | Add items, quantities tracked, cart count in navbar |
| Cart Drawer | View items, total price, remove items |
| Responsive | Mobile-first layout |

---

## 🧱 Component Structure

```
src/
├── components/
│   ├── Navbar.js       — App logo + cart icon with count
│   ├── SearchBar.js    — Controlled search input
│   ├── FilterSort.js   — Category filter + sort dropdowns + reset
│   ├── ProductList.js  — Grid of ProductCards (or empty state)
│   ├── ProductCard.js  — Single product display with Add to Cart
│   └── Cart.js         — Slide-in drawer with items & total
├── data/
│   └── products.js     — 10 product objects across 4 categories
├── styles/
│   └── App.css         — All styles with CSS variables
├── App.js              — Root: state + derived filtering logic
└── index.js            — React DOM entry point
```

---

## ⚙️ React Concepts Used

- **`useState`** – cart, searchTerm, selectedCategory, sortOrder, cartOpen
- **`useEffect`** – logs product count on mount
- **Props** – all data and callbacks passed via props
- **`.filter()`** – category + search filtering
- **`.sort()`** – multiple sort modes
- **`.map()`** – rendering product & cart lists
- **`.reduce()`** – cart total and item count
- **Conditional rendering** – empty states, cart drawer, added feedback

---

## 🛠 Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Deployment

Deploy to **Vercel** (recommended):

```bash
npm install -g vercel
vercel
```

Or **Netlify**: drag the `build/` folder to [app.netlify.com](https://app.netlify.com).

---

## 📸 Screenshots

_(Add your screenshots here before submission)_

- Desktop view
- Mobile view
- Search in action
- Filter by category
- Cart with items

---

**Submission Date:** ___________  
**GitHub Repo:** ___________  
**Live Link:** ___________
