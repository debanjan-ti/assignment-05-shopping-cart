import { useCart } from '../context/CartContext.jsx';
import { formatINR } from '../utils/currency.js';

function ProductCard({ product }) {
  const { items, addItem, updateQty } = useCart();
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <article className="product-card">
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name}
          width="280"
          height="180"
        />
        <span className={`gst-badge gst-${product.gstRate}`}>
          GST {product.gstRate}%
        </span>
      </div>

      <div className="product-body">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-unit">{product.unit}</p>
        <p className="product-desc">{product.description}</p>

        <div className="product-footer">
          <div>
            <p className="product-price">{formatINR(product.price)}</p>
            <span className="product-tax-note">
              {product.gstRate === 0
                ? 'GST Exempt'
                : `+ ${product.gstRate}% GST`}
            </span>
          </div>

          {quantity === 0 ? (
            <button
              type="button"
              className="btn-add"
              onClick={() => addItem(product)}
            >
              Add to Cart
            </button>
          ) : (
            <div className="qty-stepper" aria-label={`Quantity for ${product.name}`}>
              <button
                type="button"
                aria-label={`Decrease quantity of ${product.name}`}
                onClick={() => updateQty(product.id, quantity - 1)}
              >
                &minus;
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${product.name}`}
                onClick={() => updateQty(product.id, quantity + 1)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
