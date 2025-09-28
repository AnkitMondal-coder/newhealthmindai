import { Doctor } from '../types';
import { FreeDoctorService } from './freeDoctorService';

export class DoctorService {
  static async findSpecialists(specialtyType: string): Promise<Doctor[]> {
    return await FreeDoctorService.findSpecialists(specialtyType);
  }

  static async bookAppointment(doctorId: string, date: string, time: string, userId: string, symptomId: string) {
    return await FreeDoctorService.bookAppointment(doctorId, date, time, userId, symptomId);
  }

  static async getUserAppointments(userId: string) {
    return await FreeDoctorService.getUserAppointments(userId);
  }

  static async getDoctorById(doctorId: string) {
    return await FreeDoctorService.getDoctorById(doctorId);
  }
}