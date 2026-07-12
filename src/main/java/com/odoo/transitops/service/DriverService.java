package com.odoo.transitops.service;

import com.odoo.transitops.entity.Driver;
import com.odoo.transitops.enums.DriverStatus;
import com.odoo.transitops.exception.DuplicateResourceException;
import com.odoo.transitops.exception.ResourceNotFoundException;
import com.odoo.transitops.repository.DriverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DriverService {

    private final DriverRepository driverRepository;

    // Add Driver
    public Driver saveDriver(Driver driver) {

        if (driverRepository.existsByLicenseNumber(driver.getLicenseNumber())) {
            throw new DuplicateResourceException("License number already exists.");
        }

        if (driverRepository.existsByEmail(driver.getEmail())) {
            throw new DuplicateResourceException("Email already exists.");
        }

        if (driverRepository.existsByPhone(driver.getPhone())) {
            throw new DuplicateResourceException("Phone number already exists.");
        }

        return driverRepository.save(driver);
    }

    // Get All Drivers
    public List<Driver> getAllDrivers() {
        return driverRepository.findAll();
    }

    // Get Driver By Id
    public Driver getDriver(Long id) {

        return driverRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Driver not found with id : " + id));
    }

    // Update Driver
    public Driver updateDriver(Long id, Driver updatedDriver) {

        Driver driver = getDriver(id);

        if (!driver.getLicenseNumber().equals(updatedDriver.getLicenseNumber())
                && driverRepository.existsByLicenseNumber(updatedDriver.getLicenseNumber())) {
            throw new DuplicateResourceException("License number already exists.");
        }

        if (!driver.getEmail().equals(updatedDriver.getEmail())
                && driverRepository.existsByEmail(updatedDriver.getEmail())) {
            throw new DuplicateResourceException("Email already exists.");
        }

        if (!driver.getPhone().equals(updatedDriver.getPhone())
                && driverRepository.existsByPhone(updatedDriver.getPhone())) {
            throw new DuplicateResourceException("Phone number already exists.");
        }

        driver.setName(updatedDriver.getName());
        driver.setPhone(updatedDriver.getPhone());
        driver.setEmail(updatedDriver.getEmail());
        driver.setLicenseNumber(updatedDriver.getLicenseNumber());
        driver.setLicenseExpiryDate(updatedDriver.getLicenseExpiryDate());
        driver.setExperienceYears(updatedDriver.getExperienceYears());
        driver.setAddress(updatedDriver.getAddress());
        driver.setStatus(updatedDriver.getStatus());

        return driverRepository.save(driver);
    }

    // Delete Driver
    public void deleteDriver(Long id) {

        Driver driver = getDriver(id);

        if (driver.getStatus() == DriverStatus.ON_TRIP) {
            throw new IllegalStateException("Driver is currently assigned to a trip.");
        }

        driverRepository.delete(driver);
    }

    // Get Drivers By Status
    public List<Driver> getDriversByStatus(DriverStatus status) {
        return driverRepository.findByStatus(status);
    }

}