'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from './AuthProvider';

export default function Nav() {
  const { user, signOut } = useAuth();
  return (
    <header className="nav">
      <Link href="/" className="brand">
        <Image src="/logo.jpg" alt="" width={44} height={44} priority />
        <span>TibaBook</span>
      </Link>
      <nav>
        {user ? (
          <>
            <Link href="/appointments">{user.role === 'doctor' ? 'My schedule' : 'My appointments'}</Link>
            <button className="link" onClick={signOut}>Sign out</button>
          </>
        ) : (
          <>
            <Link href="/login">Sign in</Link>
            <Link href="/register" className="btn small">Create account</Link>
          </>
        )}
      </nav>
    </header>
  );
}
