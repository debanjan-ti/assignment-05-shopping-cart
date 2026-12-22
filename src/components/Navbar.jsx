import { useCart } from '../context/CartContext.jsx';
import { formatINR } from '../utils/currency.js';

function Navbar({ searchQuery, onSearchChange, onOpenCart }) {
  const { totals } = useCart();

  return (
    <header className="store-header">
      <div className="promo-strip">
        <div className="container promo-inner">
          <span>
            GST 2.0 Compliant Billing: <strong>0%</strong> Fresh &middot;{' '}
            <strong>5%</strong> Packaged &middot; <strong>18%</strong>{' '}
            Appliances &middot; <strong>40%</strong> Aerated Drinks
          </span>
          <span>Use code <strong>FRESH10</strong> or <strong>HOME20</strong></span>
        </div>
      </div>

      <div className="container nav-inner">
        <div className="store-brand">
          <span className="brand-dot" aria-hidden="true">FM</span>
          <div>
            <span className="brand-title">FreshMart</span>
            <span className="brand-tagline">Supermarket &amp; Appliances</span>
          </div>
        </div>

        <div className="nav-search">
          <label htmlFor="store-search" className="sr-only">
            Search products
          </label>
          <input
            id="store-search"
            type="search"
            placeholder="Search groceries, dairy, snacks, or appliances..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>

        <button
          type="button"
          className="cart-trigger"
          onClick={onOpenCart}
          aria-label={`Open shopping cart with ${totals.itemCount} ${
            totals.itemCount === 1 ? 'item' : 'items'
          }`}
        >
          <span className="cart-trigger-count">{totals.itemCount}</span>
          <span className="cart-trigger-text">
            Cart &middot; {formatINR(totals.grandTotal)}
          </span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
