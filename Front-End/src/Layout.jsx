import React from 'react';
import { 
  LayoutDashboard, Truck, Users, Compass, 
  Wrench, Fuel, DollarSign, BarChart3, ShieldCheck 
} from 'lucide-react';

export default function Layout({ currentView, setCurrentView, currentRole, setCurrentRole, children }) {
  const roles = ['Admin', 'Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'];

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' },
    { name: 'Vehicle Registry', icon: Truck, view: 'vehicles' },
    { name: 'Driver Management', icon: Users, view: 'drivers' },
    { name: 'Trip Management', icon: Compass, view: 'trips' },
    { name: 'Maintenance Log', icon: Wrench, view: 'maintenance' },
    { name: 'Fuel Logs', icon: Fuel, view: 'fuel' },
    { name: 'Expenses', icon: DollarSign, view: 'expenses' },
    { name: 'Reports', icon: BarChart3, view: 'reports' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 flex flex-col border-r border-slate-800">
        {/* Brand Logo Header */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 gap-2.5">
          <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="text-white font-bold tracking-tight text-lg">TransitOps</span>
            <span className="text-xs text-indigo-400 block font-medium -mt-1">Management Suite</span>
          </div>
        </div>

        {/* Navigation Options */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.view;
            return (
              <button
                key={item.name}
                onClick={() => setCurrentView(item.view)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Framework Content Panel */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Control Area */}
        <header className="h-16 bg-white border-b border-gray-100 px-8 flex items-center justify-between shadow-sm z-10">
          {/* Quick Hackathon Role Mock Simulator Selector */}
          <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            <ShieldCheck className="h-4 w-4 text-slate-600" />
            <span className="text-xs font-semibold text-slate-600 mr-1">Active Role:</span>
            <select 
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
            >
              {roles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs font-semibold text-gray-400 block uppercase">Logged In As</span>
              <span className="text-sm font-bold text-gray-700">Bhargav</span>
            </div>
            <div className="h-9 w-9 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
              B
            </div>
          </div>
        </header>

        {/* Content View Canvas Area */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}