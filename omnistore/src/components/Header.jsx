import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

function Header() {
  const { itemCount } = useCart();

  return (
    <header className="header">
      <Link className="brand-link" to="/">
        <h1>OmniStore</h1>
      </Link>
      <Link
        className="cart"
        to="/checkout"
        aria-label={`Shopping cart with ${itemCount} items`}
      >
        Cart <span>{itemCount}</span>
      </Link>
    </header>
  );
}

export default Header;
