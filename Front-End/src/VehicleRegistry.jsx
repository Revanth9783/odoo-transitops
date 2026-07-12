import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, Truck } from 'lucide-react';

export default function VehicleRegistry() {
  // Mock data to visualize the UI before connecting to your Spring Boot API
  const [vehicles, setVehicles] = useState([
    { id: 1, regNo: 'MH-12-QW-8943', name: 'Tata Ace Gold', type: 'Light Truck', capacity: '750 kg', status: 'AVAILABLE' },
    { id: 2, regNo: 'DL-01-AB-1122', name: 'Ashok Leyland Dost', type: 'Mini Truck', capacity: '1250 kg', status: 'ON_TRIP' },
    { id: 3, regNo: 'KA-05-XY-9988', name: 'Mahindra Bolero Pik-Up', type: 'Pickup', capacity: '1000 kg', status: 'IN_SHOP' },
    { id: 4, regNo: 'TN-09-CD-4455', name: 'Tata 407', type: 'Heavy Truck', capacity: '2500 kg', status: 'RETIRED' },
  ]);

  // Helper to color-code the business rule statuses
  const getStatusBadge = (status) => {
    switch (status) {
      case 'AVAILABLE': return <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Available</span>;
      case 'ON_TRIP': return <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">On Trip</span>;
      case 'IN_SHOP': return <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-semibold">In Shop</span>;
      case 'RETIRED': return <span className="px-2.5 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">Retired</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vehicle Registry</h1>
          <p className="text-sm text-gray-500">Manage your fleet assets, capacities, and current statuses.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
          <Plus className="h-4 w-4" />
          Register Vehicle
        </button>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="relative w-64">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search vehicles..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">Vehicle Info</th>
                <th className="px-6 py-4">Reg Number</th>
                <th className="px-6 py-4">Max Capacity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                        <Truck className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{vehicle.name}</div>
                        <div className="text-xs text-gray-500">{vehicle.type}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono font-medium text-gray-600">{vehicle.regNo}</td>
                  <td className="px-6 py-4 font-semibold text-gray-700">{vehicle.capacity}</td>
                  <td className="px-6 py-4">{getStatusBadge(vehicle.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-indigo-600 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}