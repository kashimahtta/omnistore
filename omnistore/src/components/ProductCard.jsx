function ProductCard({ product, onAddToCart }) {
  const { title, price, category, image, onSale } = product;

  return (
    <article className="card">
      {onSale && <span className="badge">Sale</span>}
      <img src={image} alt={title} />
      <p className="category">{category}</p>
      <h2>{title}</h2>
      <p className="price">
        {price.toLocaleString("en-IN", { style: "currency", currency: "INR" })}
      </p>
      <button className="add-to-cart" onClick={() => onAddToCart(product)}>
        Add to cart
      </button>
    </article>
  );
}

export default ProductCard;
