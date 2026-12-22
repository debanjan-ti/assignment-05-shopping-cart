import ProductCard from './ProductCard.jsx';

function ProductList({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  onResetSearch,
}) {
  return (
    <section className="catalog-section" aria-label="Product catalog">
      <div className="catalog-header">
        <div>
          <h1>Shop All Essentials</h1>
          <p className="catalog-sub">
            Daily groceries, personal care, beverages, and home appliances —
            showing <strong>{products.length}</strong> items
          </p>
        </div>
      </div>

      <div className="category-bar" role="tablist" aria-label="Product categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={
              selectedCategory === category
                ? 'cat-pill active'
                : 'cat-pill'
            }
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="empty-catalog">
          <h2>No products found</h2>
          <p>Try a different keyword or browse all categories.</p>
          <button type="button" className="btn-secondary" onClick={onResetSearch}>
            Show All Items
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
