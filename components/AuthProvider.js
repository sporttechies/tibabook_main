'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '@/lib/api';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('tb_token')) { setReady(true); return; }
    api('/auth/me').then(setUser).catch(() => localStorage.removeItem('tb_token')).finally(() => setReady(true));
  }, []);

  const signIn = ({ token, user }) => { localStorage.setItem('tb_token', token); setUser(user); };
  const signOut = () => { localStorage.removeItem('tb_token'); setUser(null); };

  return <Ctx.Provider value={{ user, ready, signIn, signOut }}>{children}</Ctx.Provider>;
}
