export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  medicalHistory: string[];
  createdAt: Date;
}

export interface Symptom {
  id: string;
  userId: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  images?: string[];
  voiceNote?: string;
  timestamp: Date;
  images?: string[];
  aiAnalysis?: AIAnalysis;
  tags: string[];
  triggers?: string[];
}

export interface AIAnalysis {
  condition: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  urgency: 'routine' | 'urgent' | 'emergency';
  recommendations: string[];
  specialistType?: string;
  redFlags: string[];
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  availability: TimeSlot[];
  location: string;
  consultationFee: number;
  image: string;
}

export interface TimeSlot {
  date: string;
  time: string;
  available: boolean;
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  date: string;
  time: string;
  symptomId: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  type: 'video' | 'in-person';
}

export interface HealthPattern {
  symptomType: string;
  frequency: number;
  triggers: string[];
  timePattern: string;
  severity: number;
  trend: 'improving' | 'stable' | 'worsening';
}