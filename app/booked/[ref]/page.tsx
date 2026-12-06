'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api, errorMessage, fmtDateTime, ID_LABEL } from '@/lib/api';
import type { Booking } from '@/lib/types';

export default function Booked() {
  const { ref } = useParams<{ ref: string }>();
  const [b, setB] = useState<Booking | null>(null);
  const [error, setError] = useState('');
  useEffect(() => { api<Booking>(`/bookings/${ref}`).then(setB).catch((e) => setError(errorMessage(e))); }, [ref]);

  if (error) return <div className="wrap"><p className="error">{error}</p><Link href="/">Back to hospitals</Link></div>;
  if (!b) return <div className="wrap"><p className="muted">Loading…</p></div>;

  const row = (k: string, v: string | null) => v ? <div className="kv"><dt>{k}</dt><dd>{v}</dd></div> : null;
  return (
    <div className="wrap" style={{ maxWidth: 620 }}>
      <p className="ok">Your appointment is booked.</p>
      <div className="card">
        <div className="row"><h1 style={{ fontSize: '1.8rem', margin: 0 }}>{b.ref}</h1><span className="status">{b.status === 'booked' ? 'Booked' : b.status}</span></div>
        <p className="muted">Keep this reference. Show it at the hospital reception.</p>
        <dl className="kvs">
          {row('When', fmtDateTime(b.starts_at))}
          {row('Doctor', `${b.doctor} (${b.specialty})`)}
          {row('Hospital', `${b.hospital}, ${b.town}`)}
          {row('Address', b.address)}
          {row('Hospital phone', b.hospital_phone)}
          {row('Patient', b.patient_name)}
          {row('Phone', b.phone_masked)}
          {row('ID', b.id_type && b.id_last4 ? `${ID_LABEL[b.id_type]} ending ${b.id_last4}` : null)}
        </dl>
        <div className="actions"><button className="btn ghost small" onClick={() => window.print()}>Print</button><Link href="/" className="btn ghost small">Back to hospitals</Link></div>
      </div>
    </div>
  );
}
