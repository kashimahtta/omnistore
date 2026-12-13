import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { title, price, category, thumbnail, discountPercentage } = product;

  return (
    <article className="card">
      {discountPercentage > 0 && <span className="badge">Sale</span>}
      <Link className="card-link" to={`/product/${product.id}`}>
        <img src={thumbnail} alt={title} />
        <p className="category">{category}</p>
        <h2>{title}</h2>
        <p className="price">
          {price.toLocaleString("en-IN", { style: "currency", currency: "INR" })}
        </p>
      </Link>
      <button className="add-to-cart" onClick={() => addToCart(product)}>
        Add to cart
      </button>
    </article>
  );
}

export default ProductCard;
