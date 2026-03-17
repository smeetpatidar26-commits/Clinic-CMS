import React from "react";
import { useAuth } from "../context/AuthContext";
import { FiLogOut, FiUser } from "react-icons/fi";

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold text-blue-600">Clinic CMS</span>
            {user?.clinicName && (
              <span className="ml-4 px-2 py-1 bg-neutral-100 rounded text-sm text-neutral-600 font-medium">
                {user.clinicName} ({user.clinicCode})
              </span>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-neutral-600">
              <FiUser className="text-xl" />
              <div className="flex flex-col text-sm">
                <span className="font-medium text-neutral-800">{user?.name}</span>
                <span className="text-xs text-neutral-500 capitalize">{user?.role}</span>
              </div>
            </div>
            <button
              onClick={logout}
              className="p-2 text-neutral-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
              title="Logout"
            >
              <FiLogOut className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
