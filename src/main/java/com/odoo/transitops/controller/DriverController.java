package com.odoo.transitops.controller;

import com.odoo.transitops.entity.Driver;
import com.odoo.transitops.enums.DriverStatus;
import com.odoo.transitops.service.DriverService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drivers")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DriverController {

    private final DriverService driverService;

    // Add Driver
    @PostMapping
    public ResponseEntity<Driver> addDriver(@Valid @RequestBody Driver driver) {
        return ResponseEntity.ok(driverService.saveDriver(driver));
    }

    // Get All Drivers
    @GetMapping
    public ResponseEntity<List<Driver>> getAllDrivers() {
        return ResponseEntity.ok(driverService.getAllDrivers());
    }

    // Get Driver By Id
    @GetMapping("/{id}")
    public ResponseEntity<Driver> getDriverById(@PathVariable Long id) {
        return ResponseEntity.ok(driverService.getDriver(id));
    }

    // Update Driver
    @PutMapping("/{id}")
    public ResponseEntity<Driver> updateDriver(@PathVariable Long id,
                                               @Valid @RequestBody Driver driver) {

        return ResponseEntity.ok(driverService.updateDriver(id, driver));
    }

    // Delete Driver
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteDriver(@PathVariable Long id) {

        driverService.deleteDriver(id);

        return ResponseEntity.ok("Driver deleted successfully.");
    }

    // Get Drivers By Status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Driver>> getDriversByStatus(@PathVariable DriverStatus status) {

        return ResponseEntity.ok(driverService.getDriversByStatus(status));
    }

}