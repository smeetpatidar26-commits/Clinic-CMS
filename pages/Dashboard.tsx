import { useState } from 'react';
import { motion } from 'framer-motion';
import Badge from '../components/Badge';
import { HiOutlineUserAdd, HiOutlineDocumentAdd, HiOutlineEye } from 'react-icons/hi';
import { useAppContext, type PatientStatus, type Patient } from '../context/AppContext';
import Modal from '../components/Modal';

const Dashboard = () => {
    const { userRole, queue, updatePatientStatus, addPatientToQueue, addPrescription, appointments } = useAppContext();
    const [activeTab, setActiveTab] = useState('queue');
    const [isAddPatientModalOpen, setIsAddPatientModalOpen] = useState(false);
    const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
    const [newPatientName, setNewPatientName] = useState('');
    const [newPatientDesc, setNewPatientDesc] = useState('');
    const [prescriptionText, setPrescriptionText] = useState('');

    const handleAddPatient = (e: React.FormEvent) => {
        e.preventDefault();
        addPatientToQueue({
            name: newPatientName,
            status: 'Waiting',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            description: newPatientDesc
        });
        setNewPatientName('');
        setNewPatientDesc('');
        setIsAddPatientModalOpen(false);
    };

    const handleAddPrescription = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedPatient) {
            addPrescription(selectedPatient.id, prescriptionText);
        }
        setPrescriptionText('');
        setSelectedPatient(null);
        setIsPrescriptionModalOpen(false);
    };

    const toggleStatus = (patient: Patient) => {
        const statuses: PatientStatus[] = ['Waiting', 'In Progress', 'Done'];
        const currentIndex = statuses.indexOf(patient.status);
        const nextStatus = statuses[(currentIndex + 1) % statuses.length];
        updatePatientStatus(patient.id, nextStatus);
    };

    return (
        <div className="min-h-screen bg-slate-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="md:flex md:items-center md:justify-between mb-8">
                    <div className="flex-1 min-w-0">
                        <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:text-3xl sm:truncate">
                            City Health Clinic
                        </h2>
                        <p className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:mt-0 sm:space-x-6 text-sm text-slate-500">
                            Clinic Code: <span className="font-mono bg-teal-100 text-teal-800 px-2 py-0.5 rounded ml-2">CL-8291</span>
                            {userRole && <span className="capitalize text-slate-500"> | View: {userRole}</span>}
                        </p>
                    </div>
                    <div className="mt-4 flex md:mt-0 md:ml-4">
                        {(userRole === 'admin' || userRole === 'receptionist') && (
                            <button
                                onClick={() => setIsAddPatientModalOpen(true)}
                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors"
                            >
                                <HiOutlineUserAdd className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                                New Patient
                            </button>
                        )}
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="mb-6 border-b border-slate-200">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        {['queue', 'appointments', 'reports'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`
                                    whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors
                                    ${activeTab === tab
                                        ? 'border-teal-500 text-teal-600'
                                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                    }
                                `}
                            >
                                {tab === 'queue' ? 'Today\'s Queue' : tab}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content Area */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white shadow overflow-hidden sm:rounded-lg border border-slate-200"
                >
                    {activeTab === 'queue' && (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Token</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Patient</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Time</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                        {(userRole === 'admin' || userRole === 'doctor') && (
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {queue.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.token}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                <div>{item.name}</div>
                                                {item.description && <div className="text-xs text-slate-400 truncate max-w-[150px]">{item.description}</div>}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{item.time}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <button onClick={() => toggleStatus(item)} className="focus:outline-none" title="Click to toggle status">
                                                    <Badge status={item.status} />
                                                </button>
                                            </td>
                                            {(userRole === 'admin' || userRole === 'doctor') && (
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                                                    <button onClick={() => { setSelectedPatient(item); setIsPrescriptionModalOpen(true); }} className="text-indigo-600 hover:text-indigo-900 transition-colors" title="Add Prescription">
                                                        <HiOutlineDocumentAdd className="w-5 h-5 inline" />
                                                    </button>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                    {queue.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No patients in queue today.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'appointments' && (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Patient</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date & Time</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Doctor</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Reason</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {appointments.map((apt) => (
                                        <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{apt.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{apt.date} at {apt.time}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{apt.doctor}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{apt.reason}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'reports' && (
                        <div className="p-12 text-center text-slate-500">
                            <HiOutlineEye className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                            <h3 className="text-lg font-medium text-slate-900">Medical Reports</h3>
                            <p className="mt-1">Detailed patient history and analytics are available in the full version.</p>
                        </div>
                    )}
                </motion.div>

            </div>

            {/* Modals */}
            <Modal isOpen={isAddPatientModalOpen} onClose={() => setIsAddPatientModalOpen(false)} title="Add New Patient">
                <form onSubmit={handleAddPatient} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Patient Name</label>
                        <input type="text" required value={newPatientName} onChange={e => setNewPatientName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Reason for Visit</label>
                        <textarea rows={3} value={newPatientDesc} onChange={e => setNewPatientDesc(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                    </div>
                    <div className="pt-2 flex justify-end space-x-3">
                        <button type="button" onClick={() => setIsAddPatientModalOpen(false)} className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-teal-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500">Add Patient</button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isPrescriptionModalOpen} onClose={() => { setIsPrescriptionModalOpen(false); setSelectedPatient(null); }} title={`Add Prescription for ${selectedPatient?.name}`}>
                <form onSubmit={handleAddPrescription} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Prescription Details</label>
                        <textarea required rows={4} value={prescriptionText} onChange={e => setPrescriptionText(e.target.value)} placeholder="Enter medicines, dosage, and instructions..." className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                    </div>
                    <div className="pt-2 flex justify-end space-x-3">
                        <button type="button" onClick={() => { setIsPrescriptionModalOpen(false); setSelectedPatient(null); }} className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Save & Mark Done</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Dashboard;
