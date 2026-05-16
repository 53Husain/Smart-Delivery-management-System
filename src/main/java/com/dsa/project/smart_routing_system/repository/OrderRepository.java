package com.dsa.project.smart_routing_system.repository;

import com.dsa.project.smart_routing_system.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // FETCH ORDERS OF SPECIFIC USER
    List<Order> findByUsername(String username);
}