'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from './AuthProvider';

const DASHBOARD = process.env.NEXT_PUBLIC_DASHBOARD_URL;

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
            {user.role === 'patient'
              ? <Link href="/appointments">My appointments</Link>
              : DASHBOARD && <a href={DASHBOARD}>Open dashboard</a>}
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
