'use client';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, fmtDateTime } from '@/lib/api';
import { useAuth } from '@/components/AuthProvider';

const LABEL = { booked: 'Booked', completed: 'Completed', cancelled: 'Cancelled', no_show: 'No show' };

function Appointments() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const justBooked = useSearchParams().get('booked');
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const isDoctor = user?.role === 'doctor';

  const load = useCallback(() => {
    if (!user) return;
    api(isDoctor ? '/appointments/doctor' : '/appointments/mine').then(setItems).catch((e) => setError(e.message));
  }, [user, isDoctor]);

  useEffect(() => { if (ready && !user) router.replace('/login'); }, [ready, user, router]);
  useEffect(() => { load(); }, [load]);

  async function act(id, path, body) {
    setError('');
    try { await api(`/appointments/${id}/${path}`, { method: 'PATCH', body }); load(); }
    catch (e) { setError(e.message); }
  }

  if (!user) return <div className="wrap"><p className="muted">Loading…</p></div>;

  return (
    <div className="wrap" style={{ maxWidth: 760 }}>
      <h1 style={{ fontSize: '2rem' }}>{isDoctor ? 'My schedule' : 'My appointments'}</h1>
      {justBooked && <p className="ok">Your appointment is booked.</p>}
      {error && <p className="error">{error}</p>}
      {items && items.length === 0 && (
        <p className="muted">{isDoctor ? 'No appointments yet.' : <>You have no appointments. <Link href="/">Find a doctor</Link></>}</p>
      )}
      <div className="list">
        {(items || []).map((a) => (
          <article className="card" key={a.id}>
            <div className="row">
              <h3>{fmtDateTime(a.starts_at)}</h3>
              <span className={`status ${a.status}`}>{LABEL[a.status]}</span>
            </div>
            <p className="muted">
              {isDoctor ? `${a.patient_name}${a.patient_phone ? ` · ${a.patient_phone}` : ''}` : `${a.doctor_name} · ${a.specialty}`}
            </p>
            {a.reason && <p>{a.reason}</p>}
            {a.status === 'booked' && (
              <div className="actions">
                {isDoctor ? (
                  <>
                    <button className="btn teal small" onClick={() => act(a.id, 'status', { status: 'completed' })}>Mark completed</button>
                    <button className="btn ghost small" onClick={() => act(a.id, 'status', { status: 'no_show' })}>No show</button>
                    <button className="btn ghost small" onClick={() => act(a.id, 'status', { status: 'cancelled' })}>Cancel</button>
                  </>
                ) : new Date(a.starts_at) > new Date() && (
                  <button className="btn ghost small" onClick={() => act(a.id, 'cancel')}>Cancel appointment</button>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Page() { return <Suspense><Appointments /></Suspense>; }
