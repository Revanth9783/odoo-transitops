package com.odoo.transitops.service;

import com.odoo.transitops.entity.Vehicle;
import com.odoo.transitops.enums.VehicleStatus;
import com.odoo.transitops.enums.VehicleType;
import com.odoo.transitops.exception.DuplicateResourceException;
import com.odoo.transitops.exception.ResourceNotFoundException;
import com.odoo.transitops.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository vehicleRepository;

    // Add Vehicle
    public Vehicle saveVehicle(Vehicle vehicle) {

        if (vehicleRepository.existsByVehicleNumber(vehicle.getVehicleNumber())) {
            throw new DuplicateResourceException("Vehicle number already exists.");
        }

        return vehicleRepository.save(vehicle);
    }

    // Get All Vehicles
    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    // Get Vehicle By Id
    public Vehicle getVehicle(Long id) {

        return vehicleRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Vehicle not found with id : " + id));
    }

    // Update Vehicle
    public Vehicle updateVehicle(Long id, Vehicle updatedVehicle) {

        Vehicle vehicle = getVehicle(id);

        if (!vehicle.getVehicleNumber().equals(updatedVehicle.getVehicleNumber())
                && vehicleRepository.existsByVehicleNumber(updatedVehicle.getVehicleNumber())) {

            throw new DuplicateResourceException("Vehicle number already exists.");
        }

        vehicle.setVehicleNumber(updatedVehicle.getVehicleNumber());
        vehicle.setVehicleType(updatedVehicle.getVehicleType());
        vehicle.setBrand(updatedVehicle.getBrand());
        vehicle.setModel(updatedVehicle.getModel());
        vehicle.setManufacturingYear(updatedVehicle.getManufacturingYear());
        vehicle.setCapacity(updatedVehicle.getCapacity());
        vehicle.setCurrentMileage(updatedVehicle.getCurrentMileage());
        vehicle.setCurrentLocation(updatedVehicle.getCurrentLocation());
        vehicle.setLastServiceDate(updatedVehicle.getLastServiceDate());
        vehicle.setStatus(updatedVehicle.getStatus());

        return vehicleRepository.save(vehicle);
    }

    // Delete Vehicle
    public void deleteVehicle(Long id) {

        Vehicle vehicle = getVehicle(id);

        if (vehicle.getStatus() == VehicleStatus.ON_TRIP) {
            throw new IllegalStateException("Vehicle is currently assigned to a trip.");
        }

        vehicleRepository.delete(vehicle);
    }

    // Get Vehicles By Status
    public List<Vehicle> getVehiclesByStatus(VehicleStatus status) {
        return vehicleRepository.findByStatus(status);
    }

    // Get Vehicles By Type
    public List<Vehicle> getVehiclesByType(VehicleType vehicleType) {
        return vehicleRepository.findByVehicleType(vehicleType);
    }
}