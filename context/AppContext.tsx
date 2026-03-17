import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type UserRole = 'receptionist' | 'doctor' | 'admin' | 'patient' | null;

export type PatientStatus = 'Waiting' | 'In Progress' | 'Done';

export interface Patient {
    id: number;
    token: string;
    name: string;
    status: PatientStatus;
    time: string;
    description?: string;
    prescription?: string;
}

export interface Appointment {
    id: number;
    name: string;
    date: string;
    time: string;
    doctor: string;
    reason: string;
}

interface AppContextType {
    userRole: UserRole;
    setUserRole: (role: UserRole) => void;
    queue: Patient[];
    setQueue: React.Dispatch<React.SetStateAction<Patient[]>>;
    appointments: Appointment[];
    setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
    addPatientToQueue: (patient: Omit<Patient, 'id' | 'token'>) => void;
    updatePatientStatus: (id: number, status: PatientStatus) => void;
    addPrescription: (id: number, prescription: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [userRole, setUserRole] = useState<UserRole>(null);
    const [queue, setQueue] = useState<Patient[]>([
        { id: 1, token: 'T-001', name: 'John Doe', status: 'In Progress', time: '09:00 AM', description: 'Regular checkup' },
        { id: 2, token: 'T-002', name: 'Jane Smith', status: 'Waiting', time: '09:15 AM', description: 'Fever and chills' },
        { id: 3, token: 'T-003', name: 'Robert Johnson', status: 'Waiting', time: '09:30 AM' },
        { id: 4, token: 'T-004', name: 'Emily Davis', status: 'Done', time: '08:45 AM', prescription: 'Paracetamol 500mg' },
    ]);
    const [appointments, setAppointments] = useState<Appointment[]>([
        { id: 1, name: 'Alice Walker', date: new Date().toISOString().split('T')[0], time: '2:00 PM', doctor: 'Dr. Smith', reason: 'Consultation' },
        { id: 2, name: 'Tom Hardy', date: new Date().toISOString().split('T')[0], time: '3:30 PM', doctor: 'Dr. Smith', reason: 'Follow-up' },
    ]);

    const addPatientToQueue = (patient: Omit<Patient, 'id' | 'token'>) => {
        const newId = queue.length > 0 ? Math.max(...queue.map(p => p.id)) + 1 : 1;
        const newToken = `T-${String(newId).padStart(3, '0')}`;
        setQueue([...queue, { ...patient, id: newId, token: newToken }]);
    };

    const updatePatientStatus = (id: number, status: PatientStatus) => {
        setQueue(queue.map(p => p.id === id ? { ...p, status } : p));
    };

    const addPrescription = (id: number, prescription: string) => {
        setQueue(queue.map(p => p.id === id ? { ...p, prescription, status: 'Done' } : p));
    };

    return (
        <AppContext.Provider value={{
            userRole,
            setUserRole,
            queue,
            setQueue,
            appointments,
            setAppointments,
            addPatientToQueue,
            updatePatientStatus,
            addPrescription
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
