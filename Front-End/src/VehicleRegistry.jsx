import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Edit, Trash2, Search, Truck } from "lucide-react";

export default function VehicleRegistry() {

  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/vehicles");
      setVehicles(response.data);
    } catch (error) {
      console.error("Error loading vehicles:", error);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "AVAILABLE":
        return (
          <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
            Available
          </span>
        );

      case "ON_TRIP":
        return (
          <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
            On Trip
          </span>
        );

      case "UNDER_MAINTENANCE":
        return (
          <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-semibold">
            Maintenance
          </span>
        );

      case "OUT_OF_SERVICE":
        return (
          <span className="px-2.5 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">
            Out Of Service
          </span>
        );

      default:
        return (
          <span className="px-2.5 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Vehicle Registry
          </h1>

          <p className="text-sm text-gray-500">
            Manage your fleet assets, capacities and current statuses.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          <Plus className="h-4 w-4" />
          Register Vehicle
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">

        <div className="p-4 border-b border-gray-100 bg-gray-50/50">

          <div className="relative w-64">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-gray-400" />

            <input
              type="text"
              placeholder="Search vehicles..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg"
            />
          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="min-w-full divide-y divide-gray-200">

            <thead>

              <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase">

                <th className="px-6 py-4">Vehicle</th>
                <th className="px-6 py-4">Vehicle Number</th>
                <th className="px-6 py-4">Capacity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>

              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {vehicles.map((vehicle) => (

                <tr
                  key={vehicle.id}
                  className="hover:bg-gray-50"
                >

                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <div className="p-2 bg-indigo-50 rounded-lg">
                        <Truck className="h-5 w-5 text-indigo-600" />
                      </div>

                      <div>

                        <div className="font-bold">
                          {vehicle.brand} {vehicle.model}
                        </div>

                        <div className="text-xs text-gray-500">
                          {vehicle.vehicleType}
                        </div>

                      </div>

                    </div>

                  </td>

                  <td className="px-6 py-4 font-mono">
                    {vehicle.vehicleNumber}
                  </td>

                  <td className="px-6 py-4">
                    {vehicle.capacity}
                  </td>

                  <td className="px-6 py-4">
                    {getStatusBadge(vehicle.status)}
                  </td>

                  <td className="px-6 py-4">

                    <div className="flex justify-end gap-2">

                      <button className="p-1.5 text-gray-400 hover:text-indigo-600">
                        <Edit className="h-4 w-4" />
                      </button>

                      <button className="p-1.5 text-gray-400 hover:text-red-600">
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