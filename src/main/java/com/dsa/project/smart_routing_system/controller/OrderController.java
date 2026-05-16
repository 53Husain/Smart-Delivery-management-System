package com.dsa.project.smart_routing_system.controller;

import com.dsa.project.smart_routing_system.model.Order;
import com.dsa.project.smart_routing_system.repository.OrderRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    // =========================
    // CREATE ORDER
    // =========================
    @PostMapping("/orders")
    public Order createOrder(@RequestBody Order order) {

        order.setStatus("Pending");

        return orderRepository.save(order);
    }

    // =========================
    // ADMIN -> GET ALL ORDERS
    // =========================
    @GetMapping("/orders")
    public List<Order> getAllOrders() {

        return orderRepository.findAll();
    }

    // =========================
    // USER -> GET OWN ORDERS
    // =========================
    @GetMapping("/orders/user/{username}")
    public List<Order> getUserOrders(@PathVariable String username) {

        return orderRepository.findByUsername(username);
    }

    // =========================
    // UPDATE ORDER STATUS
    // =========================
    @PutMapping("/orders/{id}/status")
    public Order updateStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {

        Order order = orderRepository.findById(id).orElseThrow();

        order.setStatus(status);

        return orderRepository.save(order);
    }

    // =========================
    // DELETE ORDER
    // =========================
    @DeleteMapping("/orders/{id}")
    public String deleteOrder(@PathVariable Long id) {

        orderRepository.deleteById(id);

        return "Order Deleted Successfully";
    }

    // =========================
    // ADMIN DASHBOARD STATS
    // =========================
    @GetMapping("/stats")
    public Stats getStats() {

        List<Order> orders = orderRepository.findAll();

        int total = orders.size();

        int pending = 0;
        int delivered = 0;
        int cancelled = 0;

        for (Order order : orders) {

            if (order.getStatus() == null) {
                continue;
            }

            if (order.getStatus().equalsIgnoreCase("Pending")) {
                pending++;
            }

            if (order.getStatus().equalsIgnoreCase("Delivered")) {
                delivered++;
            }

            if (order.getStatus().equalsIgnoreCase("Cancelled")) {
                cancelled++;
            }
        }

        return new Stats(total, pending, delivered, cancelled);
    }

    // =========================
    // INNER CLASS FOR STATS
    // =========================
    static class Stats {

        public int totalOrders;
        public int pendingOrders;
        public int deliveredOrders;
        public int cancelledOrders;

        public Stats(
                int totalOrders,
                int pendingOrders,
                int deliveredOrders,
                int cancelledOrders
        ) {

            this.totalOrders = totalOrders;
            this.pendingOrders = pendingOrders;
            this.deliveredOrders = deliveredOrders;
            this.cancelledOrders = cancelledOrders;
        }
    }
}