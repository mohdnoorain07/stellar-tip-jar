# Stellar Tip Jar

**Stellar Tip Jar** is a beginner-friendly React + Vite dApp that lets users send Testnet XLM donations with the Freighter browser wallet. The app shows wallet balance, lets users choose a preset or custom donation amount, asks Freighter to sign the transaction, and then displays the transaction hash.

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [How it Works](#how-it-works)
- [Setup](#setup)
- [Freighter and Testnet Setup](#freighter-and-testnet-setup)
- [Fixed Donation Address](#fixed-donation-address)
- [Deploy](#deploy)
- [Notes for Beginners](#notes-for-beginners)

## Features

- React + Vite frontend written in JavaScript.
- Freighter detection, permission request, wallet connection, and local disconnect.
- Stellar Testnet only.
- Native XLM balance lookup through Horizon Testnet.
- Fixed donation recipient to prevent accidental wrong transfers.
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

## How it Works

- `src/main.jsx` bootstraps the React app and renders `<App />`.
- `src/App.jsx` manages connection state, balance fetching, donation logic, and component composition.
- `src/utils/stellar.js` contains all Stellar/Freighter logic:
  - Freighter detection and wallet access
  - account balance lookup
  - transaction creation and signing
  - transaction submission to Stellar Testnet Horizon
- UI components render the wallet card, balance card, donation controls, and transaction feedback.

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

1. Install the Freighter browser extension: `https://www.freighter.app/`
2. Create or import a Stellar Testnet wallet.
3. Fund the wallet with Testnet XLM from Stellar Laboratory Friendbot.
4. Open the app at `http://localhost:5173`.
5. Connect Freighter and approve the site permission request.
6. Choose a donation amount and approve the Testnet transaction in Freighter.

## Fixed Donation Address

This dApp uses a fixed destination address so all donations go to the same intended Testnet wallet.

- The address is defined in `src/utils/stellar.js` as `DONATION_DESTINATION`.
- A fixed recipient prevents accidental transfers to the wrong wallet.
- It also makes the app safer and simpler for beginner users.

To change it, replace the `DONATION_DESTINATION` constant in `src/utils/stellar.js` with your own funded Stellar Testnet public key.

## Deploy

1. Push the project to GitHub.
2. Import the repo into Vercel.
3. Use the default Vite settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy the app.

## Notes for Beginners

- This app runs on Stellar Testnet only, so it does not move real XLM.
- Freighter signs transactions locally, and the app never sees your secret key.
- Stellar accounts require a minimum reserve, so the app keeps at least 1 XLM available after a donation.
- If you see `Account not found`, your connected wallet is not funded on Testnet yet.
