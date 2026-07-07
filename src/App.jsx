import { useEffect, useMemo, useState } from 'react';
import BalanceCard from './components/BalanceCard.jsx';
import DonationCard from './components/DonationCard.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import TransactionStatus from './components/TransactionStatus.jsx';
import WalletCard from './components/WalletCard.jsx';
import {
  DONATION_DESTINATION,
  checkFreighterInstalled,
  fetchNativeBalance,
  requestWalletAccess,
  sendDonation,
} from './utils/stellar.js';

const initialStatus = {
  type: 'idle',
  title: 'Ready for a Testnet donation',
  message: 'Connect Freighter, choose an amount, and send a friendly XLM tip.',
  hash: '',
};

function App() {
  // React state keeps the UI in sync with wallet connection, balances, and tx feedback.
  const [isFreighterInstalled, setIsFreighterInstalled] = useState(false);
  const [publicKey, setPublicKey] = useState('');
  const [balance, setBalance] = useState(null);
  const [walletError, setWalletError] = useState('');
  const [balanceError, setBalanceError] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(initialStatus);

  const shortPublicKey = useMemo(() => {
    if (!publicKey) return '';
    return `${publicKey.slice(0, 6)}...${publicKey.slice(-6)}`;
  }, [publicKey]);

  useEffect(() => {
    // Check for Freighter once when the app loads so the connect button can be disabled safely.
    async function detectWallet() {
      const installed = await checkFreighterInstalled();
      setIsFreighterInstalled(installed);

      if (!installed) {
        setWalletError('Freighter is not installed. Install the browser extension to use this dApp.');
      }
    }

    detectWallet();
  }, []);

  async function refreshBalance(accountId = publicKey) {
    if (!accountId) return;

    // Balance loading is separated from wallet connection so it can also run after donations.
    setIsLoadingBalance(true);
    setBalanceError('');

    try {
      const nextBalance = await fetchNativeBalance(accountId);
      setBalance(nextBalance);
    } catch (error) {
      setBalance(null);
      setBalanceError(error.message);
    } finally {
      setIsLoadingBalance(false);
    }
  }

  async function handleConnectWallet() {
    setIsConnecting(true);
    setWalletError('');
    setStatus(initialStatus);

    try {
      if (!isFreighterInstalled) {
        throw new Error('Freighter is not installed. Install it, then refresh this page.');
      }

      // Freighter returns the public key after the user approves this website.
      const address = await requestWalletAccess();
      setPublicKey(address);
      await refreshBalance(address);
    } catch (error) {
      setWalletError(error.message);
    } finally {
      setIsConnecting(false);
    }
  }

  function handleDisconnectWallet() {
    // Disconnecting here only clears local React state; Freighter permissions stay in the extension.
    setPublicKey('');
    setBalance(null);
    setWalletError('');
    setBalanceError('');
    setStatus(initialStatus);
  }

  async function handleDonate(amount) {
    // Show immediate feedback before the browser wallet prompt appears.
    setStatus({
      type: 'loading',
      title: 'Preparing your donation',
      message: 'Freighter may ask you to review and sign the Testnet transaction.',
      hash: '',
    });
    setIsSending(true);

    try {
      // The Stellar helper validates, builds, signs, and submits the Testnet payment.
      const result = await sendDonation({
        sourcePublicKey: publicKey,
        destinationPublicKey: DONATION_DESTINATION,
        amount,
        currentBalance: balance,
      });

      setStatus({
        type: 'success',
        title: 'Donation sent successfully',
        message: `Thank you for sending ${amount} Testnet XLM to the Stellar Tip Jar.`,
        hash: result.hash,
      });

      // A successful payment changes the account balance, so reload it automatically.
      await refreshBalance(publicKey);
    } catch (error) {
      setStatus({
        type: 'error',
        title: 'Donation failed',
        message: error.message,
        hash: '',
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="app-shell">
      <Navbar walletLabel={shortPublicKey} />
      <main>
        <Hero />
        <section className="dashboard-section" aria-label="Stellar Tip Jar dashboard">
          <div className="dashboard-grid">
            <WalletCard
              isInstalled={isFreighterInstalled}
              publicKey={publicKey}
              error={walletError}
              isConnecting={isConnecting}
              onConnect={handleConnectWallet}
              onDisconnect={handleDisconnectWallet}
            />
            <BalanceCard
              publicKey={publicKey}
              balance={balance}
              error={balanceError}
              isLoading={isLoadingBalance}
              onRefresh={() => refreshBalance(publicKey)}
            />
            <DonationCard
              publicKey={publicKey}
              balance={balance}
              isSending={isSending}
              destination={DONATION_DESTINATION}
              onDonate={handleDonate}
            />
            <TransactionStatus status={status} isSending={isSending} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
