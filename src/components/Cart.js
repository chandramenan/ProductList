import React from 'react';
function Cart({ cart, onClose, onRemove }) {
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>

        <div className="cart-header">
          <h2>🛒 Your Cart</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {/* Items list */}
        <div className="cart-items">
          {cart.length === 0 ? (
            /* Empty cart state */
            <div className="cart-empty">
              <span className="cart-empty-icon">🛍️</span>
              <p>Your cart is empty.</p>
              <p style={{ fontSize: '0.8rem', color: '#555' }}>
                Add some products to get started!
              </p>
            </div>
          ) : (
            /* Render each cart item */
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                  {/* Show quantity if more than 1 */}
                  {item.qty > 1 && (
                    <div className="cart-item-qty">
                      {item.qty} × ${item.price.toFixed(2)}
                    </div>
                  )}
                </div>
                {/* Remove button */}
                <button
                  className="remove-btn"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  🗑
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer: total + checkout button */}
        <div className="cart-footer">
          <div className="cart-total-row">
            <span>Total ({cart.reduce((n, i) => n + i.qty, 0)} items)</span>
            <span className="cart-total-amount">${totalPrice.toFixed(2)}</span>
          </div>
          <button
            className="checkout-btn"
            disabled={cart.length === 0}
            onClick={() => alert('Checkout coming soon! 🎉')}
          >
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
