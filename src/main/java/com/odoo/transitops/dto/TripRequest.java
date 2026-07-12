package com.odoo.transitops.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TripRequest {

    @NotBlank(message = "Trip code is required")
    private String tripCode;

    @NotBlank(message = "Source is required")
    private String source;

    @NotBlank(message = "Destination is required")
    private String destination;

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotNull(message = "Expected end date is required")
    private LocalDate expectedEndDate;

    @NotNull(message = "Distance is required")
    @Positive
    private Double distanceKm;

    @NotBlank(message = "Cargo description is required")
    private String cargoDescription;

    @NotNull(message = "Cargo weight is required")
    @Positive
    private Double cargoWeight;

    @NotNull(message = "Vehicle Id is required")
    private Long vehicleId;

    @NotNull(message = "Driver Id is required")
    private Long driverId;

}