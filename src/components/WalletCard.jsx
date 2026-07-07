function WalletCard({
  isInstalled,
  publicKey,
  error,
  isConnecting,
  onConnect,
  onDisconnect,
}) {
  return (
    <section className="panel wallet-card" id="wallet" aria-labelledby="wallet-heading">
      <div className="panel-header">
        <div>
          <p className="section-label">Step 1</p>
          <h2 id="wallet-heading">Wallet</h2>
        </div>
        <span className={isInstalled ? 'status-chip good' : 'status-chip bad'}>
          {isInstalled ? 'Freighter found' : 'Not installed'}
        </span>
      </div>

      <p className="muted">
        Freighter signs transactions in your browser. This app never asks for secret keys.
      </p>

      {publicKey ? (
        <div className="key-box">
          <span>Connected public key</span>
          <strong>{publicKey}</strong>
        </div>
      ) : (
        <div className="empty-box">No wallet connected yet.</div>
      )}

      {error && <p className="error-text">{error}</p>}

      <div className="button-row">
        <button
          className="primary-button"
          type="button"
          onClick={onConnect}
          disabled={!isInstalled || isConnecting}
        >
          {isConnecting ? 'Connecting...' : publicKey ? 'Reconnect' : 'Connect Freighter'}
        </button>
        <button
          className="ghost-button"
          type="button"
          onClick={onDisconnect}
          disabled={!publicKey || isConnecting}
        >
          Disconnect
        </button>
      </div>
    </section>
  );
}

export default WalletCard;
