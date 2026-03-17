import React, { useState, useEffect } from "react";
import { api } from "../../api/client";
import type { Appointment } from "../../types/schema";
import { FiCalendar, FiClock, FiEye } from "react-icons/fi";
import BookAppointmentModal from "./BookAppointmentModal";
import AppointmentDetailsModal from "./AppointmentDetailsModal";
import { motion } from "framer-motion";

const PatientDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<number | null>(null);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const data = await api.appointments.getMy();
      setAppointments(data);
    } catch (error) {
      console.error("Failed to fetch appointments", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled': return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700 capitalize">Scheduled</span>;
      case 'queued': return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-700 capitalize">Queued</span>;
      case 'in_progress': return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700 capitalize">In Progress</span>;
      case 'done': return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700 capitalize">Done</span>;
      case 'skipped': return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-700 capitalize">Skipped</span>;
      case 'cancelled': return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700 capitalize">Cancelled</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Appointments</h1>
          <p className="text-slate-500 mt-1">Book new appointments and view past history</p>
        </div>
        <button
          onClick={() => setIsBookModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium shadow-sm"
        >
          <FiCalendar />
          <span>Book Appointment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-10 text-center text-slate-500">Loading appointments...</div>
        ) : appointments.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-slate-100 shadow-sm">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiCalendar className="text-2xl" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">No Appointments Yet</h3>
            <p className="text-slate-500 max-w-sm mx-auto mb-6">You haven't booked any appointments yet. Click the button above to book your first visit.</p>
            <button
              onClick={() => setIsBookModalOpen(true)}
              className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors"
            >
              Book Now
            </button>
          </div>
        ) : (
          appointments.map((apt, index) => (
            <motion.div 
              key={apt.id} 
              initial={{opacity: 0, y: 20}} 
              animate={{opacity: 1, y: 0}} 
              transition={{delay: index * 0.05}}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-2 text-slate-800 font-bold">
                  <FiCalendar className="text-blue-500" />
                  <span>{new Date(apt.appointmentDate).toLocaleDateString(undefined, {weekday: 'short', month: 'short', day: 'numeric'})}</span>
                </div>
                {getStatusBadge(apt.status)}
              </div>
              
              <div className="flex items-center text-slate-600 mt-2">
                <FiClock className="mr-2" />
                <span>Slot: {apt.timeSlot}</span>
              </div>
              
              {apt.queueEntry && apt.queueEntry.tokenNumber && (
                <div className="mt-4 bg-slate-50 rounded-lg p-3 text-center border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Queue Token</p>
                  <p className="text-2xl font-bold text-slate-800">#{apt.queueEntry.tokenNumber}</p>
                </div>
              )}

              <div className="mt-auto pt-6">
                <button 
                  onClick={() => setSelectedAppointmentId(apt.id)}
                  className="w-full flex items-center justify-center space-x-2 py-2 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-600 rounded-lg transition-colors font-medium"
                >
                  <FiEye />
                  <span>View Details</span>
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <BookAppointmentModal 
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        onBooked={fetchAppointments}
      />

      {selectedAppointmentId && (
        <AppointmentDetailsModal
          appointmentId={selectedAppointmentId}
          onClose={() => setSelectedAppointmentId(null)}
        />
      )}
    </div>
  );
};

export default PatientDashboard;
