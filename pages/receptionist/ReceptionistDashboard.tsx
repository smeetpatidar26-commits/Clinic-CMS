import React, { useState, useEffect } from "react";
import { api } from "../../api/client";
import type { QueueEntry } from "../../types/schema";
import { FiUsers, FiCheckCircle, FiPlayCircle, FiSkipForward } from "react-icons/fi";
import { motion } from "framer-motion";

const ReceptionistDashboard: React.FC = () => {
  const [date, setDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchQueue = async () => {
    setLoading(true);
    try {
      const data = await api.queue.getDaily(date);
      setQueue(data);
    } catch (error) {
      console.error("Failed to fetch queue", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, [date]);

  const handleUpdateStatus = async (id: number, status: "in-progress" | "done" | "skipped") => {
    setUpdatingId(id);
    try {
      await api.queue.updateStatus(id, { status });
      await fetchQueue();
    } catch (error) {
      console.error("Failed to update status", error);
      alert("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Queue Management</h1>
          <p className="text-slate-500 mt-1">Manage daily patient flow and appointments.</p>
        </div>
        <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm flex items-center shadow-sm">
          <label className="mr-3 text-sm font-medium text-slate-600 pl-2">Select Date:</label>
          <input
            type="date"
            className="border-none bg-slate-50 rounded px-3 py-1.5 focus:ring-0 outline-none font-medium text-slate-800 cursor-pointer"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center bg-slate-50/50">
          <div className="flex items-center space-x-2 text-slate-800 font-bold">
            <FiUsers className="text-blue-500" />
            <h2 className="text-lg">Daily Patient Queue</h2>
          </div>
          <p className="text-sm font-medium text-slate-500 mt-2 sm:mt-0">
            {queue.length} {queue.length === 1 ? 'Patient' : 'Patients'} Total
          </p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500 font-medium animate-pulse">Loading queue...</div>
        ) : queue.length === 0 ? (
          <div className="py-16 text-center">
             <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-3xl mx-auto mb-4">
               <FiUsers />
             </div>
             <p className="text-lg font-medium text-slate-600 mb-1">No appointments found</p>
             <p className="text-slate-400 max-w-sm mx-auto">There are no queue entries for {new Date(date).toLocaleDateString()}. Try selecting another date.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-slate-100">
                  <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider">Token</th>
                  <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider">Patient Name</th>
                  <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider min-w-[140px]">Phone</th>
                  <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider text-right w-[300px]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {queue.map((entry, index) => (
                  <motion.tr 
                    key={entry.id} 
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    transition={{delay: index * 0.05}}
                    className={`transition-colors hover:bg-slate-50/50 ${entry.status === 'in_progress' ? 'bg-blue-50/30' : ''}`}
                  >
                    <td className="py-4 px-6">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700">
                        {entry.tokenNumber}
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-800">
                      {entry.appointment?.patient?.name || `Patient #${entry.appointmentId}`}
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      {entry.appointment?.patient?.phone || '-'}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1.5 text-xs font-bold rounded-full capitalize border
                        ${entry.status === 'waiting' ? 'bg-orange-50 text-orange-700 border-orange-200' : 
                          entry.status === 'in_progress' ? 'bg-blue-50 text-blue-700 border-blue-200' : 
                          entry.status === 'done' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          'bg-slate-100 text-slate-700 border-slate-200'}`}>
                        {entry.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      {entry.status === 'waiting' && (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(entry.id, 'in-progress')}
                            disabled={updatingId === entry.id}
                            className="inline-flex items-center px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs font-bold rounded-lg transition-colors disabled:opacity-50"
                            title="Call Patient In"
                          >
                            <FiPlayCircle className="mr-1.5 text-lg" />
                            In Progress
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(entry.id, 'skipped')}
                            disabled={updatingId === entry.id}
                            className="inline-flex items-center px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-lg transition-colors disabled:opacity-50"
                          >
                            <FiSkipForward className="mr-1.5 text-lg" />
                            Skip
                          </button>
                        </>
                      )}
                      
                      {entry.status === 'in_progress' && (
                        <button
                          onClick={() => handleUpdateStatus(entry.id, 'done')}
                          disabled={updatingId === entry.id}
                          className="inline-flex items-center px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 text-xs font-bold rounded-lg transition-colors disabled:opacity-50"
                        >
                          <FiCheckCircle className="mr-1.5 text-lg" />
                          Mark Done
                        </button>
                      )}
                      {entry.status === 'done' || entry.status === 'skipped' ? (
                        <span className="text-xs text-slate-400 font-medium px-4">No actions</span>
                      ) : null}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceptionistDashboard;
