import React from "react";
import { Link } from "react-router-dom";

const Unauthorized: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-6xl font-bold text-slate-800 mb-4">403</h1>
      <h2 className="text-2xl font-semibold text-slate-600 mb-6">Unauthorized Access</h2>
      <p className="text-slate-500 mb-8 max-w-md">
        You don't have permission to access this page. Please log in with an account that has the required privileges.
      </p>
      <Link 
        to="/" 
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
};

export default Unauthorized;
