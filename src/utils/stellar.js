import {
  getAddress,
  isConnected,
  requestAccess,
  setAllowed,
  signTransaction,
} from '@stellar/freighter-api';
import * as StellarSdk from '@stellar/stellar-sdk';

export const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET;
export const HORIZON_URL = 'https://horizon-testnet.stellar.org';

// This Testnet recipient is fixed so donors cannot accidentally edit the destination.
// Replace this with your own funded Stellar Testnet public key before sharing the app.
export const DONATION_DESTINATION = 'GBZR7VT7UEK4WVX5YJ35CJQHIAZNHMXSLWTLRBRHPR2NH56QG32AQ3HM';

const BASE_FEE = StellarSdk.BASE_FEE || '100';
const MINIMUM_REMAINING_XLM = 1;
const HorizonServer = StellarSdk.Horizon?.Server || StellarSdk.Server;
const server = new HorizonServer(HORIZON_URL);

function readFreighterResult(result, valueKey) {
  if (typeof result === 'string' || typeof result === 'boolean') return result;
  if (result?.error) {
    const message = result.error.message || result.error.toString?.() || 'Freighter returned an error.';
    throw new Error(message);
  }
  return result?.[valueKey];
}

function normalizeFreighterError(error, fallback) {
  const message = error?.message || fallback;

  if (/user declined|rejected|denied|cancel/i.test(message)) {
    return 'Transaction rejected in Freighter.';
  }

  return message;
}

export async function checkFreighterInstalled() {
  try {
    const result = await isConnected();
    return Boolean(readFreighterResult(result, 'isConnected'));
  } catch {
    return false;
  }
}

export async function requestWalletAccess() {
  try {
    const accessResult = await requestAccess();
    let approvedAddress = readFreighterResult(accessResult, 'address');

    if (!approvedAddress) {
      await setAllowed();
      const addressResult = await getAddress();
      approvedAddress = readFreighterResult(addressResult, 'address');
    }

    if (approvedAddress) return approvedAddress;

    const addressResult = await getAddress();
    const address = readFreighterResult(addressResult, 'address');

    if (!address) {
      throw new Error('Wallet permission denied. Please approve this site in Freighter.');
    }

    return address;
  } catch (error) {
    throw new Error(normalizeFreighterError(error, 'Wallet permission denied.'));
  }
}

export async function fetchNativeBalance(publicKey) {
  try {
    StellarSdk.Keypair.fromPublicKey(publicKey);
    const account = await server.loadAccount(publicKey);
    const nativeBalance = account.balances.find((item) => item.asset_type === 'native');

    return nativeBalance ? nativeBalance.balance : '0.0000000';
  } catch (error) {
    if (error?.response?.status === 404) {
      throw new Error('Account not found on the Stellar Testnet. Fund it with Testnet XLM first.');
    }

    if (/invalid/i.test(error?.message || '')) {
      throw new Error('Invalid wallet public key.');
    }

    throw new Error('Network failure while loading the Stellar balance. Please try again.');
  }
}

function validateDonation({ sourcePublicKey, destinationPublicKey, amount, currentBalance }) {
  if (!sourcePublicKey) {
    throw new Error('Connect your Freighter wallet before donating.');
  }

  try {
    StellarSdk.Keypair.fromPublicKey(destinationPublicKey);
  } catch {
    throw new Error('Invalid destination address. Check the donation wallet constant.');
  }

  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    throw new Error('Enter a donation amount greater than 0 XLM.');
  }

  if (numericAmount > 100000000) {
    throw new Error('Donation amount is too large for a beginner Testnet transaction.');
  }

  const spendableBalance = Number(currentBalance) - MINIMUM_REMAINING_XLM;

  if (Number.isFinite(spendableBalance) && numericAmount > spendableBalance) {
    throw new Error(`Insufficient balance. Keep at least ${MINIMUM_REMAINING_XLM} XLM for account reserve and fees.`);
  }
}

function getSignedXdr(signResult) {
  if (typeof signResult === 'string') return signResult;
  if (signResult?.error) throw new Error(signResult.error);
  if (signResult?.signedTxXdr) return signResult.signedTxXdr;
  throw new Error('Freighter did not return a signed transaction.');
}

export async function sendDonation({
  sourcePublicKey,
  destinationPublicKey,
  amount,
  currentBalance,
}) {
  validateDonation({ sourcePublicKey, destinationPublicKey, amount, currentBalance });

  try {
    const sourceAccount = await server.loadAccount(sourcePublicKey);
    const formattedAmount = Number(amount).toFixed(7);

    const transaction = new StellarSdk.TransactionBuilder(sourceAccount, {
      fee: BASE_FEE,
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(
        StellarSdk.Operation.payment({
          destination: destinationPublicKey,
          asset: StellarSdk.Asset.native(),
          amount: formattedAmount,
        }),
      )
      .setTimeout(180)
      .build();

    const signResult = await signTransaction(transaction.toXDR(), {
      networkPassphrase: NETWORK_PASSPHRASE,
      address: sourcePublicKey,
      accountToSign: sourcePublicKey,
    });
    const signedXdr = getSignedXdr(signResult);
    const signedTransaction = new StellarSdk.Transaction(signedXdr, NETWORK_PASSPHRASE);
    const submitResult = await server.submitTransaction(signedTransaction);

    return { hash: submitResult.hash };
  } catch (error) {
    if (error?.response?.status === 404) {
      throw new Error('Account not found on the Stellar Testnet. Fund your wallet and try again.');
    }

    if (error?.response?.data?.extras?.result_codes?.transaction === 'tx_insufficient_balance') {
      throw new Error('Insufficient balance for this donation and the Stellar transaction fee.');
    }

    throw new Error(normalizeFreighterError(error, 'Network failure while submitting the transaction.'));
  }
}
