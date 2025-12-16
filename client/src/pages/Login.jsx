import React, { useState } from 'react';
import { useAuth } from '../lib/auth.jsx';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  function fillDemo() {
    setIsRegister(false);
    setEmail('demo@example.com');
    setPassword('password123');
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        if (!name.trim()) {
          setError('Name is required');
          return;
        }
        await register(email, password, name);
      } else {
        await login(email, password);
      }
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.error || 'Authentication failed');
    }
  }

  return (
    <div className="max-w-4xl w-full mx-auto mt-10 px-4 page-fade">
      <div className="card p-0 overflow-hidden">
        {/* Mobile hero banner */}
        <div className="md:hidden bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-pink-500 px-4 py-4 text-white">
          <div className="text-xl font-bold">Welcome back</div>
          <p className="text-white/85 text-sm">Book, pay, and download tickets instantly.</p>
        </div>

        <div className="grid md:grid-cols-2">
          {/* Left hero panel (desktop) */}
          <div className="relative hidden md:block">
            <div className="h-full w-full bg-gradient-to-br from-indigo-500/80 via-fuchsia-500/70 to-pink-500/80 p-8 flex flex-col justify-end">
              <div className="absolute inset-0 opacity-60 pointer-events-none" style={{
                background:
                  'radial-gradient(600px 300px at 20% 10%, rgba(255,255,255,0.15), transparent 60%),\n' +
                  'radial-gradient(500px 250px at 90% 20%, rgba(255,255,255,0.12), transparent 60%),\n' +
                  'radial-gradient(700px 350px at 10% 90%, rgba(255,255,255,0.10), transparent 60%)'
              }} />
              <div className="relative text-white">
                <div className="text-3xl font-extrabold tracking-tight">Welcome back</div>
                <p className="text-white/85 mt-2">Sign in to explore flights, manage your wallet, and view your bookings.</p>
                <ul className="mt-4 space-y-1 text-sm text-white/90">
                  <li>• Smart surge pricing</li>
                  <li>• Instant PDF tickets</li>
                  <li>• Secure wallet payments</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div className="p-5 md:p-8">
            <h2 className="text-2xl font-semibold mb-1 text-white">{isRegister ? 'Create account' : 'Sign in'}</h2>
            <p className="text-white/70 mb-6 text-sm md:text-base">{isRegister ? 'Join us to book your next trip with ease.' : 'Welcome back! Please enter your details.'}</p>

            <div className="flex items-center justify-between mb-3 text-xs text-white/60">
              <span>{isRegister ? 'Create your account to get started.' : 'Sign in to continue booking.'}</span>
              <button type="button" className="text-pink-200 hover:text-white" onClick={fillDemo}>Use demo creds</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 slide-panel" key={isRegister ? 'register' : 'login'}>
              {isRegister && (
                <div className="float-group">
                  <span className="absolute left-3 top-2.5 text-white/60">👤</span>
                  <input
                    className="float-input pl-10"
                    placeholder=" "
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <label className="float-label">Name</label>
                </div>
              )}

              <div className="float-group">
                <span className="absolute left-3 top-2.5 text-white/60">✉️</span>
                <input
                  className="float-input pl-10"
                  type="email"
                  placeholder=" "
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <label className="float-label">Email</label>
              </div>

              <div className="float-group">
                <span className="absolute left-3 top-2.5 text-white/60">🔒</span>
                <input
                  className="float-input pl-10 pr-20"
                  type={showPassword ? 'text' : 'password'}
                  placeholder=" "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <label className="float-label">Password</label>
                <button
                  type="button"
                  className="absolute right-2 top-1.5 text-xs px-2 py-1 rounded bg-white/10 text-white/80 hover:text-white"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <p className="text-xs text-white/50 -mt-2">Use at least 8 characters.</p>

              {error && <p className="text-pink-300">{error}</p>}

              <button className="btn-gradient w-full py-2 rounded" type="submit">
                {isRegister ? 'Create account' : 'Sign in'}
              </button>
            </form>

            <button
              className="text-pink-300 hover:text-pink-200 text-sm mt-3"
              onClick={() => {
                setIsRegister(!isRegister);
                setError('');
              }}
            >
              {isRegister ? 'Already have an account? Sign in' : "Don't have an account? Create one"}
            </button>

            <div className="mt-6 text-xs text-white/60 flex flex-wrap gap-4">
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
