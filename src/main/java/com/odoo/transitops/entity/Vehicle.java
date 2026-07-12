package com.odoo.transitops.entity;

import com.odoo.transitops.enums.VehicleStatus;
import com.odoo.transitops.enums.VehicleType;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "vehicles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Vehicle number is required")
    @Pattern(
            regexp = "^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$",
            message = "Invalid vehicle number"
    )
    @Column(nullable = false, unique = true)
    private String vehicleNumber;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VehicleType vehicleType;

    @NotBlank(message = "Brand is required")
    @Column(nullable = false)
    private String brand;

    @NotBlank(message = "Model is required")
    @Column(nullable = false)
    private String model;

    @NotNull(message = "Manufacturing year is required")
    @Min(1990)
    @Max(2100)
    @Column(nullable = false)
    private Integer manufacturingYear;

    @NotNull(message = "Capacity is required")
    @Positive
    @Column(nullable = false)
    private Integer capacity;

    @NotNull(message = "Current mileage is required")
    @PositiveOrZero
    @Column(nullable = false)
    private Double currentMileage;

    @NotBlank(message = "Current location is required")
    @Column(nullable = false)
    private String currentLocation;

    private LocalDate lastServiceDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VehicleStatus status;

}