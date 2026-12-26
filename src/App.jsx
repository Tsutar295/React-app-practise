import { useState } from "react";
import { useCartReducer } from "./hooks/useCartReducer";
import products from "./data/products";
import ProductList from "./components/ProductList";
import CartSummary from "./components/CartSummary";
import Checkout from "./components/Checkout";

function App() {
  const [state, dispatch] = useCartReducer();
  const [page, setPage] = useState("products");

  const cart = state.cart;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

  function handleAddToCart(product) {
    dispatch({ type: "add", payload: product });
  }

  function handleRemove(itemId) {
    dispatch({ type: "remove", payload: itemId });
  }

  function handleUpdateQuantity(itemId, quantity) {
    dispatch({ type: "updateQuantity", payload: { id: itemId, quantity } });
  }

  function handlePlaceOrder() {
    dispatch({ type: "clear" });
    setPage("products");
  }

  return (
    <div className="app-container">
      <header className="store-header">
        <div>
          <h1>React E-Commerce Store</h1>
          <p>Browse products, add to cart, and complete checkout in a single page app.</p>
        </div>

        <div className="store-actions">
          <button className={page === "products" ? "active" : ""} onClick={() => setPage("products")}>Shop</button>
          <button className={page === "cart" ? "active" : ""} onClick={() => setPage("cart")}>Cart ({totalItems})</button>
          <button className={page === "checkout" ? "active" : ""} onClick={() => setPage("checkout")}>Checkout</button>
        </div>
      </header>

      <main className="page-layout">
        {page === "products" && (

          
          <>
            <ProductList products={products} cart={cart} onAddToCart={handleAddToCart} />
            <CartSummary
              cart={cart}
              subtotal={subtotal}
              onRemove={handleRemove}
              onUpdateQuantity={handleUpdateQuantity}
              onCheckout={() => setPage("checkout")}
              onBackToShop={() => setPage("products")}
            />
          </>
        )}

        {page === "cart" && (
          <CartSummary
            cart={cart}
            subtotal={subtotal}
            onRemove={handleRemove}
            onUpdateQuantity={handleUpdateQuantity}
            onCheckout={() => setPage("checkout")}
            onBackToShop={() => setPage("products")}
          />
        )}

        {page === "checkout" && (
          <Checkout
            cart={cart}
            subtotal={subtotal}
            onPlaceOrder={handlePlaceOrder}
            onBackToShop={() => setPage("products")}
          />
        )}
      </main>
    </div>
  );
}

export default App;
