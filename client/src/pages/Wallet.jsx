import React, { useEffect, useState } from 'react';
import { api, getCustomerId } from '../lib/api';

export default function Wallet() {
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState('');

  async function load() {
    setError('');
    try {
      const id = getCustomerId();
      const { data } = await api.get(`/wallet/${id}`);
      setBalance(data.walletBalance);
    } catch (e) {
      setError('Failed to load wallet');
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="card max-w-lg">
      <div className="text-lg font-semibold text-white mb-2">Wallet</div>
      <div className="text-sm text-white/70 mb-4">Customer ID: {getCustomerId()}</div>
      {error && <p className="text-pink-300 mb-2">{error}</p>}
      <div className="text-3xl font-bold price">{balance === null ? '—' : `₹${balance}`}</div>
      <button className="mt-5 btn-gradient" onClick={load}>Refresh</button>
    </div>
  );
}
