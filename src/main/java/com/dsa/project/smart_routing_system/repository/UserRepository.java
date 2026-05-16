package com.dsa.project.smart_routing_system.repository;

import com.dsa.project.smart_routing_system.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);
}