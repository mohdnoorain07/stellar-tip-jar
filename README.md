# Stellar Tip Jar

Stellar Tip Jar is a beginner-friendly React dApp for sending Testnet XLM donations with Freighter. Users can connect a wallet, view their native XLM balance, choose a preset or custom donation amount, sign a Stellar payment transaction, and see the transaction hash after submission.

## Features

- React + Vite frontend written in JavaScript.
- Freighter detection, permission request, wallet connection, and local disconnect.
- Stellar Testnet only.
- Native XLM balance lookup through Horizon Testnet.
- Fixed donation recipient stored in `src/utils/stellar.js`.
- Preset donation buttons for 1, 5, 10, and 20 XLM.
- Custom donation amount input.
- Freighter transaction signing and Horizon submission.
- Loading, success, and error feedback.
- Automatic balance refresh after a successful donation.
- Graceful handling for missing Freighter, denied permission, invalid amounts, insufficient balance, invalid destination, rejected signing, missing accounts, and network failures.

## Project Structure

```text
stellar-tip-jar/
├── index.html
├── package.json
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

## File Guide

- `package.json` exists to define the app metadata, npm scripts, and dependencies. It tells npm how to run Vite and which Stellar/Freighter packages the dApp needs.
- `index.html` exists as the browser entry page. Vite injects the React app into the `#root` element.
- `src/main.jsx` exists to start React. It imports global styles and renders `App`.
- `src/App.jsx` exists as the main coordinator. It stores wallet, balance, loading, and transaction status state, then passes handlers and data to the reusable components.
- `src/utils/stellar.js` exists to keep blockchain logic separate from UI. It detects Freighter, requests wallet access, loads balances, builds payment transactions, signs with Freighter, and submits to Stellar Testnet Horizon.
- `src/components/Navbar.jsx` exists for top navigation and wallet context.
- `src/components/Hero.jsx` exists for the first-screen introduction and visual identity.
- `src/components/WalletCard.jsx` exists for Freighter connection, public key display, and disconnect state clearing.
- `src/components/BalanceCard.jsx` exists for displaying and refreshing the connected wallet's Testnet XLM balance.
- `src/components/DonationCard.jsx` exists for preset amounts, custom amount entry, fixed recipient display, and donation submission.
- `src/components/TransactionStatus.jsx` exists for loading, success, error, and transaction hash feedback.
- `src/components/Footer.jsx` exists for helpful Stellar and Freighter links.
- `src/styles.css` exists for the responsive modern interface shared by every component.

## Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Freighter and Testnet Setup

1. Install the Freighter browser extension from `https://www.freighter.app/`.
2. Create or import a Stellar Testnet wallet.
3. Fund the wallet with Testnet XLM from the Stellar Laboratory Friendbot.
4. Open the app and connect Freighter.
5. Approve the site permission request.
6. Choose a donation amount and approve the Testnet transaction in Freighter.

## Donation Wallet

The fixed destination wallet is stored in:

```js
src/utils/stellar.js
```

Replace `DONATION_DESTINATION` with your own funded Stellar Testnet public key before publishing the app.

## GitHub Push Commands

```bash
git init
git add .
git commit -m "Build Stellar Tip Jar dApp"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/stellar-tip-jar.git
git push -u origin main
```

## Deploy to Vercel

1. Push the project to GitHub.
2. Open `https://vercel.com/` and import the repository.
3. Use the default Vite settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy the project.

## Notes for Beginners

- This app uses Stellar Testnet only, so it does not move real XLM.
- Freighter signs transactions. The app never sees your secret key.
- A Stellar account must keep a minimum reserve, so the app checks that at least 1 XLM remains after a donation.
- If you see `Account not found`, fund your connected Testnet account first.
