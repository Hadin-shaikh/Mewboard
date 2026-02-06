export type TaskType = 'routine' | 'medicine' | 'cognitive';

export interface Task {
  id: string;
  type: TaskType;
  title: string;
  description?: string;
  schedule?: string; // e.g., "09:00", "14:00"
  completed: boolean;
  createdAt: string;
}

export interface PatientProfile {
  name: string;
  age: number;
  familyMemberCount: number;
  biography: string;
  emergencyNumber: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  role: 'caregiver' | 'patient'; // Designate as caregiver or patient
  photoUrl?: string;
}

export interface TaskCompletion {
  date: string; // YYYY-MM-DD
  taskId: string;
  completedAt: string; // ISO timestamp
}

export interface CaregiverSettings {
  pin: string;
  lastLogin?: string;
}

export interface AppSettings {
  photoRotationInterval: number; // seconds
  flashcardFrequency: number; // days
  lastFlashcardDate?: string;
}

export interface Location {
  latitude: number;
  longitude: number;
  timestamp: string;
}