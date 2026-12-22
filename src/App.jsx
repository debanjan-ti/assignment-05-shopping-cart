import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ProductList from './components/ProductList.jsx';
import CartPanel from './components/CartPanel.jsx';
import { CATEGORIES, PRODUCTS } from './data/products.js';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 981px)');
    const onResize = (event) => {
      if (event.matches) setIsMobileCartOpen(false);
    };
    mq.addEventListener('change', onResize);
    return () => mq.removeEventListener('change', onResize);
  }, []);

  const handleOpenCart = useCallback(() => {
    if (window.matchMedia('(max-width: 980px)').matches) {
      setIsMobileCartOpen(true);
    } else {
      document.getElementById('shopping-cart-panel')?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, []);

  const handleCloseCart = useCallback(() => {
    setIsMobileCartOpen(false);
  }, []);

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
        onOpenCart={handleOpenCart}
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
          onCloseMobile={handleCloseCart}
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
