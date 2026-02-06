import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { storage } from '../../utils/storage';

export const CaregiverDashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear the caregiver PIN from storage
    storage.setCaregiverPin('');
    // Navigate back to patient home
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-echo-primary">
              ECHO Caregiver
            </h1>
            <button
              onClick={handleLogout}
              className="text-sm text-echo-text/70 hover:text-echo-text"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="border-t border-gray-200">
          <nav className="flex overflow-x-auto">
            <NavLink to="/caregiver/tasks">Tasks</NavLink>
            <NavLink to="/caregiver/stats">Stats</NavLink>
            <NavLink to="/caregiver/location">Location</NavLink>
            <NavLink to="/caregiver/family">Family</NavLink>
            <NavLink to="/caregiver/settings">Settings</NavLink>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
};

const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({
  to,
  children,
}) => {
  return (
    <Link
      to={to}
      className="px-6 py-3 text-sm font-medium text-echo-text/70 hover:text-echo-primary hover:bg-gray-50 border-b-2 border-transparent hover:border-echo-primary whitespace-nowrap"
    >
      {children}
    </Link>
  );
};