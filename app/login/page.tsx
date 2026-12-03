'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, errorMessage } from '@/lib/api';
import type { AuthResponse } from '@/lib/types';
import { useAuth } from '@/components/AuthProvider';
import GoogleButton from '@/components/GoogleButton';

export default function Login() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [f, setF] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    try { signIn(await api<AuthResponse>('/auth/login', { method: 'POST', body: f })); router.push('/'); }
    catch (err) { setError(errorMessage(err)); }
  }
  async function google(credential: string) {
    setError('');
    try { signIn(await api<AuthResponse>('/auth/google', { method: 'POST', body: { credential } })); router.push('/'); }
    catch (err) { setError(errorMessage(err)); }
  }

  return (
    <div className="wrap narrow">
      <div className="card auth">
        <h1>Sign in</h1>
        <GoogleButton onCredential={google} text="signin_with" />
        <p className="or"><span>or use your email</span></p>
        <form onSubmit={submit}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" required autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" required autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
          {error && <p className="error">{error}</p>}
          <p><button className="btn block" type="submit">Sign in</button></p>
        </form>
      </div>
      <p className="muted center">New to TibaBook? <Link href="/register">Create an account</Link></p>
    </div>
  );
}
