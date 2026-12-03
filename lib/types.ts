export type Role = 'patient' | 'doctor' | 'admin';
export interface User { id: string; name: string; email: string; role: Role }
export interface AuthResponse { token: string; user: User }
export interface Doctor { id: string; name: string; specialty: string; bio: string | null; fee_cents: number }
export interface Slot { startsAt: string; minutes: number }
export type Status = 'booked' | 'completed' | 'cancelled' | 'no_show';
export interface Appointment {
  id: string; starts_at: string; ends_at: string; status: Status; reason: string | null;
  doctor_name: string; specialty: string; patient_name: string; patient_phone: string | null;
}
export interface Clinic { name: string; address: string | null; city: string | null; phone: string | null }
