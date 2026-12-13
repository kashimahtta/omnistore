import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

const initialForm = { name: "", phone: "", address: "", pincode: "" };

function formatPrice(price) {
  return price.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [orderNumber, setOrderNumber] = useState("");

  function validate(values) {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name.";
    if (!/^\d{10}$/.test(values.phone)) {
      nextErrors.phone = "Enter a 10-digit phone number.";
    }
    if (!values.address.trim()) nextErrors.address = "Enter your address.";
    if (!/^\d{6}$/.test(values.pincode)) {
      nextErrors.pincode = "Enter a 6-digit pincode.";
    }
    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || cart.length === 0) {
      return;
    }

    setOrderNumber(`ORD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);
    clearCart();
  }

  if (orderNumber) {
    return (
      <section className="checkout-confirmation" role="status">
        <h2>Order confirmed!</h2>
        <p>Thank you for your order. Your order number is:</p>
        <strong>{orderNumber}</strong>
        <p>This is a demo order; no payment was processed.</p>
        <Link to="/">Continue shopping</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add items to your cart before checking out.</p>
        <Link to="/">Return to the store</Link>
      </section>
    );
  }

  return (
    <section className="checkout">
      <h2>Checkout</h2>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
          </label>
          <label>
            Phone
            <input
              name="phone"
              type="tel"
              inputMode="numeric"
              value={form.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
          </label>
          <label>
            Address
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "address-error" : undefined}
            />
            {errors.address && <span className="field-error" id="address-error">{errors.address}</span>}
          </label>
          <label>
            Pincode
            <input
              name="pincode"
              inputMode="numeric"
              value={form.pincode}
              onChange={handleChange}
              aria-invalid={Boolean(errors.pincode)}
              aria-describedby={errors.pincode ? "pincode-error" : undefined}
            />
            {errors.pincode && <span className="field-error" id="pincode-error">{errors.pincode}</span>}
          </label>
          <button className="add-to-cart" type="submit">Place order</button>
        </form>

        <aside className="order-summary">
          <h3>Order summary</h3>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                <span>{item.title} × {item.qty}</span>
                <strong>{formatPrice(item.price * item.qty)}</strong>
              </li>
            ))}
          </ul>
          <p className="cart-total">
            Total: <strong>{formatPrice(cartTotal)}</strong>
          </p>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;
