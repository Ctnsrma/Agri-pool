import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../slices/authSlice';
import {
  IconLogout,
  IconUser,
  IconHome,
  IconTruck,
  IconPackage,
} from '@tabler/icons-react';

export default function DriverLayout({ children }) {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white">
        <div className="p-6">
          <h1 className="text-2xl font-bold">🚛 AgriPool</h1>
          <p className="text-blue-200 text-sm mt-2">Driver Dashboard</p>
        </div>

        <nav className="mt-8 space-y-2 px-4">
          <NavLink to="/driver/dashboard" icon={IconHome} label="Dashboard" />
          <NavLink to="/driver/vehicles" icon={IconTruck} label="My Vehicles" />
          <NavLink to="/driver/trips" icon={IconPackage} label="Active Trips" />
          <NavLink to="/profile" icon={IconUser} label="Profile" />
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t border-blue-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
          >
            <IconLogout size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Driver Dashboard</h2>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">{user?.name}</span>
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

function NavLink({ to, icon: Icon, label }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 text-blue-100 hover:bg-blue-700 px-4 py-3 rounded-lg transition font-medium"
    >
      <Icon size={20} />
      {label}
    </Link>
  );
}
