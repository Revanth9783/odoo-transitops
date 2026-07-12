package com.odoo.transitops.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MaintenanceRequest {

    @NotNull
    private Long vehicleId;

    @NotNull
    private LocalDate maintenanceDate;

    @NotBlank
    private String garageName;

    @NotBlank
    private String description;

    @Positive
    private Double cost;

}