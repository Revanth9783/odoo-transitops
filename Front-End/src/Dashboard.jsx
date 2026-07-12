import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Truck,
    Users,
    Wrench,
    Compass,
    Clock,
    TrendingUp,
    AlertTriangle
} from "lucide-react";

export default function Dashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [activeTrips, setActiveTrips] = useState([]);

    useEffect(() => {

        loadDashboard();
        loadTrips();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await axios.get(
                "http://localhost:8080/api/dashboard"
            );

            setDashboard(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const loadTrips = async () => {

        try {

            const response = await axios.get(
                "http://localhost:8080/api/trips"
            );

            setActiveTrips(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const kpis = dashboard ? [

        {
            id: 1,
            name: "Total Vehicles",
            value: dashboard.totalVehicles,
            icon: Truck,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },

        {
            id: 2,
            name: "Available Vehicles",
            value: dashboard.availableVehicles,
            icon: Truck,
            color: "text-green-600",
            bg: "bg-green-50"
        },

        {
            id: 3,
            name: "Drivers Available",
            value: dashboard.availableDrivers,
            icon: Users,
            color: "text-teal-600",
            bg: "bg-teal-50"
        },

        {
            id: 4,
            name: "Active Trips",
            value: dashboard.activeTrips,
            icon: Compass,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        },

        {
            id: 5,
            name: "Completed Trips",
            value: dashboard.completedTrips,
            icon: Clock,
            color: "text-purple-600",
            bg: "bg-purple-50"
        },

        {
            id: 6,
            name: "Vehicles On Trip",
            value: dashboard.vehiclesOnTrip,
            icon: Truck,
            color: "text-orange-600",
            bg: "bg-orange-50"
        },

        {
            id: 7,
            name: "Total Drivers",
            value: dashboard.totalDrivers,
            icon: TrendingUp,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        }

    ] : [];

    return (

        <div className="space-y-6">

            <div>

                <h1 className="text-2xl font-bold text-gray-900">
                    Operational Dashboard
                </h1>

                <p className="text-sm text-gray-500">
                    Real-time fleet performance metrics and monitoring.
                </p>

            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                {kpis.map((kpi) => {

                    const Icon = kpi.icon;

                    return (

                        <div
                            key={kpi.id}
                            className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between"
                        >

                            <div className="space-y-1">

                                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    {kpi.name}
                                </span>

                                <div className="text-2xl font-bold text-gray-900">
                                    {kpi.value}
                                </div>

                            </div>

                            <div className={`p-3 rounded-lg ${kpi.bg}`}>
                                <Icon className={`h-6 w-6 ${kpi.color}`} />
                            </div>

                        </div>

                    );

                })}

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">

            <div className="flex justify-between items-center mb-4">

            <h2 className="text-lg font-bold text-gray-900">
            Active Live Trips
            </h2>

            <span className="px-2.5 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
            Live
            </span>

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
                {activeTrips.length > 0 ? (

                    activeTrips.map((trip) => (

                        <tr
                            key={trip.id}
                            className="hover:bg-gray-50 transition-colors"
                        >

                            <td className="py-3 px-4 font-mono text-xs font-bold text-indigo-600">
                                {trip.tripCode}
                            </td>

                            <td className="py-3 px-4 font-medium">
                                {trip.driverName}
                            </td>

                            <td className="py-3 px-4 text-gray-500">
                                {trip.vehicleNumber}
                            </td>

                            <td className="py-3 px-4">
                                {trip.source} → {trip.destination}
                            </td>

                            <td className="py-3 px-4 font-semibold text-gray-900">
                                {trip.cargoWeight} kg
                            </td>

                        </tr>

                    ))

                ) : (

                    <tr>

                        <td
                            colSpan="5"
                            className="text-center py-8 text-gray-500"
                        >
                            No Trips Available
                        </td>

                    </tr>

                )}
            </tbody>

            </table>

            </div>

            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">

                <h2 className="text-lg font-bold text-gray-900">
                    Compliance & System Alerts
                </h2>

                <div className="space-y-3">

                    <div className="flex gap-3 p-3 bg-red-50 text-red-800 rounded-lg border border-red-100 text-xs">

                        <AlertTriangle className="h-5 w-5 flex-shrink-0 text-red-600"/>

                        <div>

                            <span className="font-semibold block">
                                Driver License Expiring Soon
                            </span>

                            Please verify driver license expiry dates before assigning new trips.

                        </div>

                    </div>

                    <div className="flex gap-3 p-3 bg-amber-50 text-amber-800 rounded-lg border border-amber-100 text-xs">

                        <Wrench className="h-5 w-5 flex-shrink-0 text-amber-600"/>

                        <div>

                            <span className="font-semibold block">
                                Maintenance Reminder
                            </span>

                            Vehicles scheduled for maintenance should be serviced before dispatch.

                        </div>

                    </div>

                </div>

            </div>

            </div>

            </div>

                );

            }
