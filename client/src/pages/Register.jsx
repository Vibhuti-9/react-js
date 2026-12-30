import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();
  const submit = (event) => {
    event.preventDefault();
    login({ token: 'demo-token', user: { id: 'demo', name: form.name, email: form.email, role: 'customer' } });
    navigate('/');
  };
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">Join Threadly</p><h1>Create account</h1><input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /><input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /><input required minLength="6" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /><button className="btn-primary-custom">Create account</button><p>Already have an account? <Link to="/login">Sign in</Link></p></form></main>;
}