function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Stellar Testnet donation dApp</p>
        <h1>Send a friendly XLM tip in seconds.</h1>
        <p>
          Connect Freighter, check your Testnet balance, and donate XLM to a fixed tip jar
          wallet through a transparent Stellar payment transaction.
        </p>
        <div className="hero-actions">
          <a className="primary-link" href="#wallet">Connect wallet</a>
          <a className="secondary-link" href="#donate">Choose amount</a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="orbital-card top-card">
          <span>Network</span>
          <strong>Testnet</strong>
        </div>
        <div className="tip-jar">
          <div className="jar-lid" />
          <div className="jar-body">
            <span className="coin coin-one">XLM</span>
            <span className="coin coin-two">+</span>
            <span className="coin coin-three">1</span>
          </div>
        </div>
        <div className="orbital-card bottom-card">
          <span>Asset</span>
          <strong>Native XLM</strong>
        </div>
      </div>
    </section>
  );
}

export default Hero;
