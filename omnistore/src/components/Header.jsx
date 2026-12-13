function Header({ itemCount }) {
  return (
    <header className="header">
      <h1>OmniStore</h1>
      <div className="cart" aria-label={`Shopping cart with ${itemCount} items`}>
        Cart <span>{itemCount}</span>
      </div>
    </header>
  );
}

export default Header;
