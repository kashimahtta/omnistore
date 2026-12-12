function Header() {
  return (
    <header className="header">
      <h1>OmniStore</h1>
      <div className="cart" aria-label="Shopping cart with 0 items">
        Cart <span>0</span>
      </div>
    </header>
  );
}

export default Header;
