package com.odoo.transitops.entity;

import com.odoo.transitops.enums.DriverStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(
        name = "drivers",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "license_number"),
                @UniqueConstraint(columnNames = "email"),
                @UniqueConstraint(columnNames = "phone")
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Driver {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Driver name is required")
    @Column(nullable = false)
    private String name;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Invalid phone number")
    @Column(nullable = false)
    private String phone;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email")
    @Column(nullable = false)
    private String email;

    @NotBlank(message = "License number is required")
    @Column(name = "license_number", nullable = false)
    private String licenseNumber;

    @NotNull(message = "License expiry date is required")
    @Column(nullable = false)
    private LocalDate licenseExpiryDate;

    @NotNull(message = "Experience is required")
    @PositiveOrZero(message = "Experience cannot be negative")
    @Column(nullable = false)
    private Integer experienceYears;

    @NotBlank(message = "Address is required")
    @Column(nullable = false)
    private String address;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DriverStatus status;

}