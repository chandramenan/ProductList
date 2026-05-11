import React from 'react';
function FilterSort({
  categories,
  selectedCategory,
  sortOrder,
  onCategoryChange,
  onSortChange,
  onReset,
}) {
  return (
    <div className="filter-sort">
      {/* Category filter */}
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Sort options */}
      <select
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort products"
      >
        <option value="default">Sort: Default</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
        <option value="name-asc">Name: A → Z</option>
        <option value="name-desc">Name: Z → A</option>
      </select>

      {/* Reset filters & sort */}
      <button className="reset-btn" onClick={onReset} aria-label="Reset filters">
        ✕ Reset
      </button>
    </div>
  );
}

export default FilterSort;
