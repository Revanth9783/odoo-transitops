import React, { useState } from 'react';
import './index.css'; // <-- This line reconnects your styling!
import Layout from './Layout';
import Dashboard from './Dashboard';
import VehicleRegistry from './VehicleRegistry';
import Login from './Login'; // <-- Imports our new login page

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [currentRole, setCurrentRole] = useState('Admin');

  // Handle successful login
  const handleLogin = (selectedRole) => {
    setCurrentRole(selectedRole);
    setIsAuthenticated(true);
  };

  // If not logged in, only show the Login page
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // If logged in, show the main application shell
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'vehicles':
        return <VehicleRegistry />;
      case 'drivers':
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">Driver Management View Placeholder</div>;
      case 'trips':
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">Trip Management Module Placeholder</div>;
      case 'maintenance':
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">Maintenance Records View Placeholder</div>;
      case 'fuel':
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">Fuel Logging Interface Placeholder</div>;
      case 'expenses':
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">Operational Expenses View Placeholder</div>;
      case 'reports':
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">Reports & Analytics View Placeholder</div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      setCurrentView={setCurrentView}
      currentRole={currentRole}
      setCurrentRole={setCurrentRole}
    >
      {renderView()}
    </Layout>
  );
}