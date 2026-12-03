'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, money } from '@/lib/api';

export default function Home() {
  const [q, setQ] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [specialties, setSpecialties] = useState([]);
  const [doctors, setDoctors] = useState(null);
  const [clinic, setClinic] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { api('/clinic').then(setClinic).catch(() => {}); }, []);
  useEffect(() => { api('/doctors/specialties').then(setSpecialties).catch(() => {}); }, []);
  useEffect(() => {
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      if (q) p.set('q', q);
      if (specialty) p.set('specialty', specialty);
      api('/doctors?' + p).then(setDoctors).catch((e) => setError(e.message));
    }, 250);
    return () => clearTimeout(t);
  }, [q, specialty]);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>See a doctor without the waiting room.</h1>
          <p>Pick a doctor, choose a time that suits you and confirm your appointment in under a minute.</p>
          <div className="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by doctor or specialty" aria-label="Search doctors" />
          </div>
          {clinic && <p style={{ marginTop: '1rem', fontSize: '.95rem' }}>{clinic.name}{clinic.address ? ` · ${clinic.address}` : ''}{clinic.city ? `, ${clinic.city}` : ''}{clinic.phone ? ` · ${clinic.phone}` : ''}</p>}
        </div>
      </section>

      <div className="wrap">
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
            <article key={d.id} className="card">
              <div className="avatar">{d.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('').slice(0, 2)}</div>
              <h3>{d.name}</h3>
              <p className="muted">{d.specialty}</p>
              <p>{d.bio}</p>
              <div className="row">
                <strong>{money(d.fee_cents)}</strong>
                <Link href={`/doctors/${d.id}`} className="btn teal small">Book appointment</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
