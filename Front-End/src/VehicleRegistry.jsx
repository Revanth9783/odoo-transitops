import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Edit, Trash2, Search, Truck } from "lucide-react";

export default function VehicleRegistry() {

    const [vehicles, setVehicles] = useState([]);

    const [vehicle, setVehicle] = useState({
        vehicleNumber: "",
        vehicleType: "TRUCK",
        brand: "",
        model: "",
        manufacturingYear: "",
        capacity: "",
        currentMileage: "",
        currentLocation: "",
        lastServiceDate: "",
        status: "AVAILABLE"
    });

    useEffect(() => {
        loadVehicles();
    }, []);

    const loadVehicles = async () => {

        try {

            const response = await axios.get(
                "http://localhost:8080/api/vehicles"
            );

            setVehicles(response.data);

        } catch (error) {
            console.error(error);
        }

    };

    const saveVehicle = async () => {

        try {

            await axios.post(
                "http://localhost:8080/api/vehicles",
                vehicle
            );

            alert("Vehicle Registered Successfully");

            loadVehicles();

            setVehicle({
                vehicleNumber: "",
                vehicleType: "TRUCK",
                brand: "",
                model: "",
                manufacturingYear: "",
                capacity: "",
                currentMileage: "",
                currentLocation: "",
                lastServiceDate: "",
                status: "AVAILABLE"
            });

        } catch (error) {

            console.error(error);

            alert("Unable to register vehicle");

        }

    };

    const getStatusBadge = (status) => {

        switch (status) {

            case "AVAILABLE":
                return (
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        Available
                    </span>
                );

            case "ON_TRIP":
                return (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                        On Trip
                    </span>
                );

            case "UNDER_MAINTENANCE":
                return (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                        Maintenance
                    </span>
                );

            case "OUT_OF_SERVICE":
                return (
                    <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full">
                        Out Of Service
                    </span>
                );

            default:
                return status;

        }

    };

    return (

        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

                <h2 className="text-xl font-bold mb-4">
                    Register Vehicle
                </h2>

                <div className="grid grid-cols-2 gap-4">

                    <input
                        className="border rounded-lg p-2"
                        placeholder="Vehicle Number (TS09CD5678)"
                        value={vehicle.vehicleNumber}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, vehicleNumber: e.target.value.toUpperCase() })
                        }
                    />

                    <select
                        className="border rounded-lg p-2"
                        value={vehicle.vehicleType}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, vehicleType: e.target.value })
                        }
                    >
                        <option value="TRUCK">TRUCK</option>
                        <option value="MINI_TRUCK">MINI_TRUCK</option>
                        <option value="VAN">VAN</option>
                        <option value="BUS">BUS</option>
                    </select>

                    <input
                        className="border rounded-lg p-2"
                        placeholder="Brand"
                        value={vehicle.brand}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, brand: e.target.value })
                        }
                    />

                    <input
                        className="border rounded-lg p-2"
                        placeholder="Model"
                        value={vehicle.model}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, model: e.target.value })
                        }
                    />

                    <input
                        type="number"
                        className="border rounded-lg p-2"
                        placeholder="Manufacturing Year"
                        value={vehicle.manufacturingYear}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, manufacturingYear: e.target.value })
                        }
                    />

                    <input
                        type="number"
                        className="border rounded-lg p-2"
                        placeholder="Capacity"
                        value={vehicle.capacity}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, capacity: e.target.value })
                        }
                    />

                    <input
                        type="number"
                        className="border rounded-lg p-2"
                        placeholder="Current Mileage"
                        value={vehicle.currentMileage}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, currentMileage: e.target.value })
                        }
                    />

                    <input
                        className="border rounded-lg p-2"
                        placeholder="Current Location"
                        value={vehicle.currentLocation}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, currentLocation: e.target.value })
                        }
                    />

                    <input
                        type="date"
                        className="border rounded-lg p-2"
                        value={vehicle.lastServiceDate}
                        onChange={(e) =>
                            setVehicle({ ...vehicle, lastServiceDate: e.target.value })
                        }
                    />

                </div>

                <button
                    onClick={saveVehicle}
                    className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg flex items-center gap-2"
                >
                    <Plus size={18} />
                    Register Vehicle
                </button>

            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">

                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">

                    <div className="relative w-64">

                        <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search vehicles..."
                            className="w-full pl-9 pr-4 py-2 border rounded-lg"
                        />

                    </div>

                </div>

                <div className="overflow-x-auto">

                    <table className="min-w-full divide-y divide-gray-200">

                        <thead className="bg-gray-50">

                            <tr>

                                <th className="px-6 py-4 text-left">Vehicle</th>

                                <th className="px-6 py-4 text-left">Vehicle Number</th>

                                <th className="px-6 py-4 text-left">Capacity</th>

                                <th className="px-6 py-4 text-left">Status</th>

                                <th className="px-6 py-4 text-right">Actions</th>

                            </tr>

                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {vehicles.map((vehicle) => (

                                <tr key={vehicle.id}>

                                    <td className="px-6 py-4">

                                        <div className="flex items-center gap-3">

                                            <div className="bg-indigo-50 rounded-lg p-2">

                                                <Truck className="h-5 w-5 text-indigo-600"/>

                                            </div>

                                            <div>

                                                <div className="font-bold">

                                                    {vehicle.brand} {vehicle.model}

                                                </div>

                                                <div className="text-sm text-gray-500">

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

                                    <td className="px-6 py-4 text-right">

                                        <button className="mr-2 text-blue-600">

                                            <Edit size={18}/>

                                        </button>

                                        <button className="text-red-600">

                                            <Trash2 size={18}/>

                                        </button>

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