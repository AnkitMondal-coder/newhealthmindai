import { apiClient } from './apiClient';
import { Doctor, Appointment } from '../types';

export class RealDoctorService {
  // Find specialists based on specialty type
  static async findSpecialists(specialtyType: string, location?: string): Promise<Doctor[]> {
    try {
      const queryParams = new URLSearchParams({
        specialty: specialtyType,
        ...(location && { location }),
        available: 'true'
      });

      return await apiClient.get<Doctor[]>(`/doctors/search?${queryParams}`);
    } catch (error) {
      console.error('Error finding specialists:', error);
      throw new Error('Failed to find specialists');
    }
  }

  // Get doctor details by ID
  static async getDoctorById(doctorId: string): Promise<Doctor> {
    try {
      return await apiClient.get<Doctor>(`/doctors/${doctorId}`);
    } catch (error) {
      console.error('Error fetching doctor details:', error);
      throw new Error('Failed to fetch doctor details');
    }
  }

  // Get doctor availability
  static async getDoctorAvailability(doctorId: string, date?: string): Promise<any[]> {
    try {
      const queryParams = date ? `?date=${date}` : '';
      return await apiClient.get<any[]>(`/doctors/${doctorId}/availability${queryParams}`);
    } catch (error) {
      console.error('Error fetching availability:', error);
      throw new Error('Failed to fetch doctor availability');
    }
  }

  // Book appointment
  static async bookAppointment(appointmentData: {
    doctorId: string;
    date: string;
    time: string;
    userId: string;
    symptomId: string;
    type: 'video' | 'in-person';
    notes?: string;
  }): Promise<Appointment> {
    try {
      return await apiClient.post<Appointment>('/appointments', appointmentData);
    } catch (error) {
      console.error('Error booking appointment:', error);
      throw new Error('Failed to book appointment');
    }
  }

  // Get user appointments
  static async getUserAppointments(userId: string): Promise<Appointment[]> {
    try {
      return await apiClient.get<Appointment[]>(`/users/${userId}/appointments`);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      throw new Error('Failed to fetch appointments');
    }
  }

  // Cancel appointment
  static async cancelAppointment(appointmentId: string): Promise<void> {
    try {
      await apiClient.put(`/appointments/${appointmentId}/cancel`, {});
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      throw new Error('Failed to cancel appointment');
    }
  }

  // Reschedule appointment
  static async rescheduleAppointment(
    appointmentId: string, 
    newDate: string, 
    newTime: string
  ): Promise<Appointment> {
    try {
      return await apiClient.put<Appointment>(`/appointments/${appointmentId}/reschedule`, {
        date: newDate,
        time: newTime
      });
    } catch (error) {
      console.error('Error rescheduling appointment:', error);
      throw new Error('Failed to reschedule appointment');
    }
  }

  // Get appointment details
  static async getAppointmentDetails(appointmentId: string): Promise<Appointment> {
    try {
      return await apiClient.get<Appointment>(`/appointments/${appointmentId}`);
    } catch (error) {
      console.error('Error fetching appointment details:', error);
      throw new Error('Failed to fetch appointment details');
    }
  }

  // Send appointment reminder
  static async sendAppointmentReminder(appointmentId: string): Promise<void> {
    try {
      await apiClient.post(`/appointments/${appointmentId}/reminder`, {});
    } catch (error) {
      console.error('Error sending reminder:', error);
      throw new Error('Failed to send appointment reminder');
    }
  }
}