import React, { useState, useEffect } from "react";
import { api } from "../../api/client";
import type { DoctorQueueItem } from "../../types/schema";
import { FiUsers, FiFileText, FiActivity, FiCheckCircle } from "react-icons/fi";
import { motion } from "framer-motion";
import AddPrescriptionModal from "./AddPrescriptionModal";
import AddReportModal from "./AddReportModal";

const DoctorDashboard: React.FC = () => {
  const [queue, setQueue] = useState<DoctorQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeAppointmentId, setActiveAppointmentId] = useState<number | null>(null);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const fetchQueue = async () => {
    setLoading(true);
    try {
      const data = await api.doctor.getQueue();
      setQueue(data);
    } catch (error) {
      console.error("Failed to fetch doctor queue", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const openPrescription = (id: number) => {
    setActiveAppointmentId(id);
    setIsPrescriptionModalOpen(true);
  };

  const openReport = (id: number) => {
    setActiveAppointmentId(id);
    setIsReportModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Doctor Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage today's appointments and add medical records</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center space-x-2 text-slate-800 font-bold">
            <FiUsers className="text-blue-500" />
            <h2 className="text-lg">Today's Queue ({new Date().toLocaleDateString()})</h2>
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500 font-medium animate-pulse">Loading queue...</div>
        ) : queue.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-3xl mx-auto mb-4">
              <FiCheckCircle />
            </div>
            <p className="text-lg font-medium text-slate-600 mb-1">No appointments</p>
            <p className="text-slate-400 max-w-sm mx-auto">There are no queue entries for you today.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {queue.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{opacity: 0, y: 15}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: index * 0.05}}
                className={`rounded-2xl border p-5 shadow-sm flex flex-col h-full transition-shadow hover:shadow-md
                  ${item.status === 'in_progress' ? 'border-blue-200 bg-blue-50/20' : 
                    item.status === 'done' ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 bg-white'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center text-slate-800 font-bold text-lg">
                    #{item.tokenNumber}
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-full capitalize border
                    ${item.status === 'in_progress' ? 'bg-blue-100 text-blue-700 border-blue-200' : 
                      item.status === 'done' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 
                      'bg-slate-100 text-slate-700 border-slate-200'}`}>
                    {item.status.replace("_", " ")}
                  </span>
                </div>

                <div className="mb-6 flex-grow">
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Patient Name</p>
                  <p className="text-xl font-bold text-slate-800">{item.patientName || `Patient #${item.patientId}`}</p>
                </div>

                <div className="space-y-2 mt-auto pt-4 border-t border-slate-100">
                  <button
                    disabled={item.status !== 'in_progress' && item.status !== 'done'}
                    onClick={() => openPrescription(item.appointmentId)}
                    className="w-full flex items-center justify-center space-x-2 py-2 border border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-600 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed bg-white"
                  >
                    <FiFileText />
                    <span>Add Prescription</span>
                  </button>
                  <button
                    disabled={item.status !== 'in_progress' && item.status !== 'done'}
                    onClick={() => openReport(item.appointmentId)}
                    className="w-full flex items-center justify-center space-x-2 py-2 border border-slate-200 hover:border-purple-500 hover:text-purple-600 text-slate-600 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed bg-white"
                  >
                    <FiActivity />
                    <span>Add Report</span>
                  </button>
                  {item.status !== 'in_progress' && item.status !== 'done' && (
                    <p className="text-center text-xs text-orange-500 mt-2 font-medium">Receptionist must set status to In Progress first.</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {activeAppointmentId && (
        <>
          <AddPrescriptionModal 
            isOpen={isPrescriptionModalOpen} 
            onClose={() => setIsPrescriptionModalOpen(false)} 
            appointmentId={activeAppointmentId} 
          />
          <AddReportModal 
            isOpen={isReportModalOpen} 
            onClose={() => setIsReportModalOpen(false)} 
            appointmentId={activeAppointmentId} 
          />
        </>
      )}
    </div>
  );
};

export default DoctorDashboard;
