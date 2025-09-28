import { Doctor, Appointment } from '../types';

// Free doctor data - in a real app, this could come from a free medical directory API
export const freeDoctorDatabase: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Aditya Verma',
    specialty: 'Cardiologist',
    experience: 16,
    rating: 4.0,
    location: 'Beliaghata, Kolkata',
    consultationFee: 1100,
    image: '/doc1.jpeg',

    availability: [
      { date: '2025-01-10', time: '09:00', available: true },
      { date: '2025-01-10', time: '11:00', available: true },
      { date: '2025-01-11', time: '14:00', available: true },
      { date: '2025-01-12', time: '10:00', available: true },
    ]
  },
  {
    id: '2',
    name: 'Dr. Tridib Chowdhury',
    specialty: 'Neurologist',
    experience: 23,
    rating: 4.1,
    location: 'Mukundapur, Kolkata',
    consultationFee: 1200,
    image: '/doc2.png',

    availability: [
      { date: '2025-01-10', time: '10:00', available: true },
      { date: '2025-01-11', time: '15:00', available: true },
      { date: '2025-01-12', time: '09:00', available: true },
      { date: '2025-01-13', time: '11:00', available: true },
    ]
  },
  {
    id: '3',
    name: 'Dr. Debatri Datta',
    specialty: 'Dermatologist',
    experience: 10,
    rating: 5.0,
    location: 'Salt Lake, Kolkata',
    consultationFee: 900,
    image: '/doc3.jpg',

    availability: [
      { date: '2025-01-10', time: '13:00', available: true },
      { date: '2025-01-11', time: '10:00', available: true },
      { date: '2025-01-11', time: '16:00', available: true },
      { date: '2025-01-12', time: '14:00', available: true },
    ]
  },
  {
    id: '4',
    name: 'Dr. Sandip Rungta',
    specialty: 'General Practitioner',
    experience: 25,
    rating: 5.0,
    location: 'Beadon Street, Kolkata',
    consultationFee: 700,
    image: '/doc4.webp',

    availability: [
      { date: '2025-01-10', time: '08:00', available: true },
      { date: '2025-01-10', time: '12:00', available: true },
      { date: '2025-01-11', time: '09:00', available: true },
      { date: '2025-01-12', time: '15:00', available: true },
    ]
  },
  {
    id: '5',
    name: 'Dr. Suranjan Mukherjee',
    specialty: 'Pulmonologist',
    experience: 33,
    rating: 4.5,
    location: 'Dhakuria, Kolkata',
    consultationFee: 1500,
    image: '/doc5.png',

    availability: [
      { date: '2025-01-11', time: '11:00', available: true },
      { date: '2025-01-11', time: '13:00', available: true },
      { date: '2025-01-12', time: '16:00', available: true },
      { date: '2025-01-13', time: '09:00', available: true },
    ]
  },
  {
    id: '6',
    name: 'Dr. Sanjoy Basu',
    specialty: 'Gastroenterologist',
    experience: 24,
    rating: 4.0,
    location: 'Mukundapur, Kolkata',
    consultationFee: 1200,
    image: '/doc6.jpeg',

    availability: [
      { date: '2025-01-10', time: '14:00', available: true },
      { date: '2025-01-11', time: '12:00', available: true },
      { date: '2025-01-12', time: '11:00', available: true },
      { date: '2025-01-13', time: '15:00', available: true },
    ]
  }
];

export class FreeDoctorService {
  // Find specialists using local database (free!)
  static async findSpecialists(specialtyType: string): Promise<Doctor[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Filter doctors by specialty
    const filteredDoctors = freeDoctorDatabase.filter(doctor => 
      doctor.specialty.toLowerCase().includes(specialtyType.toLowerCase()) ||
      specialtyType.toLowerCase().includes('general') ||
      specialtyType.toLowerCase().includes('practitioner')
    );

    // If no specific specialists found, include general practitioners
    if (filteredDoctors.length === 0) {
      return freeDoctorDatabase.filter(doctor => 
        doctor.specialty.toLowerCase().includes('general')
      );
    }

    return filteredDoctors;
  }

  // Book appointment (stores locally)
  static async bookAppointment(
    doctorId: string, 
    date: string, 
    time: string, 
    userId: string, 
    symptomId: string
  ): Promise<Appointment> {
    // Simulate booking delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const appointment: Appointment = {
      id: Date.now().toString(),
      userId,
      doctorId,
      date,
      time,
      symptomId,
      status: 'scheduled',
      type: 'video'
    };

    // Store appointment locally
    const existingAppointments = JSON.parse(
      localStorage.getItem('userAppointments') || '[]'
    );
    existingAppointments.push(appointment);
    localStorage.setItem('userAppointments', JSON.stringify(existingAppointments));

    // Update doctor availability
    this.updateDoctorAvailability(doctorId, date, time);

    return appointment;
  }

  // Get user appointments from local storage
  static async getUserAppointments(userId: string): Promise<Appointment[]> {
    const appointments = JSON.parse(
      localStorage.getItem('userAppointments') || '[]'
    );
    return appointments.filter((apt: Appointment) => apt.userId === userId);
  }

  // Update doctor availability locally
  static updateDoctorAvailability(doctorId: string, date: string, time: string): void {
    const doctor = freeDoctorDatabase.find(d => d.id === doctorId);
    if (doctor) {
      const slot = doctor.availability.find(s => s.date === date && s.time === time);
      if (slot) {
        slot.available = false;
      }
    }
  }

  // Get doctor by ID
  static async getDoctorById(doctorId: string): Promise<Doctor | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return freeDoctorDatabase.find(doctor => doctor.id === doctorId) || null;
  }

  // Search doctors by location (free geolocation API)
  static async findDoctorsByLocation(latitude: number, longitude: number): Promise<Doctor[]> {
    // In a real app, you could use a free geolocation service
    // For now, return all doctors
    await new Promise(resolve => setTimeout(resolve, 300));
    return freeDoctorDatabase;
  }

  // Get available time slots for a doctor
  static async getAvailableSlots(doctorId: string, date?: string): Promise<any[]> {
    const doctor = freeDoctorDatabase.find(d => d.id === doctorId);
    if (!doctor) return [];

    if (date) {
      return doctor.availability.filter(slot => slot.date === date && slot.available);
    }

    return doctor.availability.filter(slot => slot.available);
  }

  // Cancel appointment
  static async cancelAppointment(appointmentId: string): Promise<void> {
    const appointments = JSON.parse(
      localStorage.getItem('userAppointments') || '[]'
    );
    
    const updatedAppointments = appointments.map((apt: Appointment) => 
      apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
    );
    
    localStorage.setItem('userAppointments', JSON.stringify(updatedAppointments));
  }
}