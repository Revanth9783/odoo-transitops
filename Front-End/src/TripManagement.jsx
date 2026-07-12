import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TripManagement() {

    const [trips, setTrips] = useState([]);

    useEffect(() => {
        loadTrips();
    }, []);

    const loadTrips = async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/trips");
            setTrips(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "PLANNED":
                return "orange";
            case "IN_PROGRESS":
                return "blue";
            case "COMPLETED":
                return "green";
            case "CANCELLED":
                return "red";
            default:
                return "gray";
        }
    };

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-6">
                Trip Management
            </h1>

            <table className="min-w-full bg-white rounded-lg border">

                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-3 text-left">Trip Code</th>
                        <th className="p-3 text-left">Route</th>
                        <th className="p-3 text-left">Driver</th>
                        <th className="p-3 text-left">Vehicle</th>
                        <th className="p-3 text-left">Status</th>
                    </tr>
                </thead>

                <tbody>

                    {trips.map((trip) => (

                        <tr key={trip.id} className="border-t">

                            <td className="p-3">
                                {trip.tripCode}
                            </td>

                            <td className="p-3">
                                {trip.source} → {trip.destination}
                            </td>

                            <td className="p-3">
                                {trip.driverName}
                            </td>

                            <td className="p-3">
                                {trip.vehicleNumber}
                            </td>

                            <td className="p-3">
                                <span
                                    style={{
                                        background: getStatusColor(trip.status),
                                        color: "white",
                                        padding: "4px 10px",
                                        borderRadius: "20px"
                                    }}
                                >
                                    {trip.status}
                                </span>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}