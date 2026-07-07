function TransactionStatus({ status, isSending }) {
  const explorerUrl = status.hash
    ? `https://stellar.expert/explorer/testnet/tx/${status.hash}`
    : '';

  return (
    <section className={`panel transaction-card ${status.type}`} id="status" aria-labelledby="status-heading">
      <div className="panel-header">
        <div>
          <p className="section-label">Step 4</p>
          <h2 id="status-heading">Transaction status</h2>
        </div>
        {isSending && <span className="loader" aria-label="Sending transaction" />}
      </div>

      <div className="status-message" aria-live="polite">
        <strong>{status.title}</strong>
        <p>{status.message}</p>
      </div>

      {status.hash && (
        <div className="hash-box">
          <span>Transaction hash</span>
          <a href={explorerUrl} target="_blank" rel="noreferrer">
            {status.hash}
          </a>
        </div>
      )}
    </section>
  );
}

export default TransactionStatus;
