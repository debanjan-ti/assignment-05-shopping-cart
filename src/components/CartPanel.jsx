import { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { COUPONS } from '../data/products.js';
import { formatINR } from '../utils/currency.js';

function CartPanel({ isMobileOpen, onCloseMobile }) {
  const {
    items,
    appliedCoupon,
    couponMessage,
    totals,
    updateQty,
    removeItem,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [showOffers, setShowOffers] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isMobileOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    const prevActive = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (prevActive && typeof prevActive.focus === 'function') {
        prevActive.focus();
      }
    };
  }, [isMobileOpen, onCloseMobile]);

  const handleApplyCoupon = (event) => {
    event.preventDefault();
    applyCoupon(couponInput);
  };

  const handleQuickApply = (code) => {
    setCouponInput(code);
    applyCoupon(code);
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="cart-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        id="shopping-cart-panel"
        role={isMobileOpen ? 'dialog' : undefined}
        aria-modal={isMobileOpen ? 'true' : undefined}
        className={isMobileOpen ? 'cart-panel open' : 'cart-panel'}
        aria-label="Shopping cart"
      >
        <div className="cart-header">
          <div>
            <h2>Your Cart</h2>
            <p className="cart-count-note">
              {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <div className="cart-header-actions">
            {items.length > 0 && (
              <button type="button" className="btn-clear" onClick={clearCart}>
                Clear
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              className="cart-close-btn"
              aria-label="Close cart"
              onClick={onCloseMobile}
            >
              &times;
            </button>
          </div>
        </div>

        <div className="cart-scroll-body">

        <div className="cart-items-list">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty-title">Your basket is empty</p>
              <p>Add groceries or appliances from the catalog to see live GST and totals.</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-meta">
                    {formatINR(item.price)} &middot; {item.unit} &middot;{' '}
                    <span className="cart-gst-tag">GST {item.gstRate}%</span>
                  </p>
                </div>

                <div className="cart-item-controls">
                  <div className="qty-stepper qty-stepper-sm">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                    >
                      &minus;
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <p className="cart-line-total">
                    {formatINR(item.price * item.quantity)}
                  </p>

                  <button
                    type="button"
                    className="btn-remove"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="coupon-box">
          <div className="coupon-header">
            <label htmlFor="coupon-input">Coupon Code</label>
            <button
              type="button"
              className="offers-toggle"
              aria-expanded={showOffers}
              onClick={() => setShowOffers((prev) => !prev)}
            >
              {showOffers ? 'Hide offers' : 'View offers'}
            </button>
          </div>

          <form className="coupon-form" onSubmit={handleApplyCoupon}>
            <input
              id="coupon-input"
              type="text"
              placeholder="e.g. FRESH10"
              value={couponInput}
              onChange={(event) => setCouponInput(event.target.value)}
            />
            <button type="submit" className="btn-apply">
              Apply
            </button>
          </form>

          {appliedCoupon && (
            <div className="applied-chip">
              <span>
                <strong>{appliedCoupon.code}</strong> ({appliedCoupon.percent}%
                off)
              </span>
              <button type="button" onClick={removeCoupon}>
                Remove
              </button>
            </div>
          )}

          {couponMessage && (
            <p
              className={`coupon-msg coupon-${couponMessage.type}`}
              role={couponMessage.type === 'error' ? 'alert' : 'status'}
            >
              {couponMessage.text}
            </p>
          )}

          {showOffers && (
            <ul className="offers-list">
              {COUPONS.map((coupon) => (
                <li key={coupon.code}>
                  <div>
                    <strong>{coupon.code}</strong>
                    <p>{coupon.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickApply(coupon.code)}
                  >
                    Use
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="summary-box">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatINR(totals.subtotal)}</span>
          </div>

          {totals.discountAmount > 0 && (
            <div className="summary-row discount-row">
              <span>Coupon Discount ({totals.discountRate}%)</span>
              <span>&minus; {formatINR(totals.discountAmount)}</span>
            </div>
          )}

          <div className="summary-row">
            <span>Taxable Value</span>
            <span>{formatINR(totals.taxableTotal)}</span>
          </div>

          {totals.slabBreakdown.length > 0 && (
            <div className="gst-breakdown">
              <p className="gst-heading">GST Breakdown (by slab)</p>
              {totals.slabBreakdown.map((slab) => (
                <div key={slab.rate} className="gst-row">
                  <span>GST @ {slab.rate}%</span>
                  <span>{formatINR(slab.taxAmount)}</span>
                </div>
              ))}
              <div className="gst-split">
                <span>CGST: {formatINR(totals.cgst)}</span>
                <span>SGST: {formatINR(totals.sgst)}</span>
              </div>
            </div>
          )}

          <div className="summary-row">
            <span>Total GST</span>
            <span>{formatINR(totals.totalGst)}</span>
          </div>

          <div className="summary-row grand-total">
            <span>Grand Total</span>
            <span>{formatINR(totals.grandTotal)}</span>
          </div>
        </div>
        </div>
      </aside>
    </>
  );
}

export default CartPanel;
