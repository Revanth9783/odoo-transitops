package com.odoo.transitops.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {

    private long totalVehicles;
    private long availableVehicles;
    private long vehiclesOnTrip;

    private long totalDrivers;
    private long availableDrivers;
    private long driversOnTrip;

    private long totalTrips;
    private long plannedTrips;
    private long activeTrips;
    private long completedTrips;

}