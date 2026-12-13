import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import CartPanel from "./components/CartPanel";
import NotFound from "./pages/NotFound";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import "./App.css";

function App() {
  const location = useLocation();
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

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Header />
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
                  <ProductGrid products={filteredProducts} />
                ) : (
                  <p className="empty-message">No products found</p>
                )}
              </>
            }
          />
          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        {location.pathname !== "/checkout" && <CartPanel />}
      </main>
    </>
  );
}

export default App;
