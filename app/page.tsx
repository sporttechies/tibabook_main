'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, errorMessage, HOSPITAL_URL, money } from '@/lib/api';
import type { Hospital } from '@/lib/types';

export default function Home() {
  const [q, setQ] = useState('');
  const [hospitals, setHospitals] = useState<Hospital[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const t = setTimeout(() => {
      api<Hospital[]>('/hospitals' + (q ? `?q=${encodeURIComponent(q)}` : '')).then(setHospitals).catch((e) => setError(errorMessage(e)));
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Book a hospital appointment in minutes.</h1>
            <p className="lead">Choose your hospital and doctor, pick a time and you are booked. No queues, no phone calls.</p>
            <div className="search">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by hospital or town" aria-label="Search hospitals" />
            </div>
          </div>
          <div className="hero-art" aria-hidden="true"><span className="leaf" /><span className="dot" /></div>
        </div>
      </section>

      <div className="wrap">
        <h2 className="section-title">Hospitals</h2>
        {error && <p className="error">{error}</p>}
        {hospitals && hospitals.length === 0 && <p className="muted">No hospitals match your search yet.</p>}
        <div className="grid">
          {(hospitals || []).map((h) => (
            <article key={h.id} className="card doctor">
              <h3>{h.name}</h3>
              <span className="tag">{h.town}</span>
              <p className="bio">{h.address || ''}</p>
              <div className="row">
                <div><span className="muted">Registration fee</span><br /><strong>{money(h.registration_fee_cents)}</strong></div>
                <Link href={`/h/${h.slug}`} className="btn teal small">View doctors</Link>
              </div>
            </article>
          ))}
        </div>
        <p className="muted" style={{ marginTop: '2rem' }}>Are you a hospital? <a href={`${HOSPITAL_URL}/register`}>Register your hospital</a></p>
      </div>
    </>
  );
}
