import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { adminApi } from '../lib/api';

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== 'false';

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const { data } = await adminApi.login(credentials);
      login(data.token, data.user);
      navigate('/admin', { replace: true });
    } catch {
      setError(DEMO_MODE
        ? 'Invalid demo username or password.'
        : 'Login failed. Check your credentials and database connection.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="section flex min-h-[70vh] items-center justify-center">
        <form onSubmit={handleSubmit} className="glass-card w-full max-w-md">
          <h1 className="serif mb-6 text-center text-3xl font-bold text-brown">Admin login</h1>
          {DEMO_MODE && (
            <p className="mb-4 rounded-xl bg-gold/10 p-3 text-sm text-brown">
              Local demo login: <strong>admin</strong> / <strong>admin1234</strong>. Cakes and uploaded images are saved in this browser.
            </p>
          )}
          {error && <p role="alert" className="mb-4 rounded-xl bg-pink/30 p-3 text-sm text-pink-800">{error}</p>}
          <label htmlFor="username">Username</label>
          <input
            id="username"
            autoComplete="username"
            value={credentials.username}
            onChange={(event) => setCredentials({ ...credentials, username: event.target.value })}
            required
          />
          <label htmlFor="password" className="mt-4">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={credentials.password}
            onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
            required
          />
          <button type="submit" disabled={submitting} className="gold-btn mt-6 w-full">
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
          <p className="mt-5 text-center text-sm text-brown/60">
            <Link to="/" className="underline hover:text-gold">Return to the storefront</Link>
            <span className="mx-2 text-brown/30">|</span>
            <a
              href={window.location.origin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gold"
            >
              Live Netlify site
            </a>
          </p>
        </form>
      </main>
      <Footer />
    </>
  );
}