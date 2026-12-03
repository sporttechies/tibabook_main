'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { useAuth } from '@/components/AuthProvider';

export default function Register() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setError('');
    try { signIn(await api('/auth/register', { method: 'POST', body: f })); router.push('/'); }
    catch (err) { setError(err.message); }
  }

  return (
    <div className="wrap narrow">
      <h1 style={{ fontSize: '2rem' }}>Create your account</h1>
      <form onSubmit={submit}>
        <label htmlFor="name">Full name</label>
        <input id="name" required value={f.name} onChange={set('name')} />
        <label htmlFor="email">Email</label>
        <input id="email" type="email" required value={f.email} onChange={set('email')} />
        <label htmlFor="phone">Phone</label>
        <input id="phone" type="tel" value={f.phone} onChange={set('phone')} />
        <label htmlFor="password">Password (8+ characters)</label>
        <input id="password" type="password" minLength={8} required value={f.password} onChange={set('password')} />
        {error && <p className="error">{error}</p>}
        <p><button className="btn" type="submit">Create account</button></p>
      </form>
      <p className="muted">Already registered? <Link href="/login">Sign in</Link></p>
    </div>
  );
}
