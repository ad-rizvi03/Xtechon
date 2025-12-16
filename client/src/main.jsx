import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate } from 'react-router-dom';
import './index.css';
import { AuthProvider, useAuth } from './lib/auth.jsx';
import Login from './pages/Login.jsx';
import Search from './pages/Search.jsx';
import Wallet from './pages/Wallet.jsx';
import History from './pages/History.jsx';

function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-indigo-600 via-fuchsia-500 to-pink-500 shadow-xl shadow-pink-500/20">
        <header>
          <div className="mx-auto max-w-6xl px-4 py-4 flex flex-wrap items-center gap-3 justify-between">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-white drop-shadow-sm">
              ✈️ Xtechon Flights
            </Link>
            <nav className="glass rounded-full px-2 py-1.5 flex items-center gap-1">
              {[
                { to: '/', label: 'Search' },
                { to: '/wallet', label: 'Wallet' },
                { to: '/history', label: 'History' },
              ].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => `px-3 py-1.5 text-sm rounded-full transition-colors ${isActive ? 'bg-white text-gray-900' : 'text-white/90 hover:text-white'}`}
                >
                  {label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-3 text-sm">
              {user ? (
                <>
                  <span className="text-white/90">Hi, <span className="font-semibold">{user.name}</span></span>
                  <button onClick={logout} className="btn-gradient">Logout</button>
                </>
              ) : (
                <Link to="/login" className="btn-gradient">Login</Link>
              )}
            </div>
          </div>
        </header>
      </div>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Layout><ProtectedRoute><Search /></ProtectedRoute></Layout>} />
          <Route path="/wallet" element={<Layout><ProtectedRoute><Wallet /></ProtectedRoute></Layout>} />
          <Route path="/history" element={<Layout><ProtectedRoute><History /></ProtectedRoute></Layout>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
