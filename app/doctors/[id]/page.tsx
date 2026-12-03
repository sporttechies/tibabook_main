'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, errorMessage, fmtTime, fmtDateTime, money, todayISO } from '@/lib/api';
import type { Doctor, Slot } from '@/lib/types';
import { useAuth } from '@/components/AuthProvider';

export default function BookDoctor() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [date, setDate] = useState(todayISO());
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => { api<Doctor>(`/doctors/${id}`).then(setDoctor).catch((e) => setError(errorMessage(e))); }, [id]);
  useEffect(() => {
    setSlots(null); setSlot(null);
    api<Slot[]>(`/doctors/${id}/slots?date=${date}`).then(setSlots).catch((e) => setError(errorMessage(e)));
  }, [id, date]);

  async function book() {
    setError(''); setBusy(true);
    try {
      await api('/appointments', { method: 'POST', body: { doctorId: id, date, startsAt: slot, reason } });
      router.push('/appointments?booked=1');
    } catch (e) {
      setError(errorMessage(e)); setBusy(false);
      api<Slot[]>(`/doctors/${id}/slots?date=${date}`).then(setSlots).catch(() => {}); setSlot(null);
    }
  }

  if (!doctor) return <div className="wrap">{error ? <p className="error">{error}</p> : <p className="muted">Loading…</p>}</div>;

  return (
    <div className="wrap" style={{ maxWidth: 720 }}>
      <Link href="/" className="muted">Back to doctors</Link>
      <div className="card" style={{ margin: '1rem 0' }}>
        <h1 style={{ fontSize: '2rem' }}>{doctor.name}</h1>
        <p className="muted">{doctor.specialty}</p>
        <p>{doctor.bio}</p>
        <strong>Consultation: {money(doctor.fee_cents)}</strong>
      </div>

      <div className="card">
        <h2>Choose a time</h2>
        <label htmlFor="date">Date</label>
        <input id="date" type="date" value={date} min={todayISO()} onChange={(e) => setDate(e.target.value)} style={{ maxWidth: 220 }} />

        {slots === null && <p className="muted">Loading times…</p>}
        {slots && slots.length === 0 && <p className="muted" style={{ marginTop: '1rem' }}>No open times on this date. Try another day.</p>}
        <div className="slots">
          {(slots || []).map((s) => (
            <button key={s.startsAt} className="slot" aria-pressed={slot === s.startsAt} onClick={() => setSlot(s.startsAt)}>{fmtTime(s.startsAt)}</button>
          ))}
        </div>

        {slot && (
          <>
            <label htmlFor="reason">Reason for visit (optional)</label>
            <textarea id="reason" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
            {error && <p className="error">{error}</p>}
            {user && user.role === 'patient' ? (
              <p><button className="btn" onClick={book} disabled={busy}>{busy ? 'Booking…' : `Book ${fmtDateTime(slot)}`}</button></p>
            ) : (
              <p className="muted">{user ? 'Only patient accounts can book appointments.' : <><Link href="/login">Sign in</Link> or <Link href="/register">create an account</Link> to book this time.</>}</p>
            )}
          </>
        )}
        {!slot && error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}
