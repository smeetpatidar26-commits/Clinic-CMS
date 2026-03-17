import React, { useState, useEffect } from "react";
import { api } from "../../api/client";
import { FiX, FiFileText, FiActivity } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  appointmentId: number;
  onClose: () => void;
}

const AppointmentDetailsModal: React.FC<Props> = ({ appointmentId, onClose }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const result = await api.appointments.getById(appointmentId);
        setData(result);
      } catch (error) {
        console.error("Failed to fetch appointment details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [appointmentId]);

  if (!appointmentId) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex justify-between items-center p-5 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800">Appointment Details</h2>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
              <FiX className="text-xl" />
            </button>
          </div>
          
          <div className="p-5 overflow-y-auto bg-slate-50/50">
            {loading ? (
              <div className="text-center py-10 text-slate-500">Loading details...</div>
            ) : data ? (
              <div className="space-y-6">
                
                {data.report && (
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center space-x-2 mb-4 text-purple-700">
                      <FiActivity className="text-xl" />
                      <h3 className="text-lg font-bold">Medical Report</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Diagnosis</p>
                        <p className="text-slate-800 font-medium">{data.report.diagnosis || "N/A"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Recommended Tests</p>
                        <p className="text-slate-800">{data.report.testRecommended || "None"}</p>
                      </div>
                      <div className="col-span-full">
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Remarks</p>
                        <p className="text-slate-700 bg-slate-50 p-3 rounded border border-slate-100">{data.report.remarks || "No remarks"}</p>
                      </div>
                    </div>
                  </div>
                )}

                {data.prescription && (
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center space-x-2 mb-4 text-blue-700">
                      <FiFileText className="text-xl" />
                      <h3 className="text-lg font-bold">Prescription</h3>
                    </div>
                    
                    {data.prescription.medicines && data.prescription.medicines.length > 0 ? (
                      <div className="overflow-hidden border border-slate-200 rounded-lg mb-4">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                              <th className="px-4 py-2 text-slate-600">Medicine Name</th>
                              <th className="px-4 py-2 text-slate-600">Dosage</th>
                              <th className="px-4 py-2 text-slate-600">Duration</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {data.prescription.medicines.map((med: any, i: number) => (
                              <tr key={i}>
                                <td className="px-4 py-2 font-medium text-slate-800">{med.name}</td>
                                <td className="px-4 py-2 text-slate-600">{med.dosage}</td>
                                <td className="px-4 py-2 text-slate-600">{med.duration}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-slate-500 mb-4 text-sm italic">No medicines prescribed.</p>
                    )}

                    {data.prescription.notes && (
                      <div>
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Doctor's Notes</p>
                        <p className="text-slate-700 bg-slate-50 p-3 rounded border border-slate-100">{data.prescription.notes}</p>
                      </div>
                    )}
                  </div>
                )}

                {!data.report && !data.prescription && (
                  <div className="py-10 text-center bg-white rounded-xl border border-slate-200 border-dashed">
                    <FiFileText className="text-3xl text-slate-300 mx-auto mb-2" />
                    <p className="text-slate-500 font-medium">No medical records available yet.</p>
                    <p className="text-slate-400 text-sm mt-1">Records are added by the doctor after your visit.</p>
                  </div>
                )}

              </div>
            ) : (
              <div className="text-center py-10 text-red-500">Failed to load details.</div>
            )}
          </div>
          <div className="p-5 border-t border-slate-100 bg-white">
            <button 
              onClick={onClose}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors"
            >
              Close Details
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AppointmentDetailsModal;
