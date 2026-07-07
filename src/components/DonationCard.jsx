import { useState } from 'react';

const presetAmounts = ['1', '5', '10', '20'];

function DonationCard({ publicKey, balance, isSending, destination, onDonate }) {
  const [selectedAmount, setSelectedAmount] = useState('5');
  const [customAmount, setCustomAmount] = useState('');

  // Custom input wins when it has a value; otherwise the selected preset is used.
  const activeAmount = customAmount || selectedAmount;

  function handlePresetClick(amount) {
    setSelectedAmount(amount);
    setCustomAmount('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    onDonate(activeAmount);
  }

  return (
    <section className="panel donation-card" id="donate" aria-labelledby="donation-heading">
      <div className="panel-header">
        <div>
          <p className="section-label">Step 3</p>
          <h2 id="donation-heading">Donation</h2>
        </div>
        <span className="status-chip">Fixed recipient</span>
      </div>

      <form onSubmit={handleSubmit}>
        <fieldset className="preset-grid" disabled={isSending}>
          <legend>Preset donation amounts</legend>
          {presetAmounts.map((amount) => (
            <button
              className={activeAmount === amount && !customAmount ? 'preset-button active' : 'preset-button'}
              key={amount}
              type="button"
              onClick={() => handlePresetClick(amount)}
            >
              {amount} XLM
            </button>
          ))}
        </fieldset>

        <label className="amount-label" htmlFor="custom-amount">
          Custom amount
          <input
            id="custom-amount"
            min="0"
            step="0.0000001"
            inputMode="decimal"
            placeholder="Example: 2.5"
            type="number"
            value={customAmount}
            onChange={(event) => setCustomAmount(event.target.value)}
            disabled={isSending}
          />
        </label>

        <div className="recipient-box">
          <span>Donation wallet</span>
          <strong>{destination}</strong>
        </div>

        <button
          className="donate-button"
          type="submit"
          disabled={!publicKey || !balance || isSending}
        >
          {isSending ? 'Sending donation...' : `Donate ${activeAmount || '0'} XLM`}
        </button>
      </form>
    </section>
  );
}

export default DonationCard;
