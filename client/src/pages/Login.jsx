import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  // Demo login keeps the storefront usable without a backend.
  const demoSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login({ token: 'demo-token', user: { id: 'demo', name: form.email.split('@')[0] || 'Customer', email: form.email, role: form.email.includes('admin') ? 'admin' : 'customer' } });
      navigate('/');
    }, 400);
  };
  return <main className="auth-page"><form className="auth-card" onSubmit={demoSubmit}><p className="eyebrow">Welcome back</p><h1>Sign in</h1>{error && <p className="text-danger">{error}</p>}<input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /><input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /><button className="btn-primary-custom" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button><p>New here? <Link to="/register">Create an account</Link></p></form></main>;
}