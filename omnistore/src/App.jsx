import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import CartPanel from "./components/CartPanel";
import NotFound from "./pages/NotFound";
import ProductDetail from "./pages/ProductDetail";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=30",
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError("Sorry, we couldn't load products. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, []);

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
        <Routes>
          <Route
            path="/"
            element={
              <>
                <label className="search">
                  <span>Search products</span>
                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by title"
                  />
                </label>
                {loading ? (
                  <p role="status">Loading products...</p>
                ) : error ? (
                  <p className="error-message" role="alert">{error}</p>
                ) : filteredProducts.length > 0 ? (
                  <ProductGrid products={filteredProducts} onAddToCart={onAddToCart} />
                ) : (
                  <p className="empty-message">No products found</p>
                )}
              </>
            }
          />
          <Route
            path="/product/:id"
            element={<ProductDetail onAddToCart={onAddToCart} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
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
