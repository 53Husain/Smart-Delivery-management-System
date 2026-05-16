package com.dsa.project.smart_routing_system.repository;

import com.dsa.project.smart_routing_system.model.Driver;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DriverRepository extends JpaRepository<Driver, Long> {
    List<Driver> findByAvailableTrue();
}