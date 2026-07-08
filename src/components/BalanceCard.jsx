function BalanceCard({ publicKey, balance, error, isLoading, onRefresh }) {
  return (
    <section className="panel balance-card" aria-labelledby="balance-heading">
      <div className="panel-header">
        <div>
          <p className="section-label">Step 2</p>
          <h2 id="balance-heading">Balance</h2>
        </div>
        <button
          className="icon-button"
          type="button"
          onClick={onRefresh}
          disabled={!publicKey || isLoading}
          aria-label="Refresh balance"
          title="Refresh balance"
        >
          &#8635;
        </button>
      </div>

      <div className="balance-display" aria-live="polite">
        <span>{isLoading ? 'Loading balance' : 'Available Testnet XLM'}</span>
        <strong>{balance ? Number(balance).toFixed(2) : '--'}</strong>
      </div>

      <p className="muted">
        Stellar accounts must keep a small reserve, so the app leaves 1 XLM untouched.
      </p>

      {error && <p className="error-text">{error}</p>}
    </section>
  );
}

export default BalanceCard;
