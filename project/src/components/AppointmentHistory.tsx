import React, { useState } from 'react';
import { Calendar, Clock, Video, MapPin, Star, CheckCircle, X, AlertCircle } from 'lucide-react';
import { Appointment } from '../types';
import { VideoCall } from './VideoCall';

// Mock appointment data
const mockAppointments: Appointment[] = [
  {
    id: '1',
    userId: 'user-1',
    doctorId: '1',
    date: '2025-01-15',
    time: '10:00',
    symptomId: 'symptom-1',
    status: 'scheduled',
    type: 'video'
  },
  {
    id: '2',
    userId: 'user-1',
    doctorId: '2',
    date: '2025-01-08',
    time: '14:00',
    symptomId: 'symptom-2',
    status: 'completed',
    type: 'in-person'
  }
];

export const AppointmentHistory: React.FC = () => {
  const [appointments] = useState<Appointment[]>(mockAppointments);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [activeVideoCall, setActiveVideoCall] = useState<{
    doctorName: string;
    appointmentId: string;
  } | null>(null);

  const handleJoinVideoCall = (appointment: Appointment) => {
    // In a real app, you would get the doctor's name from the doctor service
    const doctorName = 'Dr. Aditya Verma'; // Mock doctor name
    setActiveVideoCall({
      doctorName,
      appointmentId: appointment.id
    });
  };

  const handleEndVideoCall = () => {
    setActiveVideoCall(null);
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-700 bg-green-100 border-green-200';
      case 'scheduled': return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'cancelled': return 'text-red-700 bg-red-100 border-red-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'scheduled': return <Clock className="w-4 h-4" />;
      case 'cancelled': return <X className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Your Appointments</h2>
        <p className="text-gray-600 text-sm">
          Manage your upcoming and past medical consultations
        </p>
      </div>

      <div className="p-6">
        {appointments.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Appointments Yet</h3>
            <p className="text-gray-600">
              When you book appointments, they'll appear here for easy management.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors cursor-pointer"
                onClick={() => setSelectedAppointment(appointment)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Dr. Aditya Verma {/* In real app, fetch doctor details */}
                    </h3>
                    <p className="text-sm text-blue-600">Cardiologist</p>
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(appointment.status)}`}>
                    {getStatusIcon(appointment.status)}
                    {appointment.status}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {appointment.date}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    {appointment.time}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    {appointment.type === 'video' ? (
                      <>
                        <Video className="w-4 h-4" />
                        Video Call
                      </>
                    ) : (
                      <>
                        <MapPin className="w-4 h-4" />
                        In-Person
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Star className="w-4 h-4 text-yellow-500" />
                    4.9 Rating
                  </div>
                </div>

                {appointment.status === 'scheduled' && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex gap-2">
                      {appointment.type === 'video' ? (
                        <button 
                          onClick={() => handleJoinVideoCall(appointment)}
                          className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                        >
                          Join Video Call
                        </button>
                      ) : (
                        <button className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors">
                          Get Directions
                        </button>
                      )}
                      <button className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-gray-200 transition-colors">
                        Reschedule
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Appointment Details</h3>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Doctor</label>
                <p className="text-gray-900">Dr. Aditya Verma - Cardiologist</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Date</label>
                  <p className="text-gray-900">{selectedAppointment.date}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Time</label>
                  <p className="text-gray-900">{selectedAppointment.time}</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Type</label>
                <p className="text-gray-900">
                  {selectedAppointment.type === 'video' ? 'Video Consultation' : 'In-Person Visit'}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Status</label>
                <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(selectedAppointment.status)}`}>
                  {getStatusIcon(selectedAppointment.status)}
                  {selectedAppointment.status}
                </div>
              </div>

              {selectedAppointment.status === 'scheduled' && (
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    {selectedAppointment.type === 'video' ? (
                      <button 
                        onClick={() => handleJoinVideoCall(selectedAppointment)}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                      >
                        Join Video Call
                      </button>
                    ) : (
                      <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
                        Get Directions
                      </button>
                    )}
                    <button className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200 transition-colors">
                      Reschedule
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Video Call Component */}
      {activeVideoCall && (
        <VideoCall
          doctorName="Aditya Verma"
          appointmentId={activeVideoCall.appointmentId}
          onEndCall={handleEndVideoCall}
        />
      )}
    </div>
  );
};