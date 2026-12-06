'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api, errorMessage, money } from '@/lib/api';
import type { Doctor, Hospital } from '@/lib/types';

const initials = (n: string) => n.replace('Dr. ', '').split(' ').map((x) => x[0]).join('').slice(0, 2);

export default function HospitalPage() {
  const { slug } = useParams<{ slug: string }>();
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [doctors, setDoctors] = useState<Doctor[] | null>(null);
  const [specialty, setSpecialty] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api<Hospital>(`/hospitals/${slug}`).then(setHospital).catch((e) => setError(errorMessage(e)));
    api<Doctor[]>(`/doctors?hospital=${slug}`).then(setDoctors).catch((e) => setError(errorMessage(e)));
  }, [slug]);

  if (error && !hospital) return <div className="wrap"><p className="error">{error}</p><Link href="/">All hospitals</Link></div>;
  if (!hospital) return <div className="wrap"><p className="muted">Loading…</p></div>;

  const specialties = Array.from(new Set((doctors || []).map((d) => d.specialty)));
  const shown = (doctors || []).filter((d) => !specialty || d.specialty === specialty);

  return (
    <div className="wrap">
      <Link href="/" className="muted">All hospitals</Link>
      <div className="card" style={{ margin: '1rem 0 2rem' }}>
        <h1 style={{ fontSize: '2.2rem' }}>{hospital.name}</h1>
        <p className="muted">{[hospital.address, hospital.town].filter(Boolean).join(', ')}{hospital.phone ? ` · ${hospital.phone}` : ''}</p>
        <p><strong>Registration fee: {money(hospital.registration_fee_cents)}</strong></p>
      </div>
      <h2 className="section-title">Choose a doctor</h2>
      <div className="chips" role="group" aria-label="Filter by specialty">
        <button className="chip" aria-pressed={!specialty} onClick={() => setSpecialty('')}>All</button>
        {specialties.map((s) => <button key={s} className="chip" aria-pressed={specialty === s} onClick={() => setSpecialty(s)}>{s}</button>)}
      </div>
      {doctors && doctors.length === 0 && <p className="muted">This hospital has not listed any doctors yet.</p>}
      <div className="grid">
        {shown.map((d) => (
          <article key={d.id} className="card doctor">
            <div className="avatar">{initials(d.name)}</div>
            <h3>{d.name}</h3>
            <span className="tag">{d.specialty}</span>
            <p className="bio">{d.bio}</p>
            <div className="row">
              <div><span className="muted">Consultation</span><br /><strong>{money(d.fee_cents)}</strong></div>
              <Link href={`/book/${d.id}`} className="btn teal small">Book appointment</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
