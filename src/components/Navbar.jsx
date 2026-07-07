function Navbar({ walletLabel }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="brand" href="#top" aria-label="Stellar Tip Jar home">
        <span className="brand-mark">S</span>
        <span>Stellar Tip Jar</span>
      </a>
      <div className="nav-links" aria-label="Page sections">
        <a href="#wallet">Wallet</a>
        <a href="#donate">Donate</a>
        <a href="#status">Status</a>
      </div>
      <span className="wallet-pill">{walletLabel || 'Testnet only'}</span>
    </nav>
  );
}

export default Navbar;
