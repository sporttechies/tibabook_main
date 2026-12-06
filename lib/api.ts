const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
export const TZ = process.env.NEXT_PUBLIC_TZ || 'Africa/Nairobi';
const CUR = process.env.NEXT_PUBLIC_CURRENCY || 'KES';
export const HOSPITAL_URL = process.env.NEXT_PUBLIC_HOSPITAL_URL || 'https://hospital.tibabook.com';

interface Options { method?: 'GET' | 'POST'; body?: unknown }

export async function api<T = unknown>(path: string, { method = 'GET', body }: Options = {}): Promise<T> {
  const res = await fetch(API + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || 'Something went wrong.');
  return data as T;
}

export const errorMessage = (e: unknown): string => (e instanceof Error ? e.message : 'Something went wrong.');
export const money = (cents: number) => new Intl.NumberFormat('en-KE', { style: 'currency', currency: CUR, maximumFractionDigits: 0 }).format(cents / 100);
export const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
export const fmtDateTime = (iso: string) => new Date(iso).toLocaleString('en-GB', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
export const todayISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
export const ID_LABEL = { national_id: 'National ID', birth_certificate: 'Birth certificate', passport: 'Passport' } as const;
