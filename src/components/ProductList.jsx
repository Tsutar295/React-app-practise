function ProductList({ products, cart, onAddToCart }) {
  return (
    <section className="product-section">
      <div className="section-header">
        <h2>Shop Products</h2>
        <p>Browse the collection and add items to your cart.</p>
      </div>
      <div className="product-grid">
        {products.map((product) => {
          const inCart = cart.find((item) => item.id === product.id);
          return (
            <article key={product.id} className="product-card">
              <div className="product-badge">{inCart ? `${inCart.quantity} in cart` : "New"}</div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-footer">
                <strong>${product.price.toFixed(2)}</strong>
                <button onClick={() => onAddToCart(product)}>
                  {inCart ? "Add more" : "Add to cart"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProductList;
