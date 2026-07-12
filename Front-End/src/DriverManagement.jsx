import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DriverManagement() {

    const [drivers, setDrivers] = useState([]);

    useEffect(() => {
        loadDrivers();
    }, []);

    const loadDrivers = async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/drivers");
            setDrivers(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "AVAILABLE":
                return "green";
            case "ON_TRIP":
                return "blue";
            default:
                return "orange";
        }
    };

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-6">
                Driver Management
            </h1>

            <table className="min-w-full bg-white border rounded-lg">

                <thead className="bg-gray-100">

                <tr>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Phone</th>
                    <th className="p-3 text-left">License</th>
                    <th className="p-3 text-left">Experience</th>
                    <th className="p-3 text-left">Status</th>
                </tr>

                </thead>

                <tbody>

                {drivers.map(driver => (

                    <tr key={driver.id} className="border-t">

                        <td className="p-3">
                            {driver.name}
                        </td>

                        <td className="p-3">
                            {driver.phone}
                        </td>

                        <td className="p-3">
                            {driver.licenseNumber}
                        </td>

                        <td className="p-3">
                            {driver.experienceYears} Years
                        </td>

                        <td className="p-3">
                            <span
                                style={{
                                    color: "white",
                                    padding: "4px 10px",
                                    borderRadius: "20px",
                                    background: getStatusColor(driver.status)
                                }}
                            >
                                {driver.status}
                            </span>
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>
    );
}