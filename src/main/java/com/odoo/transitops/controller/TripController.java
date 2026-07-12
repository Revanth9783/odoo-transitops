package com.odoo.transitops.controller;

import com.odoo.transitops.dto.TripRequest;
import com.odoo.transitops.dto.TripResponse;
import com.odoo.transitops.enums.TripStatus;
import com.odoo.transitops.service.TripService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trips")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TripController {

    private final TripService tripService;

    // Create Trip
    @PostMapping
    public ResponseEntity<TripResponse> createTrip(
            @Valid @RequestBody TripRequest request) {

        return ResponseEntity.ok(tripService.createTrip(request));
    }

    // Get All Trips
    @GetMapping
    public ResponseEntity<List<TripResponse>> getAllTrips() {

        return ResponseEntity.ok(tripService.getAllTrips());
    }

    // Get Trip By Id
    @GetMapping("/{id}")
    public ResponseEntity<TripResponse> getTripById(
            @PathVariable Long id) {

        return ResponseEntity.ok(tripService.getTrip(id));
    }

    // Update Trip
    @PutMapping("/{id}")
    public ResponseEntity<TripResponse> updateTrip(
            @PathVariable Long id,
            @Valid @RequestBody TripRequest request) {

        return ResponseEntity.ok(tripService.updateTrip(id, request));
    }

    // Delete Trip
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTrip(
            @PathVariable Long id) {

        tripService.deleteTrip(id);

        return ResponseEntity.ok("Trip deleted successfully.");
    }

    // Start Trip
    @PatchMapping("/{id}/start")
    public ResponseEntity<TripResponse> startTrip(
            @PathVariable Long id) {

        return ResponseEntity.ok(tripService.startTrip(id));
    }

    // Complete Trip
    @PatchMapping("/{id}/complete")
    public ResponseEntity<TripResponse> completeTrip(
            @PathVariable Long id) {

        return ResponseEntity.ok(tripService.completeTrip(id));
    }

    // Get Trips By Status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<TripResponse>> getTripsByStatus(
            @PathVariable TripStatus status) {

        return ResponseEntity.ok(tripService.getTripsByStatus(status));
    }

}