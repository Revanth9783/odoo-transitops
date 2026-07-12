package com.odoo.transitops.controller;

import com.odoo.transitops.dto.MaintenanceRequest;
import com.odoo.transitops.dto.MaintenanceResponse;
import com.odoo.transitops.enums.MaintenanceStatus;
import com.odoo.transitops.service.MaintenanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    @PostMapping
    public ResponseEntity<MaintenanceResponse> createMaintenance(
            @Valid @RequestBody MaintenanceRequest request) {

        return ResponseEntity.ok(
                maintenanceService.createMaintenance(request));
    }

    @GetMapping
    public ResponseEntity<List<MaintenanceResponse>> getAllMaintenance() {

        return ResponseEntity.ok(
                maintenanceService.getAllMaintenance());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MaintenanceResponse> getMaintenance(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                maintenanceService.getMaintenance(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MaintenanceResponse> updateMaintenance(
            @PathVariable Long id,
            @Valid @RequestBody MaintenanceRequest request) {

        return ResponseEntity.ok(
                maintenanceService.updateMaintenance(id, request));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<MaintenanceResponse> completeMaintenance(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                maintenanceService.completeMaintenance(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteMaintenance(
            @PathVariable Long id) {

        maintenanceService.deleteMaintenance(id);

        return ResponseEntity.ok("Maintenance deleted successfully.");
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<MaintenanceResponse>> getByStatus(
            @PathVariable MaintenanceStatus status) {

        return ResponseEntity.ok(
                maintenanceService.getMaintenanceByStatus(status));
    }

}