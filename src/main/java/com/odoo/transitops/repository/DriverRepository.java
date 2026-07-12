package com.odoo.transitops.repository;

import com.odoo.transitops.entity.Driver;
import com.odoo.transitops.enums.DriverStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DriverRepository extends JpaRepository<Driver, Long> {

    Optional<Driver> findByLicenseNumber(String licenseNumber);

    Optional<Driver> findByEmail(String email);

    Optional<Driver> findByPhone(String phone);

    boolean existsByLicenseNumber(String licenseNumber);

    boolean existsByEmail(String email);

    boolean existsByPhone(String phone);

    List<Driver> findByStatus(DriverStatus status);

}