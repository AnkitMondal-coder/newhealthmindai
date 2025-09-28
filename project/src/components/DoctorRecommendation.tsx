import React, { useState, useEffect } from 'react';
import { X, Star, MapPin, IndianRupee, Calendar, Clock, CheckCircle } from 'lucide-react';
import { AIAnalysis, Doctor, Appointment } from '../types';
import { DoctorService } from '../services/doctorService';
import { VideoCall } from './VideoCall';

interface DoctorRecommendationProps {
  analysis: AIAnalysis;
  onClose: () => void;
}

export const DoctorRecommendation: React.FC<DoctorRecommendationProps> = ({ analysis, onClose }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<{ date: string; time: string } | null>(null);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'booking' | 'success'>('idle');

  const [activeVideoCall, setActiveVideoCall] = useState<{
    doctorName: string;
    appointmentId: string;
  } | null>(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const specialistDoctors = await DoctorService.findSpecialists(analysis.specialistType || 'General Practitioner');
        setDoctors(specialistDoctors);
      } catch (error) {
        console.error('Error fetching doctors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [analysis.specialistType]);

  const handleBookAppointment = async () => {
    if (!selectedDoctor || !selectedTimeSlot) return;

    setBookingStatus('booking');
    try {
      const appointment = await DoctorService.bookAppointment(
        selectedDoctor.id,
        selectedTimeSlot.date,
        selectedTimeSlot.time,
        'user-id', // In a real app, this would come from auth
        'symptom-id' // In a real app, this would be the actual symptom ID
      );
      setBookingStatus('success');
      
      // Close modal after success
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error booking appointment:', error);
      setBookingStatus('idle');
    }
  };

  const handleStartVideoCall = () => {
    if (selectedDoctor) {
      setActiveVideoCall({
        doctorName: selectedDoctor.name,
        appointmentId: 'immediate-consultation'
      });
    }
  };

  const handleEndVideoCall = () => {
    setActiveVideoCall(null);
  };
  const getUrgencyColor = () => {
    switch (analysis.urgency) {
      case 'emergency': return 'bg-red-100 border-red-300 text-red-800';
      case 'urgent': return 'bg-orange-100 border-orange-300 text-orange-800';
      default: return 'bg-blue-100 border-blue-300 text-blue-800';
    }
  };

  const getUrgencyText = () => {
    switch (analysis.urgency) {
      case 'emergency': return 'Seek immediate medical attention';
      case 'urgent': return 'Schedule appointment within 24-48 hours';
      default: return 'Schedule appointment when convenient';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Doctor Consultation Recommended
              </h2>
              <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getUrgencyColor()}`}>
                {getUrgencyText()}
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {bookingStatus === 'success' ? (
            <div className="text-center py-8">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Appointment Booked Successfully!
              </h3>
              <p className="text-gray-600 mb-4">
                You'll receive a confirmation email shortly with all the details.
              </p>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-sm text-green-800">
                  <strong>Dr. {selectedDoctor?.name}</strong><br />
                  {selectedTimeSlot?.date} at {selectedTimeSlot?.time}<br />
                  Video consultation
                </p>
                <button
                  onClick={handleStartVideoCall}
                  className="w-full mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Start Video Call Now
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Recommended Specialist: {analysis.specialistType}
                </h3>
                <p className="text-gray-600">
                  Based on your symptoms analysis, here are available specialists in your area:
                </p>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Finding available doctors...</p>
                </div>
              ) : (
                <div className="grid gap-4 mb-6">
                  {doctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        selectedDoctor?.id === doctor.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedDoctor(doctor)}
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={doctor.image}
                          alt={doctor.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-gray-900">
                            {doctor.name}
                          </h4>
                          <p className="text-blue-600 font-medium mb-2">
                            {doctor.specialty}
                          </p>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              {doctor.rating} ({doctor.experience} years exp.)
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {doctor.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <IndianRupee className="w-4 h-4" />
                              ₹{doctor.consultationFee}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {doctor.availability.slice(0, 3).map((slot, index) => (
                              <span
                                key={index}
                                className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded"
                              >
                                {slot.date} {slot.time}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedDoctor && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Select Appointment Time
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {selectedDoctor.availability.map((slot, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedTimeSlot({ date: slot.date, time: slot.time })}
                        className={`p-3 text-sm rounded-lg border transition-all ${
                          selectedTimeSlot?.date === slot.date && selectedTimeSlot?.time === slot.time
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex flex-col items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <div>{slot.date}</div>
                          <div className="font-medium">{slot.time}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Maybe Later
                </button>
                <button
                  onClick={handleBookAppointment}
                  disabled={!selectedDoctor || !selectedTimeSlot || bookingStatus === 'booking'}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {bookingStatus === 'booking' ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Booking...
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      Book Appointment
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Video Call Component */}
        {activeVideoCall && (
          <VideoCall
            doctorName={activeVideoCall.doctorName}
            appointmentId={activeVideoCall.appointmentId}
            onEndCall={handleEndVideoCall}
          />
        )}
      </div>
    </div>
  );
};