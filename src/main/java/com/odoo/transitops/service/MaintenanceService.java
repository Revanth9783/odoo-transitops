package com.odoo.transitops.service;

import com.odoo.transitops.dto.MaintenanceRequest;
import com.odoo.transitops.dto.MaintenanceResponse;
import com.odoo.transitops.entity.Maintenance;
import com.odoo.transitops.entity.Vehicle;
import com.odoo.transitops.enums.MaintenanceStatus;
import com.odoo.transitops.enums.VehicleStatus;
import com.odoo.transitops.exception.ResourceNotFoundException;
import com.odoo.transitops.repository.MaintenanceRepository;
import com.odoo.transitops.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MaintenanceService {

    private final MaintenanceRepository maintenanceRepository;
    private final VehicleRepository vehicleRepository;

    // Create Maintenance
    public MaintenanceResponse createMaintenance(MaintenanceRequest request) {

        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Vehicle not found with id : " + request.getVehicleId()));

        vehicle.setStatus(VehicleStatus.UNDER_MAINTENANCE);
        vehicleRepository.save(vehicle);

        Maintenance maintenance = Maintenance.builder()
                .vehicle(vehicle)
                .maintenanceDate(request.getMaintenanceDate())
                .garageName(request.getGarageName())
                .description(request.getDescription())
                .cost(request.getCost())
                .status(MaintenanceStatus.SCHEDULED)
                .build();

        return mapToResponse(maintenanceRepository.save(maintenance));
    }

    // Get All
    public List<MaintenanceResponse> getAllMaintenance() {

        return maintenanceRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Get By Id
    public MaintenanceResponse getMaintenance(Long id) {

        Maintenance maintenance = maintenanceRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Maintenance not found with id : " + id));

        return mapToResponse(maintenance);
    }

    // Update
    public MaintenanceResponse updateMaintenance(Long id,
                                                 MaintenanceRequest request) {

        Maintenance maintenance = maintenanceRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Maintenance not found with id : " + id));

        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Vehicle not found with id : " + request.getVehicleId()));

        maintenance.setVehicle(vehicle);
        maintenance.setMaintenanceDate(request.getMaintenanceDate());
        maintenance.setGarageName(request.getGarageName());
        maintenance.setDescription(request.getDescription());
        maintenance.setCost(request.getCost());

        return mapToResponse(maintenanceRepository.save(maintenance));
    }

    // Complete Maintenance
    public MaintenanceResponse completeMaintenance(Long id) {

        Maintenance maintenance = maintenanceRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Maintenance not found with id : " + id));

        maintenance.setStatus(MaintenanceStatus.COMPLETED);

        Vehicle vehicle = maintenance.getVehicle();
        vehicle.setStatus(VehicleStatus.AVAILABLE);

        vehicleRepository.save(vehicle);

        return mapToResponse(maintenanceRepository.save(maintenance));
    }

    // Delete
    public void deleteMaintenance(Long id) {

        Maintenance maintenance = maintenanceRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Maintenance not found with id : " + id));

        maintenanceRepository.delete(maintenance);
    }

    // Get By Status
    public List<MaintenanceResponse> getMaintenanceByStatus(MaintenanceStatus status) {

        return maintenanceRepository.findByStatus(status)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // DTO Mapping
    private MaintenanceResponse mapToResponse(Maintenance maintenance) {

        return MaintenanceResponse.builder()
                .id(maintenance.getId())
                .vehicleNumber(maintenance.getVehicle().getVehicleNumber())
                .maintenanceDate(maintenance.getMaintenanceDate())
                .garageName(maintenance.getGarageName())
                .description(maintenance.getDescription())
                .cost(maintenance.getCost())
                .status(maintenance.getStatus())
                .build();
    }
}