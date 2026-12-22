import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ProductList from './components/ProductList.jsx';
import CartPanel from './components/CartPanel.jsx';
import { CATEGORIES, PRODUCTS } from './data/products.js';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedSearch) return true;
    return (
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.category.toLowerCase().includes(normalizedSearch) ||
      product.description.toLowerCase().includes(normalizedSearch)
    );
  });

  const handleResetSearch = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="store-shell">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsMobileCartOpen(true)}
      />

      <main className="container store-layout">
        <ProductList
          products={filteredProducts}
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onResetSearch={handleResetSearch}
        />

        <CartPanel
          isMobileOpen={isMobileCartOpen}
          onCloseMobile={() => setIsMobileCartOpen(false)}
        />
      </main>

      <footer className="store-footer">
        <div className="container">
          <p>
            FreshMart Online Shopping Cart &middot; State managed with React{' '}
            <code>useReducer</code> &amp; <code>Context API</code> &middot; GST
            rates follow India&rsquo;s 0% / 5% / 18% / 40% slab structure.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
