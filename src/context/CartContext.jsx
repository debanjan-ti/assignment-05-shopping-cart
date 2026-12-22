import { createContext, useContext, useMemo, useReducer } from 'react';
import { COUPONS } from '../data/products.js';
import { calculateCartTotals } from '../utils/currency.js';

const CartContext = createContext(null);

const initialState = {
  items: [],
  appliedCoupon: null,
  couponMessage: null,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      const nextItems = existing
        ? state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...state.items, { ...product, quantity: 1 }];
      return { ...state, items: nextItems, couponMessage: null };
    }

    case 'REMOVE_ITEM': {
      const nextItems = state.items.filter(
        (item) => item.id !== action.payload
      );
      const nextSubtotal = nextItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const keepCoupon =
        state.appliedCoupon &&
        nextSubtotal > 0 &&
        nextSubtotal >= state.appliedCoupon.minOrder;
      return {
        ...state,
        items: nextItems,
        appliedCoupon: keepCoupon ? state.appliedCoupon : null,
        couponMessage:
          state.appliedCoupon && !keepCoupon
            ? {
                type: 'info',
                text:
                  nextSubtotal === 0
                    ? `Coupon ${state.appliedCoupon.code} removed because your cart is empty.`
                    : `Coupon ${state.appliedCoupon.code} removed (order dropped below minimum).`,
              }
            : null,
      };
    }

    case 'UPDATE_QTY': {
      const { id, quantity } = action.payload;
      const numericQty = Number(quantity);
      if (!Number.isFinite(numericQty)) return state;
      const safeQty = Math.max(0, Math.floor(numericQty));
      const nextItems =
        safeQty === 0
          ? state.items.filter((item) => item.id !== id)
          : state.items.map((item) =>
              item.id === id ? { ...item, quantity: safeQty } : item
            );
      const nextSubtotal = nextItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const keepCoupon =
        state.appliedCoupon &&
        nextSubtotal > 0 &&
        nextSubtotal >= state.appliedCoupon.minOrder;
      return {
        ...state,
        items: nextItems,
        appliedCoupon: keepCoupon ? state.appliedCoupon : null,
        couponMessage:
          state.appliedCoupon && !keepCoupon
            ? {
                type: 'info',
                text:
                  nextSubtotal === 0
                    ? `Coupon ${state.appliedCoupon.code} removed because your cart is empty.`
                    : `Coupon ${state.appliedCoupon.code} removed (order dropped below minimum).`,
              }
            : null,
      };
    }

    case 'APPLY_COUPON': {
      const code = (action.payload || '').trim().toUpperCase();
      if (!code) {
        return {
          ...state,
          couponMessage: { type: 'error', text: 'Enter a coupon code first.' },
        };
      }
      const coupon = COUPONS.find((entry) => entry.code === code);
      if (!coupon) {
        return {
          ...state,
          couponMessage: {
            type: 'error',
            text: `Coupon "${code}" is not valid. Check available offers below.`,
          },
        };
      }
      const subtotal = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      if (subtotal === 0) {
        return {
          ...state,
          couponMessage: {
            type: 'error',
            text: 'Add items to your cart before applying a coupon.',
          },
        };
      }
      if (subtotal < coupon.minOrder) {
        return {
          ...state,
          couponMessage: {
            type: 'error',
            text: `${coupon.code} requires a minimum order of ₹${coupon.minOrder.toLocaleString('en-IN')}.`,
          },
        };
      }
      return {
        ...state,
        appliedCoupon: coupon,
        couponMessage: {
          type: 'success',
          text: `${coupon.code} applied — ${coupon.percent}% off before GST!`,
        },
      };
    }

    case 'REMOVE_COUPON':
      return {
        ...state,
        appliedCoupon: null,
        couponMessage: { type: 'info', text: 'Coupon removed.' },
      };

    case 'CLEAR_CART':
      return { ...initialState };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const totals = useMemo(
    () => calculateCartTotals(state.items, state.appliedCoupon),
    [state.items, state.appliedCoupon]
  );

  const value = useMemo(
    () => ({
      items: state.items,
      appliedCoupon: state.appliedCoupon,
      couponMessage: state.couponMessage,
      totals,
      addItem: (product) => dispatch({ type: 'ADD_ITEM', payload: product }),
      removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
      updateQty: (id, quantity) =>
        dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } }),
      applyCoupon: (code) => dispatch({ type: 'APPLY_COUPON', payload: code }),
      removeCoupon: () => dispatch({ type: 'REMOVE_COUPON' }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    }),
    [state.items, state.appliedCoupon, state.couponMessage, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
