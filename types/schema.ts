export type Role = "admin" | "patient" | "receptionist" | "doctor";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  clinicId?: number;
  clinicName?: string;
  clinicCode?: string;
  phone?: string;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Clinic {
  id: number;
  name: string;
  code: string;
  userCount: number;
  appointmentCount: number;
  queueCount: number;
}

export interface PatientInfo {
  name: string;
  phone?: string;
}

export interface Appointment {
  id: number;
  appointmentDate: string;
  timeSlot: string;
  status: "scheduled" | "queued" | "in_progress" | "done" | "cancelled";
  patientId: number;
  clinicId: number;
  createdAt: string;
  queueEntry?: QueueEntry;
}

export interface QueueEntry {
  id: number;
  tokenNumber: number;
  status: "waiting" | "in_progress" | "done" | "skipped";
  queueDate: string;
  appointmentId: number;
  appointment?: {
    patient?: PatientInfo;
  };
}

export interface DoctorQueueItem {
  id: number;
  tokenNumber: number;
  status: string;
  patientName: string;
  patientId: number;
  appointmentId: number;
}

export interface PrescriptionMedicine {
  name: string;
  dosage: string;
  duration: string;
}

export interface Prescription {
  id?: number;
  medicines: PrescriptionMedicine[];
  notes?: string;
  doctor?: User;
  appointment?: Appointment;
}

export interface Report {
  id?: number;
  diagnosis: string;
  testRecommended?: string;
  remarks?: string;
  doctor?: User;
  appointment?: Appointment;
}

export interface BookAppointmentRequest {
  appointmentDate: string;
  timeSlot: string;
}

export interface QueueUpdateRequest {
  status: "in-progress" | "done" | "skipped";
}

export interface AddPrescriptionRequest {
  medicines: PrescriptionMedicine[];
  notes?: string;
}

export interface AddReportRequest {
  diagnosis: string;
  testRecommended?: string;
  remarks?: string;
}

export interface AdminCreateUserRequest {
  name: string;
  email: string;
  password?: string;
  role: "receptionist" | "patient" | "doctor";
  phone?: string;
}
