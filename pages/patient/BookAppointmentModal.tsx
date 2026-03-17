import React, { useState } from "react";
import { api } from "../../api/client";
import { FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onBooked: () => void;
}

const timeSlots = [
  "09:00-09:15", "09:15-09:30", "09:30-09:45", "09:45-10:00",
  "10:00-10:15", "10:15-10:30", "10:30-10:45", "10:45-11:00",
  "11:00-11:15", "11:15-11:30", "11:30-11:45", "11:45-12:00",
  "14:00-14:15", "14:15-14:30", "14:30-14:45", "14:45-15:00",
];

const BookAppointmentModal: React.FC<Props> = ({ isOpen, onClose, onBooked }) => {
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [slot, setSlot] = useState(timeSlots[0]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.appointments.book({
        appointmentDate: date,
        timeSlot: slot
      });
      onBooked();
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col"
        >
          <div className="flex justify-between items-center p-5 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800">Book Appointment</h2>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
              <FiX className="text-xl" />
            </button>
          </div>
          
          <div className="p-5 overflow-y-auto">
            {error && (
              <div className="mb-4 bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                {error}
              </div>
            )}
            
            <form id="bookAptForm" onSubmit={handleBook} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Appointment Date</label>
                <input
                  type="date" required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Select Time Slot</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {timeSlots.map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSlot(t)}
                      className={`py-2 px-1 text-sm rounded-lg border transition-colors ${
                        slot === t 
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium' 
                        : 'border-slate-200 text-slate-600 hover:border-blue-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </div>
          
          <div className="p-5 border-t border-slate-100 flex justify-end space-x-3 bg-slate-50 mt-auto">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 text-slate-600 hover:bg-slate-200 font-medium rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              form="bookAptForm"
              disabled={loading}
              className={`px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookAppointmentModal;
