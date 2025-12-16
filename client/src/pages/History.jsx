import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { api, getCustomerId } from '../lib/api';

export default function History() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true); setError('');
    try {
      const { data } = await api.get('/bookings', { params: { customerId: getCustomerId() } });
      setItems(data.bookings || []);
    } catch (e) {
      setError('Failed to load history');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="text-lg font-semibold text-white">Booking History</div>
        <button className="btn-gradient" onClick={load} disabled={loading}>Refresh</button>
      </div>
      {error && <p className="text-pink-300 mb-2">{error}</p>}
      <div className="grid gap-3">
        {items.map(b => (
          <div key={b._id} className="card flex items-center justify-between">
            <div>
              <div className="font-semibold text-white/90">{b.flight?.airline} • {b.flight?.flightId} • PNR: {b.pnr}</div>
              <div className="text-sm text-white/70">{b.flight?.departureCity} → {b.flight?.arrivalCity}</div>
              <div className="text-sm text-white/80">Passenger: {b.passengerName} • Paid: <span className="price">₹{b.finalPrice}</span> • {dayjs(b.bookedAt).format('YYYY-MM-DD HH:mm')}</div>
            </div>
            <a className="btn-gradient" href={b.ticketUrl} download>
              Download Ticket
            </a>
          </div>
        ))}
        {!loading && items.length === 0 && <p className="text-center text-white/70">No bookings yet.</p>}
      </div>
    </div>
  );
}
