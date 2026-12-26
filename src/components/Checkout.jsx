import { useState } from "react";

function Checkout({ cart, subtotal, onPlaceOrder, onBackToShop }) {
  const [details, setDetails] = useState({ name: "", email: "", address: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!details.name || !details.email || !details.address) {
      setError("Please fill out all fields before placing the order.");
      return;
    }
    setError("");
    onPlaceOrder();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="checkout-success">
        <h2>Order placed!</h2>
        <p>Thanks for your purchase, {details.name}. We will email order updates to {details.email}.</p>
        <button onClick={onBackToShop}>Continue shopping</button>
      </section>
    );
  }

  return (
    <section className="checkout-section">
      <div className="section-header">
        <h2>Checkout</h2>
        <p>Enter your details and complete the purchase.</p>
      </div>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={details.name} onChange={handleChange} />
          </label>
          <label>
            Email
            <input name="email" type="email" value={details.email} onChange={handleChange} />
          </label>
          <label>
            Shipping address
            <textarea name="address" value={details.address} onChange={handleChange} />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit">Place order</button>
        </form>

        <aside className="order-summary">
          <h3>Order summary</h3>
          {cart.map((item) => (
            <div key={item.id} className="order-item">
              <span>{item.quantity} × {item.name}</span>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
          <div className="order-total">
            <span>Total</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
      <button className="secondary" onClick={onBackToShop}>
        Back to shop
      </button>
    </section>
  );
}

export default Checkout;
