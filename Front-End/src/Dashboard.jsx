import React from 'react';
import { 
  Truck, 
  Users, 
  Wrench, 
  Compass, 
  Clock, 
  TrendingUp, 
  AlertTriangle 
} from 'lucide-react';

export default function Dashboard() {
  const kpis = [
    { id: 1, name: 'Active Vehicles', value: '18', icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 2, name: 'Available Vehicles', value: '32', icon: Truck, color: 'text-green-600', bg: 'bg-green-50' },
    { id: 3, name: 'Vehicles In Maintenance', value: '5', icon: Wrench, color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 4, name: 'Active Trips', value: '14', icon: Compass, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { id: 5, name: 'Pending Trips', value: '4', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 6, name: 'Drivers On Duty', value: '22', icon: Users, color: 'text-teal-600', bg: 'bg-teal-50' },
    { id: 7, name: 'Fleet Utilization %', value: '78.5%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const activeTrips = [
    { id: 'TRP-1042', driver: 'Alex Kumar', vehicle: 'MH-12-QW-8943', route: 'Mumbai → Pune', status: 'DISPATCHED', load: '450 kg' },
    { id: 'TRP-1043', driver: 'Rajesh Singh', vehicle: 'DL-01-AB-1122', route: 'Delhi → Jaipur', status: 'DISPATCHED', load: '1200 kg' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Operational Dashboard</h1>
        <p className="text-sm text-gray-500">Real-time fleet performance metrics and monitoring.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">{kpi.name}</span>
                <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
              </div>
              <div className={`p-3 rounded-lg ${kpi.bg}`}>
                <Icon className={`h-6 w-6 ${kpi.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Monitoring Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Trips Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">Active Live Trips</h2>
            <span className="px-2.5 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full animate-pulse">Live</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50">
                  <th className="py-3 px-4">Trip ID</th>
                  <th className="py-3 px-4">Driver</th>
                  <th className="py-3 px-4">Vehicle</th>
                  <th className="py-3 px-4">Route</th>
                  <th className="py-3 px-4">Cargo Weight</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                {activeTrips.map((trip) => (
                  <tr key={trip.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-mono text-xs font-bold text-indigo-600">{trip.id}</td>
                    <td className="py-3 px-4 font-medium">{trip.driver}</td>
                    <td className="py-3 px-4 text-gray-500">{trip.vehicle}</td>
                    <td className="py-3 px-4">{trip.route}</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">{trip.load}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick System Status & Alerts */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Compliance & System Alerts</h2>
          <div className="space-y-3">
            <div className="flex gap-3 p-3 bg-red-50 text-red-800 rounded-lg border border-red-100 text-xs">
              <AlertTriangle className="h-5 w-5 flex-shrink-0 text-red-600" />
              <div>
                <span className="font-semibold block">Driver License Expiring Soon</span>
                Driver Rajesh Singh's license expires in 4 days. Mandatory rules will block assignment next week!
              </div>
            </div>
            <div className="flex gap-3 p-3 bg-amber-50 text-amber-800 rounded-lg border border-amber-100 text-xs">
              <Wrench className="h-5 w-5 flex-shrink-0 text-amber-600" />
              <div>
                <span className="font-semibold block">Scheduled Maintenance Overdue</span>
                Vehicle MH-12-QW-8943 requires an oil change service log update.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}