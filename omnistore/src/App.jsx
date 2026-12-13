import { useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import CartPanel from "./components/CartPanel";
import { products } from "./data/products";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const itemCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.qty, 0);
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  function onAddToCart(product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [
        ...currentCart,
        { id: product.id, title: product.title, price: product.price, qty: 1 },
      ];
    });
  }

  function onChangeQuantity(id, change) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + change } : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function onRemoveFromCart(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  return (
    <>
      <Header itemCount={itemCount} />
      <main>
        <label className="search">
          <span>Search products</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title"
          />
        </label>
        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} onAddToCart={onAddToCart} />
        ) : (
          <p className="empty-message">No products found</p>
        )}
        <CartPanel
          cart={cart}
          total={cartTotal}
          onChangeQuantity={onChangeQuantity}
          onRemove={onRemoveFromCart}
        />
      </main>
    </>
  );
}

export default App;
