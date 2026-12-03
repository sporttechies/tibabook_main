'use client';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, errorMessage, fmtDateTime } from '@/lib/api';
import type { Appointment } from '@/lib/types';
import { useAuth } from '@/components/AuthProvider';

const LABEL = { booked: 'Booked', completed: 'Completed', cancelled: 'Cancelled', no_show: 'No show' } as const;

function Appointments() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const justBooked = useSearchParams().get('booked');
  const [items, setItems] = useState<Appointment[] | null>(null);
  const [error, setError] = useState('');
  const isPatient = user?.role === 'patient';

  const load = useCallback(() => {
    if (!isPatient) return;
    api<Appointment[]>('/appointments/mine').then(setItems).catch((e) => setError(errorMessage(e)));
  }, [isPatient]);

  useEffect(() => { if (ready && !user) router.replace('/login'); }, [ready, user, router]);
  useEffect(() => { load(); }, [load]);

  async function cancel(id: string) {
    setError('');
    try { await api(`/appointments/${id}/cancel`, { method: 'PATCH' }); load(); }
    catch (e) { setError(errorMessage(e)); }
  }

  if (!user) return <div className="wrap"><p className="muted">Loading…</p></div>;
  if (!isPatient) return <div className="wrap"><p>Doctors and admins manage appointments in the dashboard.</p></div>;

  return (
    <div className="wrap" style={{ maxWidth: 760 }}>
      <h1 style={{ fontSize: '2rem' }}>My appointments</h1>
      {justBooked && <p className="ok">Your appointment is booked. We sent a confirmation to your email.</p>}
      {error && <p className="error">{error}</p>}
      {items && items.length === 0 && <p className="muted">You have no appointments. <Link href="/">Find a doctor</Link></p>}
      <div className="list">
        {(items || []).map((a) => (
          <article className="card" key={a.id}>
            <div className="row">
              <h3>{fmtDateTime(a.starts_at)}</h3>
              <span className={`status ${a.status}`}>{LABEL[a.status]}</span>
            </div>
            <p className="muted">{a.doctor_name} · {a.specialty}</p>
            {a.reason && <p>{a.reason}</p>}
            {a.status === 'booked' && new Date(a.starts_at) > new Date() && (
              <div className="actions">
                <button className="btn ghost small" onClick={() => cancel(a.id)}>Cancel appointment</button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Page() { return <Suspense><Appointments /></Suspense>; }
