import { Link } from "react-router-dom";

function Header({ itemCount }) {
  return (
    <header className="header">
      <Link className="brand-link" to="/">
        <h1>OmniStore</h1>
      </Link>
      <div className="cart" aria-label={`Shopping cart with ${itemCount} items`}>
        Cart <span>{itemCount}</span>
      </div>
    </header>
  );
}

export default Header;
