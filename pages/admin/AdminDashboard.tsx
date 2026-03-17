import React, { useState, useEffect } from "react";
import { api } from "../../api/client";
import type { Clinic, User } from "../../types/schema";
import { motion } from "framer-motion";
import { FiUsers, FiActivity, FiList, FiUserPlus } from "react-icons/fi";
import CreateUserModal from "./CreateUserModal";

const AdminDashboard: React.FC = () => {
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [clinicData, usersData] = await Promise.all([
        api.admin.getClinic(),
        api.admin.getUsers(),
      ]);
      setClinic(clinicData);
      setUsers(usersData);
    } catch (error) {
      console.error("Failed to fetch admin data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUserCreated = () => {
    fetchData();
  };

  if (loading) {
    return <div className="text-center py-10">Loading Admin Dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage your clinic users and view statistics</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium shadow-sm"
        >
          <FiUserPlus />
          <span>Add User</span>
        </button>
      </div>

      {clinic && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl font-bold">
              <FiUsers />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Users</p>
              <p className="text-2xl font-bold text-slate-800">{clinic.userCount || 0}</p>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.1}} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl font-bold">
              <FiActivity />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Appointments</p>
              <p className="text-2xl font-bold text-slate-800">{clinic.appointmentCount || 0}</p>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.2}} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-xl font-bold">
              <FiList />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Queue Entries</p>
              <p className="text-2xl font-bold text-slate-800">{clinic.queueCount || 0}</p>
            </div>
          </motion.div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">Clinic Users</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider">Name</th>
                <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider">Email</th>
                <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider">Role</th>
                <th className="py-4 px-6 font-semibold text-sm text-slate-500 uppercase tracking-wider">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="py-4 px-6 font-medium text-slate-800">{u.name}</td>
                  <td className="py-4 px-6 text-slate-500">{u.email}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full capitalize
                      ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 
                        u.role === 'doctor' ? 'bg-blue-100 text-blue-700' : 
                        u.role === 'receptionist' ? 'bg-orange-100 text-orange-700' :
                        'bg-emerald-100 text-emerald-700'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-500 text-sm">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '-'}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500">No users found. Create one to get started.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CreateUserModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onCreated={handleUserCreated} 
      />
    </div>
  );
};

export default AdminDashboard;
