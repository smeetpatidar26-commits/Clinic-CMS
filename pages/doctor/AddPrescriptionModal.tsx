import React, { useState } from "react";
import { api } from "../../api/client";
import { FiX, FiPlus, FiTrash2 } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import type { PrescriptionMedicine } from "../../types/schema";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  appointmentId: number;
}

const AddPrescriptionModal: React.FC<Props> = ({ isOpen, onClose, appointmentId }) => {
  const [medicines, setMedicines] = useState<PrescriptionMedicine[]>([
    { name: "", dosage: "", duration: "" }
  ]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleAddMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  };

  const handleRemoveMedicine = (index: number) => {
    const newMeds = [...medicines];
    newMeds.splice(index, 1);
    // Always keep at least one
    if (newMeds.length === 0) {
      newMeds.push({ name: "", dosage: "", duration: "" });
    }
    setMedicines(newMeds);
  };

  const handleMedicineChange = (index: number, field: keyof PrescriptionMedicine, value: string) => {
    const newMeds = [...medicines];
    newMeds[index][field] = value;
    setMedicines(newMeds);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    // Validate medicines
    const validMedicines = medicines.filter(m => m.name.trim() !== "" && m.dosage.trim() !== "" && m.duration.trim() !== "");
    if (validMedicines.length === 0) {
      setError("Please add at least one complete medicine entry.");
      return;
    }

    setLoading(true);

    try {
      await api.prescriptions.add(appointmentId, { medicines: validMedicines, notes });
      alert("Prescription saved successfully!");
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to add prescription");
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
          className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex justify-between items-center p-5 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800">Add Prescription</h2>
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
            
            <form id="addPrescriptionForm" onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-medium text-slate-700">Medicines</label>
                  <button 
                    type="button" 
                    onClick={handleAddMedicine}
                    className="text-xs flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded transition-colors"
                  >
                    <FiPlus /> <span>Add Row</span>
                  </button>
                </div>
                
                <div className="space-y-3">
                  {medicines.map((med, index) => (
                    <div key={index} className="flex gap-2 items-start">
                      <input
                        type="text" required
                        placeholder="Name (e.g. Paracetamol)"
                        className="flex-1 px-3 py-2 border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                        value={med.name}
                        onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                      />
                      <input
                        type="text" required
                        placeholder="Dosage (e.g. 500mg)"
                        className="w-24 px-3 py-2 border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                        value={med.dosage}
                        onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
                      />
                      <input
                        type="text" required
                        placeholder="Duration (e.g. 5 days)"
                        className="w-32 px-3 py-2 border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                        value={med.duration}
                        onChange={(e) => handleMedicineChange(index, "duration", e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveMedicine(index)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors flex-shrink-0"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Doctor's Notes (Optional)</label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  placeholder="e.g. Stop medicine if allergic reaction observed."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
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
              form="addPrescriptionForm"
              disabled={loading}
              className={`px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? "Saving..." : "Save Prescription"}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AddPrescriptionModal;
