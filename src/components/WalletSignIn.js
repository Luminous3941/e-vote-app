import { useEffect, useState } from 'react';

async function walletRequest(body) {
  const response = await fetch('/api/wallet', body ? {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  } : undefined);
  if (!response.headers.get('Content-Type')?.includes('application/json')) {
    throw new Error('Wallet sign-in is unavailable on this deployment.');
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function messageHex(message) {
  return '0x' + Array.from(new TextEncoder().encode(message), byte => byte.toString(16).padStart(2, '0')).join('');
}

export default function WalletSignIn() {
  const [address, setAddress] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showWalletLink, setShowWalletLink] = useState(false);

  useEffect(() => {
    let active = true;
    walletRequest().then(session => {
      if (active) setAddress(session.address);
    }).catch(() => {
      // The rest of the app remains available when the sign-in API is offline.
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const wallet = window.ethereum;
    if (!address || !wallet?.on || !wallet?.removeListener) return undefined;

    function handleAccountsChanged(accounts) {
      if (accounts[0]?.toLowerCase() === address.toLowerCase()) return;
      walletRequest({ action: 'logout' }).then(() => {
        setAddress(null);
        setError('Wallet account changed. Sign in again to continue.');
      }).catch(() => setError('Could not end the previous session. Please sign out and try again.'));
    }
    wallet.on('accountsChanged', handleAccountsChanged);
    return () => wallet.removeListener('accountsChanged', handleAccountsChanged);
  }, [address]);

  async function signIn() {
    const wallet = window.ethereum;
    setError('');
    if (!wallet?.request) {
      setShowWalletLink(true);
      setError('Open this site in MetaMask Mobile or enable a compatible wallet extension.');
      return;
    }
    setShowWalletLink(false);
    setBusy(true);
    try {
      const [account] = await wallet.request({ method: 'eth_requestAccounts' });
      if (!account) throw new Error('Select a wallet account to continue.');
      const challenge = await walletRequest({ action: 'challenge', address: account });
      const signature = await wallet.request({ method: 'personal_sign', params: [messageHex(challenge.message), account] });
      const session = await walletRequest({ action: 'verify', signature });
      setAddress(session.address);
    } catch (failure) {
      setError(failure.code === 4001 ? 'Wallet sign-in was cancelled.' : failure.message || 'Wallet sign-in failed.');
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setError('');
    setBusy(true);
    try {
      await walletRequest({ action: 'logout' });
      setAddress(null);
    } catch (failure) {
      setError(failure.message || 'Could not sign out. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="flex items-center gap-2 ml-auto md:ml-0">
        {address && <span title={address} className="hidden text-xs text-slate-300 xs:inline">{address.slice(0, 6)}…{address.slice(-4)}</span>}
        <button type="button" disabled={busy} onClick={address ? signOut : signIn} className="primary-action whitespace-nowrap text-sm">
          {busy ? 'Please wait…' : address ? 'Sign out' : 'Sign in with wallet'}
        </button>
      </div>
      {error && (
        <div className="order-last w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100">
          <p role="status">{error}</p>
          {showWalletLink && <a className="mt-2 inline-block text-yellow-300 underline" href={`https://link.metamask.io/dapp/${window.location.host}`}>Open in MetaMask</a>}
        </div>
      )}
    </>
  );
}
