package com.odoo.transitops.service;

import com.odoo.transitops.dto.TripRequest;
import com.odoo.transitops.dto.TripResponse;
import com.odoo.transitops.entity.Driver;
import com.odoo.transitops.entity.Trip;
import com.odoo.transitops.entity.Vehicle;
import com.odoo.transitops.enums.DriverStatus;
import com.odoo.transitops.enums.TripStatus;
import com.odoo.transitops.enums.VehicleStatus;
import com.odoo.transitops.exception.DuplicateResourceException;
import com.odoo.transitops.exception.ResourceNotFoundException;
import com.odoo.transitops.repository.DriverRepository;
import com.odoo.transitops.repository.TripRepository;
import com.odoo.transitops.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TripService {

    private final TripRepository tripRepository;
    private final VehicleRepository vehicleRepository;
    private final DriverRepository driverRepository;

    // ===========================
    // CREATE TRIP
    // ===========================
    public TripResponse createTrip(TripRequest request) {

        if (tripRepository.existsByTripCode(request.getTripCode())) {
            throw new DuplicateResourceException("Trip code already exists.");
        }

        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Vehicle not found with id : "
                                + request.getVehicleId()));

        Driver driver = driverRepository.findById(request.getDriverId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Driver not found with id : "
                                + request.getDriverId()));

        if (vehicle.getStatus() != VehicleStatus.AVAILABLE) {
            throw new IllegalStateException("Vehicle is not available.");
        }

        if (driver.getStatus() != DriverStatus.AVAILABLE) {
            throw new IllegalStateException("Driver is not available.");
        }

        if (driver.getLicenseExpiryDate().isBefore(LocalDate.now())) {
            throw new IllegalStateException("Driver license has expired.");
        }

        Trip trip = Trip.builder()
                .tripCode(request.getTripCode())
                .source(request.getSource())
                .destination(request.getDestination())
                .startDate(request.getStartDate())
                .expectedEndDate(request.getExpectedEndDate())
                .distanceKm(request.getDistanceKm())
                .cargoDescription(request.getCargoDescription())
                .cargoWeight(request.getCargoWeight())
                .status(TripStatus.PLANNED)
                .vehicle(vehicle)
                .driver(driver)
                .build();

        Trip savedTrip = tripRepository.save(trip);

        return mapToResponse(savedTrip);
    }

    // ===========================
    // GET ALL TRIPS
    // ===========================
    public List<TripResponse> getAllTrips() {

        return tripRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ===========================
    // GET TRIP BY ID
    // ===========================
    public TripResponse getTrip(Long id) {

        Trip trip = tripRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Trip not found with id : " + id));

        return mapToResponse(trip);
    }

    // ===========================
    // UPDATE TRIP
    // ===========================
    public TripResponse updateTrip(Long id, TripRequest request) {

        Trip trip = tripRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Trip not found with id : " + id));

        if (trip.getStatus() == TripStatus.IN_PROGRESS) {
            throw new IllegalStateException("Cannot update a trip that is in progress.");
        }

        if (!trip.getTripCode().equals(request.getTripCode())
                && tripRepository.existsByTripCode(request.getTripCode())) {
            throw new DuplicateResourceException("Trip code already exists.");
        }

        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Vehicle not found with id : "
                                + request.getVehicleId()));

        Driver driver = driverRepository.findById(request.getDriverId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Driver not found with id : "
                                + request.getDriverId()));

        if (vehicle.getStatus() != VehicleStatus.AVAILABLE) {
            throw new IllegalStateException("Vehicle is not available.");
        }

        if (driver.getStatus() != DriverStatus.AVAILABLE) {
            throw new IllegalStateException("Driver is not available.");
        }

        if (driver.getLicenseExpiryDate().isBefore(LocalDate.now())) {
            throw new IllegalStateException("Driver license has expired.");
        }

        trip.setTripCode(request.getTripCode());
        trip.setSource(request.getSource());
        trip.setDestination(request.getDestination());
        trip.setStartDate(request.getStartDate());
        trip.setExpectedEndDate(request.getExpectedEndDate());
        trip.setDistanceKm(request.getDistanceKm());
        trip.setCargoDescription(request.getCargoDescription());
        trip.setCargoWeight(request.getCargoWeight());
        trip.setVehicle(vehicle);
        trip.setDriver(driver);

        Trip updatedTrip = tripRepository.save(trip);

        return mapToResponse(updatedTrip);
    }

    // ===========================
    // DELETE TRIP
    // ===========================
    public void deleteTrip(Long id) {

        Trip trip = tripRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Trip not found with id : " + id));

        if (trip.getStatus() == TripStatus.IN_PROGRESS) {
            throw new IllegalStateException("Cannot delete a trip that is in progress.");
        }

        tripRepository.delete(trip);
    }

    // ===========================
    // START TRIP
    // ===========================
    public TripResponse startTrip(Long id) {

        Trip trip = tripRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Trip not found with id : " + id));

        if (trip.getStatus() != TripStatus.PLANNED) {
            throw new IllegalStateException("Only planned trips can be started.");
        }

        Vehicle vehicle = trip.getVehicle();
        Driver driver = trip.getDriver();

        vehicle.setStatus(VehicleStatus.ON_TRIP);
        driver.setStatus(DriverStatus.ON_TRIP);

        vehicleRepository.save(vehicle);
        driverRepository.save(driver);

        trip.setStatus(TripStatus.IN_PROGRESS);

        Trip savedTrip = tripRepository.save(trip);

        return mapToResponse(savedTrip);
    }

    // ===========================
    // COMPLETE TRIP
    // ===========================
    public TripResponse completeTrip(Long id) {

        Trip trip = tripRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Trip not found with id : " + id));

        if (trip.getStatus() != TripStatus.IN_PROGRESS) {
            throw new IllegalStateException("Trip is not in progress.");
        }

        Vehicle vehicle = trip.getVehicle();
        Driver driver = trip.getDriver();

        vehicle.setStatus(VehicleStatus.AVAILABLE);
        driver.setStatus(DriverStatus.AVAILABLE);

        vehicleRepository.save(vehicle);
        driverRepository.save(driver);

        trip.setStatus(TripStatus.COMPLETED);
        trip.setActualEndDate(LocalDate.now());

        Trip savedTrip = tripRepository.save(trip);

        return mapToResponse(savedTrip);
    }

    // ===========================
    // GET TRIPS BY STATUS
    // ===========================
    public List<TripResponse> getTripsByStatus(TripStatus status) {

        return tripRepository.findByStatus(status)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ===========================
    // ENTITY -> DTO
    // ===========================
    private TripResponse mapToResponse(Trip trip) {

        return TripResponse.builder()
                .id(trip.getId())
                .tripCode(trip.getTripCode())
                .source(trip.getSource())
                .destination(trip.getDestination())
                .startDate(trip.getStartDate())
                .expectedEndDate(trip.getExpectedEndDate())
                .actualEndDate(trip.getActualEndDate())
                .distanceKm(trip.getDistanceKm())
                .cargoDescription(trip.getCargoDescription())
                .cargoWeight(trip.getCargoWeight())
                .vehicleNumber(trip.getVehicle().getVehicleNumber())
                .driverName(trip.getDriver().getName())
                .status(trip.getStatus())
                .build();
    }

}