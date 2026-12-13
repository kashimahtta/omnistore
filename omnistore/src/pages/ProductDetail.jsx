import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/useCart";

function ProductDetail() {
  const { addToCart } = useCart();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error("Unable to load product");
        }

        setProduct(await response.json());
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError("Sorry, we couldn't load this product. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p role="status">Loading product...</p>;
  }

  if (error) {
    return <p className="error-message" role="alert">{error}</p>;
  }

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <>
      <Link className="back-link" to="/">← Back to products</Link>
      <article className="product-detail">
        <div className="product-detail-images">
          {images.map((image) => (
            <img key={image} src={image} alt={product.title} />
          ))}
        </div>
        <div className="product-detail-info">
          <p className="category">{product.category}</p>
          <h2>{product.title}</h2>
          <p className="price">
            {product.price.toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
            })}
          </p>
          <p>{product.description}</p>
          <p>Rating: {product.rating} / 5</p>
          <button
            className="add-to-cart"
            type="button"
            onClick={() => addToCart(product)}
          >
            Add to cart
          </button>
        </div>
      </article>
    </>
  );
}

export default ProductDetail;
