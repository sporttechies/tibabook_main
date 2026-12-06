export interface Hospital { id: string; slug: string; name: string; town: string; address: string | null; phone: string | null; registration_fee_cents: number }
export interface Doctor {
  id: string; name: string; specialty: string; bio: string | null; fee_cents: number;
  hospital_id: string; hospital: string; town: string; slug: string;
}
export interface Slot { startsAt: string; minutes: number }
export type IdType = 'national_id' | 'birth_certificate' | 'passport';
export interface Booking {
  ref: string; status: string; starts_at: string; ends_at: string; patient_name: string; phone_masked: string | null;
  id_type: IdType | null; id_last4: string | null; doctor: string; specialty: string;
  hospital: string; town: string; address: string | null; hospital_phone: string | null;
}
