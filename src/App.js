import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FilterSort from './components/FilterSort';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import allProducts from './data/products';
import './styles/App.css';

function App() {
  // ── State ──────────────────────────────────────────────────
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');
  const [cartOpen, setCartOpen] = useState(false);

  // ── Derive unique categories from product data ─────────────
  // useEffect here just logs on mount — categories are derived inline below
  useEffect(() => {
    console.log(`ShopVault loaded with ${allProducts.length} products.`);
  }, []);

  const categories = [...new Set(allProducts.map((p) => p.category))];

  // ── Filtered & sorted product list (derived state) ──────────
  const visibleProducts = allProducts
    // 1. Filter by category
    .filter((p) =>
      selectedCategory === 'all' ? true : p.category === selectedCategory
    )
    // 2. Filter by search term (case-insensitive)
    .filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    // 3. Sort
    .sort((a, b) => {
      switch (sortOrder) {
        case 'price-asc':  return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'name-asc':   return a.name.localeCompare(b.name);
        case 'name-desc':  return b.name.localeCompare(a.name);
        default:           return 0; // original order
      }
    });

  // ── Cart handlers ───────────────────────────────────────────

  /**
   * Add a product to cart.
   * If already in cart, increment its qty; otherwise push new entry.
   */
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  /**
   * Remove an item from cart entirely (regardless of qty).
   */
  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Total number of individual units in cart
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  // ── Reset handler ───────────────────────────────────────────
  const handleReset = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSortOrder('default');
  };

  // ── Render ──────────────────────────────────────────────────
  return (
    <>
      {/* Sticky Navigation Bar */}
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      <main className="app-layout">
        {/* Hero / Page heading */}
        <section className="hero-section">
          <h2>Discover <em>Premium</em> Products</h2>
          <p className="hero-sub">
            {allProducts.length} curated items across {categories.length} categories
          </p>
        </section>

        {/* Controls Row: Search + Filter/Sort */}
        <div className="controls-row">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          <FilterSort
            categories={categories}
            selectedCategory={selectedCategory}
            sortOrder={sortOrder}
            onCategoryChange={setSelectedCategory}
            onSortChange={setSortOrder}
            onReset={handleReset}
          />
        </div>

        {/* Results count */}
        <div className="results-bar">
          <span>
            Showing <strong>{visibleProducts.length}</strong> of{' '}
            <strong>{allProducts.length}</strong> products
          </span>
        </div>

        {/* Product Grid */}
        <ProductList
          products={visibleProducts}
          onAddToCart={handleAddToCart}
        />
      </main>

      {/* Cart Drawer (conditionally rendered) */}
      {cartOpen && (
        <Cart
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={handleRemoveFromCart}
        />
      )}
    </>
  );
}

export default App;
