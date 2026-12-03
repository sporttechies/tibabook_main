'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, errorMessage, money } from '@/lib/api';
import type { Doctor } from '@/lib/types';

const initials = (n: string) => n.replace('Dr. ', '').split(' ').map((x) => x[0]).join('').slice(0, 2);

export default function Home() {
  const [q, setQ] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [doctors, setDoctors] = useState<Doctor[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => { api<string[]>('/doctors/specialties').then(setSpecialties).catch(() => {}); }, []);
  useEffect(() => {
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      if (q) p.set('q', q);
      if (specialty) p.set('specialty', specialty);
      api<Doctor[]>('/doctors?' + p).then(setDoctors).catch((e) => setError(errorMessage(e)));
    }, 250);
    return () => clearTimeout(t);
  }, [q, specialty]);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>See a doctor without the waiting room.</h1>
            <p className="lead">Pick a doctor, choose a time that suits you and confirm your appointment in under a minute.</p>
            <div className="search">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by doctor or specialty" aria-label="Search doctors" />
            </div>
          </div>
          <div className="hero-art" aria-hidden="true"><span className="leaf" /><span className="dot" /></div>
        </div>
      </section>

      <div className="wrap">
        <h2 className="section-title">Our doctors</h2>
        <div className="chips" role="group" aria-label="Filter by specialty">
          <button className="chip" aria-pressed={!specialty} onClick={() => setSpecialty('')}>All</button>
          {specialties.map((s) => (
            <button key={s} className="chip" aria-pressed={specialty === s} onClick={() => setSpecialty(s)}>{s}</button>
          ))}
        </div>
        {error && <p className="error">{error}</p>}
        {doctors && doctors.length === 0 && <p className="muted">No doctors match your search. Try a different name or specialty.</p>}
        <div className="grid">
          {(doctors || []).map((d) => (
            <article key={d.id} className="card doctor">
              <div className="avatar">{initials(d.name)}</div>
              <h3>{d.name}</h3>
              <span className="tag">{d.specialty}</span>
              <p className="bio">{d.bio}</p>
              <div className="row">
                <div><span className="muted">Consultation</span><br /><strong>{money(d.fee_cents)}</strong></div>
                <Link href={`/doctors/${d.id}`} className="btn teal small">Book appointment</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
