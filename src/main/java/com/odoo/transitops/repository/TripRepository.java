package com.odoo.transitops.repository;

import com.odoo.transitops.entity.Trip;
import com.odoo.transitops.enums.TripStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {

    Optional<Trip> findByTripCode(String tripCode);

    boolean existsByTripCode(String tripCode);

    List<Trip> findByStatus(TripStatus status);

}