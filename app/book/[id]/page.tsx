'use client';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, errorMessage, fmtDateTime, fmtTime, ID_LABEL, money, todayISO } from '@/lib/api';
import type { Doctor, IdType, Slot } from '@/lib/types';

const CONSENT = 'I agree that my records are used only for hospital appointment booking.';
const EMPTY = { patientName: '', phone: '', idType: 'national_id' as IdType, idNumber: '', email: '', reason: '' };

export default function Book() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [date, setDate] = useState(todayISO());
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [f, setF] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof EMPTY) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  useEffect(() => { api<Doctor>(`/doctors/${id}`).then(setDoctor).catch((e) => setError(errorMessage(e))); }, [id]);
  const loadSlots = () => api<Slot[]>(`/doctors/${id}/slots?date=${date}`).then(setSlots).catch((e) => setError(errorMessage(e)));
  useEffect(() => { setSlots(null); setSlot(null); loadSlots(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [id, date]);

  async function submit(e: FormEvent) {
    e.preventDefault(); if (!slot) return;
    setError(''); setBusy(true);
    try {
      const r = await api<{ ref: string }>('/bookings', { method: 'POST', body: { doctorId: id, date, startsAt: slot, ...f, consent } });
      router.push(`/booked/${r.ref}`);
    } catch (err) {
      setError(errorMessage(err)); setBusy(false); setSlot(null); loadSlots();
    }
  }

  if (!doctor) return <div className="wrap">{error ? <p className="error">{error}</p> : <p className="muted">Loading…</p>}</div>;

  return (
    <div className="wrap" style={{ maxWidth: 720 }}>
      <Link href={`/h/${doctor.slug}`} className="muted">Back to {doctor.hospital}</Link>
      <div className="card" style={{ margin: '1rem 0' }}>
        <h1 style={{ fontSize: '2rem' }}>{doctor.name}</h1>
        <p className="muted">{doctor.specialty} · {doctor.hospital}, {doctor.town}</p>
        <p>{doctor.bio}</p>
        <strong>Consultation: {money(doctor.fee_cents)}</strong>
      </div>

      <div className="card">
        <h2>1. Choose a time</h2>
        <label htmlFor="date">Date</label>
        <input id="date" type="date" value={date} min={todayISO()} onChange={(e) => setDate(e.target.value)} style={{ maxWidth: 220 }} />
        {slots === null && <p className="muted">Loading times…</p>}
        {slots && slots.length === 0 && <p className="muted" style={{ marginTop: '1rem' }}>No open times on this date. Try another day.</p>}
        <div className="slots">
          {(slots || []).map((s) => (
            <button key={s.startsAt} type="button" className="slot" aria-pressed={slot === s.startsAt} onClick={() => setSlot(s.startsAt)}>{fmtTime(s.startsAt)}</button>
          ))}
        </div>
      </div>

      {slot && (
        <form className="card" style={{ marginTop: '1rem' }} onSubmit={submit}>
          <h2>2. Patient details</h2>
          <p className="muted">Appointment: <strong>{fmtDateTime(slot)}</strong></p>
          <div className="form-grid">
            <div><label htmlFor="pn">Patient name</label><input id="pn" required autoComplete="name" value={f.patientName} onChange={set('patientName')} /></div>
            <div><label htmlFor="ph">Phone number</label><input id="ph" type="tel" required autoComplete="tel" placeholder="0712 345 678" value={f.phone} onChange={set('phone')} /></div>
            <div>
              <label htmlFor="it">ID type</label>
              <select id="it" value={f.idType} onChange={set('idType')}>
                {(Object.keys(ID_LABEL) as IdType[]).map((k) => <option key={k} value={k}>{ID_LABEL[k]}</option>)}
              </select>
            </div>
            <div><label htmlFor="in">ID / certificate / passport number</label><input id="in" required autoComplete="off" value={f.idNumber} onChange={set('idNumber')} /></div>
          </div>
          <p className="muted" style={{ marginTop: '.5rem' }}>After booking, only the last 4 characters of this number are ever shown.</p>
          <label htmlFor="em">Email (optional, for a confirmation email)</label>
          <input id="em" type="email" autoComplete="email" value={f.email} onChange={set('email')} />
          <label htmlFor="rs">Reason for visit (optional)</label>
          <textarea id="rs" rows={2} value={f.reason} onChange={set('reason')} />
          <label className="consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required /><span>{CONSENT}</span></label>
          {error && <p className="error">{error}</p>}
          <p><button className="btn block" type="submit" disabled={busy || !consent}>{busy ? 'Booking…' : 'Book appointment'}</button></p>
        </form>
      )}
      {!slot && error && <p className="error">{error}</p>}
    </div>
  );
}
