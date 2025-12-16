import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { api, getCustomerId } from '../lib/api';

export default function Search() {
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [passengerName, setPassengerName] = useState('');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [sort, setSort] = useState('price');
  const [now, setNow] = useState(dayjs());

  // Auto-refresh countdown every second
  useEffect(() => {
    const timer = setInterval(() => setNow(dayjs()), 1000);
    return () => clearInterval(timer);
  }, []);

  async function search() {
    setLoading(true); setError('');
    try {
      const params = { sort };
      if (departure) params.departure = departure;
      if (arrival) params.arrival = arrival;
      const { data } = await api.get('/flights', { params });
      setFlights(data.flights || []);
    } catch (e) {
      setError('Failed to load flights');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { search(); }, [sort]);

  function surgeCountdown(surgeUntil) {
    if (!surgeUntil) return '';
    const diff = dayjs(surgeUntil).diff(now, 'second');
    if (diff <= 0) return '';
    const m = Math.floor(diff / 60);
    const s = diff % 60;
    return `${m}m ${s}s`;
  }

  async function book() {
    if (!selectedFlight) return;
    if (!passengerName.trim()) {
      setError('Enter passenger name');
      return;
    }
    setLoading(true); setError('');
    try {
      const body = { customerId: getCustomerId(), flightId: selectedFlight.flightId, passengerName };
      const { data } = await api.post('/bookings', body);
      alert(`Booked! PNR: ${data.booking.pnr}. Wallet: ₹${data.wallet.walletBalance}`);
      setSelectedFlight(null);
      setPassengerName('');
      await search();
    } catch (e) {
      setError(e?.response?.data?.error || 'Booking failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="card">
        <div className="grid md:grid-cols-5 gap-3">
          <input className="input-modern" placeholder="Departure city" value={departure} onChange={e=>setDeparture(e.target.value)} />
          <input className="input-modern" placeholder="Arrival city" value={arrival} onChange={e=>setArrival(e.target.value)} />
          <select className="input-modern" value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="price">Sort: Price</option>
            <option value="airline">Sort: Airline</option>
          </select>
          <button className="btn-gradient" onClick={search} disabled={loading}>Search</button>
        </div>
        {error && <p className="mt-2 text-pink-300">{error}</p>}
      </div>

      <div className="mt-5 grid gap-3">
        {flights.map(f => (
          <div key={f.flightId} className="card flex items-center justify-between">
            <div>
              <div className="font-semibold text-white/90">{f.airline} • {f.flightId}</div>
              <div className="text-sm text-white/70">{f.departureCity} → {f.arrivalCity}</div>
              <div className="text-sm text-white/80">Base: ₹{f.basePrice} • Current: <span className="font-semibold price">₹{f.currentPrice}</span></div>
              {f.surged && <div className="text-xs badge mt-1">Surge active • {surgeCountdown(f.surgeUntil)}</div>}
            </div>
            <button className="btn-gradient" onClick={()=>setSelectedFlight(f)}>Book</button>
          </div>
        ))}
        {!loading && flights.length === 0 && (
          <p className="text-center text-white/70">No flights found.</p>
        )}
      </div>

      {selectedFlight && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md">
            <div className="font-semibold text-white mb-2">Book {selectedFlight.airline} • {selectedFlight.flightId}</div>
            <div className="text-sm text-white/70 mb-3">{selectedFlight.departureCity} → {selectedFlight.arrivalCity} • Price: <span className="price">₹{selectedFlight.currentPrice}</span></div>
            <input className="input-modern mb-3" placeholder="Passenger name" value={passengerName} onChange={e=>setPassengerName(e.target.value)} />
            {error && <p className="text-pink-300 mb-2">{error}</p>}
            <div className="flex gap-2 justify-end">
              <button className="text-white/80 hover:text-white" onClick={()=>{setSelectedFlight(null); setPassengerName('');}}>Cancel</button>
              <button className="btn-gradient" onClick={book} disabled={loading}>Confirm & Pay</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
