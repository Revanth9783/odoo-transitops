package com.odoo.transitops.dto;

import com.odoo.transitops.enums.TripStatus;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TripResponse {

    private Long id;

    private String tripCode;

    private String source;

    private String destination;

    private LocalDate startDate;

    private LocalDate expectedEndDate;

    private LocalDate actualEndDate;

    private Double distanceKm;

    private String cargoDescription;

    private Double cargoWeight;

    private String vehicleNumber;

    private String driverName;

    private TripStatus status;

}