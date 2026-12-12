import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import { products } from "./data/products";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <ProductGrid products={products} />
      </main>
    </>
  );
}

export default App;
