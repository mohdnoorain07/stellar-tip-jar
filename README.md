 <img width="945" height="477" alt="Screenshot 2026-07-08 134424" src="https://github.com/user-attachments/assets/c0026338-3514-4aec-9ef5-42fe4c19f967" />

# Stellar Tip Jar

A beginner-friendly React + Vite dApp for sending Stellar Testnet XLM donations with the Freighter wallet.

The app lets users:
- connect Freighter
- view native XLM balance
- select preset or custom donations
- sign a transaction in Freighter
- view the resulting transaction hash


 <img width="945" height="477" alt="Screenshot 2026-07-08 134424" src="https://github.com/user-attachments/assets/c0026338-3514-4aec-9ef5-42fe4c19f967" />
---

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [How it Works](#how-it-works)
- [Quick Start](#quick-start)
- [Freighter and Testnet Setup](#freighter-and-testnet-setup)
- [Fixed Donation Address](#fixed-donation-address)
- [Change the Donation Address](#change-the-donation-address)
- [Deploy](#deploy)
- [Notes for Beginners](#notes-for-beginners)

---

## Features

- ✅ React + Vite frontend
- ✅ Stellar Testnet only
- ✅ Freighter wallet detection and connection
- ✅ Native XLM balance refresh
- ✅ Preset and custom donation amounts
- ✅ Transaction signing through Freighter
- ✅ Success, loading, and error feedback
- ✅ Fixed recipient address for safer donations
- ✅ Automatic balance update after donation

---

<img width="938" height="482" alt="Screenshot 2026-07-08 134308" src="https://github.com/user-attachments/assets/6d656e2a-2b03-4d65-a3db-865bc9c75abf" />

## Project Structure

```text
stellar-tip-jar/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/
    │   ├── BalanceCard.jsx
    │   ├── DonationCard.jsx
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── Navbar.jsx
    │   ├── TransactionStatus.jsx
    │   └── WalletCard.jsx
    └── utils/
        └── stellar.js
```

---

## How it Works

- `src/main.jsx` starts the React app and renders `<App />`.
- `src/App.jsx` manages wallet state, balance loading, donation flow, and UI composition.
- `src/utils/stellar.js` handles all Stellar and Freighter integration:
  - detects Freighter
  - requests wallet access
  - loads account balance
  - builds and signs payment transactions
  - submits transactions to Horizon Testnet
- UI components display wallet info, donation controls, balance, and transaction status.

<img width="947" height="475" alt="Screenshot 2026-07-08 134413" src="https://github.com/user-attachments/assets/bc6c6bfb-eada-41ec-a904-0c3cdced23ed" />

---

## Quick Start

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app in your browser at:

```text
http://localhost:5173
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Freighter and Testnet Setup

1. Install the Freighter browser extension:
   `https://www.freighter.app/`
2. Create or import a Stellar Testnet wallet.
3. Fund the wallet with Testnet XLM using Stellar Friendbot.
4. Open the app at `http://localhost:5173`.
5. Connect Freighter and approve the website.
6. Choose a donation amount, then sign the transaction.

---

## Fixed Donation Address

This dApp uses a fixed donation address so every donation goes to the intended Stellar Testnet wallet.

Why it is fixed:
- prevents users from sending to the wrong address
- removes accidental or malicious recipient changes
- keeps the app simple for beginners

The fixed address is defined in `src/utils/stellar.js` as `DONATION_DESTINATION`.

---

## Change the Donation Address

To update the recipient, edit `src/utils/stellar.js` and replace the `DONATION_DESTINATION` value with a funded Stellar Testnet public key.

```js
export const DONATION_DESTINATION = 'YOUR_TESTNET_PUBLIC_KEY_HERE';
```

> Note: Make sure the new destination is a valid Stellar Testnet account and is funded before using it.

---

## Deploy

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Use Vite defaults:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy the app.

<img width="689" height="470" alt="Screenshot 2026-07-08 182621" src="https://github.com/user-attachments/assets/2f3b0d38-2bd8-4fea-8b4b-e12e3245b44f" />

---

## Notes for Beginners

- This app uses Stellar Testnet only, so it does not transfer real XLM.
- Freighter signs transactions locally; the app never sees your secret key.
- Stellar accounts require a minimum reserve, so the app keeps at least 1 XLM available after donation.
- If you see `Account not found`, your wallet is not funded on Testnet yet.
