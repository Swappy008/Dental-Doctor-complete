// ─── Appointment ─────────────────────────────────────────────
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  name: string;
  mobile: string;
  date: string;
  treatment: string;
  message: string;
  status: AppointmentStatus;
  doctorNotes: string;
  createdAt: string;
  updatedAt: string;
  isEmergency?: boolean;
}

// ─── Admin / Doctor ──────────────────────────────────────────
export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'doctor';
}

// ─── Dashboard stats ─────────────────────────────────────────
export interface DashboardStats {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  todayCount: number;
}

// ─── Chart data ──────────────────────────────────────────────
export interface ChartDataPoint {
  label: string;
  appointments: number;
  completed: number;
}
