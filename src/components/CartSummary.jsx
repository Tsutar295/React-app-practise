function CartSummary({ cart, subtotal, onRemove, onUpdateQuantity, onCheckout, onBackToShop }) {
  return (
    <section className="cart-section">
      <div className="section-header">
        <h2>Shopping Cart</h2>
        <p>Review items before checkout.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button onClick={onBackToShop}>Continue shopping</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div>
                  <h3>{item.name}</h3>
                  <p>${item.price.toFixed(2)} each</p>
                </div>
                <div className="cart-actions">
                  <input
                    type="number"
                    aria-label={`Quantity for ${item.name}`}
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      onUpdateQuantity(item.id, Number(e.target.value))
                    }
                  />
                  <button className="secondary" onClick={() => onRemove(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div>
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <button onClick={onCheckout}>Proceed to checkout</button>
          </div>
        </>
      )}
    </section>
  );
}

export default CartSummary;
