'use client';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, errorMessage } from '@/lib/api';
import type { AuthResponse } from '@/lib/types';
import { useAuth } from '@/components/AuthProvider';
import GoogleButton from '@/components/GoogleButton';

export default function Register() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const set = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    try { signIn(await api<AuthResponse>('/auth/register', { method: 'POST', body: f })); router.push('/'); }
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
        <h1>Create your account</h1>
        <GoogleButton onCredential={google} text="signup_with" />
        <p className="or"><span>or sign up with email</span></p>
        <form onSubmit={submit}>
          <label htmlFor="name">Full name</label>
          <input id="name" required autoComplete="name" value={f.name} onChange={set('name')} />
          <label htmlFor="email">Email</label>
          <input id="email" type="email" required autoComplete="email" value={f.email} onChange={set('email')} />
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} />
          <label htmlFor="password">Password (8+ characters)</label>
          <input id="password" type="password" minLength={8} required autoComplete="new-password" value={f.password} onChange={set('password')} />
          {error && <p className="error">{error}</p>}
          <p><button className="btn block" type="submit">Create account</button></p>
        </form>
      </div>
      <p className="muted center">Already registered? <Link href="/login">Sign in</Link></p>
    </div>
  );
}
