import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

function formatPrice(price) {
  return price.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

function CartPanel() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <section className="cart-panel" aria-label="Shopping cart">
      <h2>Your cart</h2>
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <ul className="cart-items">
          {cart.map((item) => (
            <li className="cart-item" key={item.id}>
              <div className="cart-item-details">
                <h3>{item.title}</h3>
                <p>{formatPrice(item.price * item.qty)}</p>
              </div>
              <div className="cart-item-actions">
                <button
                  type="button"
                  aria-label={`Decrease ${item.title} quantity`}
                  onClick={() => updateQuantity(item.id, -1)}
                >
                  −
                </button>
                <span>{item.qty}</span>
                <button
                  type="button"
                  aria-label={`Increase ${item.title} quantity`}
                  onClick={() => updateQuantity(item.id, 1)}
                >
                  +
                </button>
                <button
                  className="remove-item"
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="cart-total">
        Total: <strong>{formatPrice(cartTotal)}</strong>
      </p>
      {cart.length > 0 && (
        <Link className="checkout-link" to="/checkout">
          Proceed to checkout
        </Link>
      )}
    </section>
  );
}

export default CartPanel;
