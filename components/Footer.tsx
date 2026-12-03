'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { Clinic } from '@/lib/types';

export default function Footer() {
  const [c, setC] = useState<Clinic | null>(null);
  useEffect(() => { api<Clinic | null>('/clinic').then(setC).catch(() => {}); }, []);
  return (
    <footer className="footer">
      <div className="footer-in">
        <strong>{c?.name || 'TibaBook'}</strong>
        <span className="muted">{[c?.address, c?.city, c?.phone].filter(Boolean).join(' · ')}</span>
        <span className="muted">© {new Date().getFullYear()} TibaBook</span>
      </div>
    </footer>
  );
}
