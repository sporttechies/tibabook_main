'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { api } from '@/lib/api';
import type { AuthResponse, User } from '@/lib/types';

interface AuthCtx { user: User | null; ready: boolean; signIn: (r: AuthResponse) => void; signOut: () => void }
const Ctx = createContext<AuthCtx | null>(null);

export function useAuth(): AuthCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth must be used inside AuthProvider');
  return c;
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('tb_token')) { setReady(true); return; }
    api<User>('/auth/me').then(setUser).catch(() => localStorage.removeItem('tb_token')).finally(() => setReady(true));
  }, []);

  const signIn = ({ token, user }: AuthResponse) => { localStorage.setItem('tb_token', token); setUser(user); };
  const signOut = () => { localStorage.removeItem('tb_token'); setUser(null); };

  return <Ctx.Provider value={{ user, ready, signIn, signOut }}>{children}</Ctx.Provider>;
}
