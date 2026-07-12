import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MaintenanceLog() {

    const [maintenanceList, setMaintenanceList] = useState([]);

    useEffect(() => {
        loadMaintenance();
    }, []);

    const loadMaintenance = async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/maintenance");
            setMaintenanceList(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "SCHEDULED":
                return "orange";
            case "COMPLETED":
                return "green";
            default:
                return "gray";
        }
    };

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-6">
                Maintenance Log
            </h1>

            <table className="min-w-full bg-white rounded-lg border">

                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-3 text-left">Vehicle</th>
                        <th className="p-3 text-left">Garage</th>
                        <th className="p-3 text-left">Date</th>
                        <th className="p-3 text-left">Cost</th>
                        <th className="p-3 text-left">Status</th>
                    </tr>
                </thead>

                <tbody>

                {maintenanceList.map((maintenance) => (

                    <tr key={maintenance.id} className="border-t">

                        <td className="p-3">
                            {maintenance.vehicleNumber}
                        </td>

                        <td className="p-3">
                            {maintenance.garageName}
                        </td>

                        <td className="p-3">
                            {maintenance.maintenanceDate}
                        </td>

                        <td className="p-3">
                            ₹ {maintenance.cost}
                        </td>

                        <td className="p-3">
                            <span
                                style={{
                                    background: getStatusColor(maintenance.status),
                                    color: "white",
                                    padding: "4px 10px",
                                    borderRadius: "20px"
                                }}
                            >
                                {maintenance.status}
                            </span>
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>
    );
}