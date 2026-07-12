package com.odoo.transitops.dto;

import com.odoo.transitops.enums.MaintenanceStatus;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MaintenanceResponse {

    private Long id;

    private String vehicleNumber;

    private LocalDate maintenanceDate;

    private String garageName;

    private String description;

    private Double cost;

    private MaintenanceStatus status;

}