package com.odoo.transitops.controller;

import com.odoo.transitops.entity.Vehicle;
import com.odoo.transitops.enums.VehicleStatus;
import com.odoo.transitops.enums.VehicleType;
import com.odoo.transitops.service.VehicleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class VehicleController {

    private final VehicleService vehicleService;

    // Add Vehicle
    @PostMapping
    public Vehicle addVehicle(@Valid @RequestBody Vehicle vehicle) {
        return vehicleService.saveVehicle(vehicle);
    }

    // Get All Vehicles
    @GetMapping
    public List<Vehicle> getAllVehicles() {
        return vehicleService.getAllVehicles();
    }

    // Get Vehicle By Id
    @GetMapping("/{id}")
    public Vehicle getVehicleById(@PathVariable Long id) {
        return vehicleService.getVehicle(id);
    }

    // Update Vehicle
    @PutMapping("/{id}")
    public Vehicle updateVehicle(@PathVariable Long id,
                                 @Valid @RequestBody Vehicle vehicle) {

        return vehicleService.updateVehicle(id, vehicle);
    }

    // Delete Vehicle
    @DeleteMapping("/{id}")
    public String deleteVehicle(@PathVariable Long id) {

        vehicleService.deleteVehicle(id);

        return "Vehicle deleted successfully.";
    }

    // Get Vehicles By Status
    @GetMapping("/status/{status}")
    public List<Vehicle> getVehiclesByStatus(@PathVariable VehicleStatus status) {
        return vehicleService.getVehiclesByStatus(status);
    }

    // Get Vehicles By Type
    @GetMapping("/type/{type}")
    public List<Vehicle> getVehiclesByType(@PathVariable VehicleType type) {
        return vehicleService.getVehiclesByType(type);
    }

}