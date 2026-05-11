import React from 'react';
function Navbar({ cartCount, onCartOpen }) {
  return (
    <nav className="navbar">
      {/* Brand / Logo */}
      <div className="navbar-brand">
        <div className="navbar-logo-mark">S</div>
        <span className="navbar-title">
          Shop<span>Vault</span>
        </span>
      </div>

      {/* Right section: Cart button */}
      <div className="navbar-right">
        <button className="cart-btn" onClick={onCartOpen} aria-label="Open cart">
          🛒 Cart
          {/* Show count badge only when cart has items */}
          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
