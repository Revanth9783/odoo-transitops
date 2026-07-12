package com.odoo.transitops.service;

import com.odoo.transitops.dto.DashboardResponse;
import com.odoo.transitops.enums.DriverStatus;
import com.odoo.transitops.enums.TripStatus;
import com.odoo.transitops.enums.VehicleStatus;
import com.odoo.transitops.repository.DriverRepository;
import com.odoo.transitops.repository.TripRepository;
import com.odoo.transitops.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final VehicleRepository vehicleRepository;
    private final DriverRepository driverRepository;
    private final TripRepository tripRepository;

    public DashboardResponse getDashboardStats() {

        return DashboardResponse.builder()

                .totalVehicles(vehicleRepository.count())
                .availableVehicles(
                        vehicleRepository.findByStatus(VehicleStatus.AVAILABLE).size())
                .vehiclesOnTrip(
                        vehicleRepository.findByStatus(VehicleStatus.ON_TRIP).size())

                .totalDrivers(driverRepository.count())
                .availableDrivers(
                        driverRepository.findByStatus(DriverStatus.AVAILABLE).size())
                .driversOnTrip(
                        driverRepository.findByStatus(DriverStatus.ON_TRIP).size())

                .totalTrips(tripRepository.count())
                .plannedTrips(
                        tripRepository.findByStatus(TripStatus.PLANNED).size())
                .activeTrips(
                        tripRepository.findByStatus(TripStatus.IN_PROGRESS).size())
                .completedTrips(
                        tripRepository.findByStatus(TripStatus.COMPLETED).size())

                .build();
    }

}