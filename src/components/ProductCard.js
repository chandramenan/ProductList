import React, { useState } from 'react';
function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    // Reset button label after 1.5 seconds
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card">
      {/* Product Image */}
      <div className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
        {/* Category Badge overlaid on image */}
        <span className="category-badge">{product.category}</span>
      </div>

      {/* Card Body */}
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        {/* Price + CTA row */}
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className={`add-to-cart-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? '✓ Added' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
