'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { useAuth } from '@/components/AuthProvider';

export default function Login() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [f, setF] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault(); setError('');
    try { signIn(await api('/auth/login', { method: 'POST', body: f })); router.push('/appointments'); }
    catch (err) { setError(err.message); }
  }

  return (
    <div className="wrap narrow">
      <h1 style={{ fontSize: '2rem' }}>Sign in</h1>
      <form onSubmit={submit}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        {error && <p className="error">{error}</p>}
        <p><button className="btn" type="submit">Sign in</button></p>
      </form>
      <p className="muted">New to TibaBook? <Link href="/register">Create an account</Link></p>
    </div>
  );
}
