package com.dsa.project.smart_routing_system.service;

import com.dsa.project.smart_routing_system.algorithm.Dijkstra;
import com.dsa.project.smart_routing_system.model.Driver;
import com.dsa.project.smart_routing_system.model.Graph;
import com.dsa.project.smart_routing_system.model.Node;
import com.dsa.project.smart_routing_system.repository.DriverRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class DriverService {

    @Autowired
    private DriverRepository driverRepository;

    public Driver assignDriver(String pickup, String drop) {

        Graph graph = buildGraph();

        Node source = graph.getNode(pickup);

        List<Driver> drivers = driverRepository.findByAvailableTrue();

        Driver nearestDriver = findNearestDriver(graph, source, drivers);

        if (nearestDriver == null) {
            return null;
        }

        nearestDriver.setAvailable(false);

        driverRepository.save(nearestDriver);

        return nearestDriver;
    }

    public Driver findNearestDriver(Graph graph,
                                    Node source,
                                    List<Driver> drivers) {

        Dijkstra dijkstra = new Dijkstra();

        Map<Node, Integer> distanceMap =
                dijkstra.shortestPath(graph, source);

        Driver nearestDriver = null;

        int minDistance = Integer.MAX_VALUE;

        for (Driver driver : drivers) {

            Node driverNode =
                    graph.getNode(driver.getLocation());

            if (driverNode == null) {
                continue;
            }

            int distance =
                    distanceMap.getOrDefault(
                            driverNode,
                            Integer.MAX_VALUE
                    );

            if (distance < minDistance) {

                minDistance = distance;

                nearestDriver = driver;
            }
        }

        return nearestDriver;
    }

    private Graph buildGraph() {

        Graph graph = new Graph();

        graph.addNode("Andheri");
        graph.addNode("Bandra");
        graph.addNode("Kurla");
        graph.addNode("Dadar");

        graph.addEdge("Andheri", "Bandra", 5);

        graph.addEdge("Andheri", "Kurla", 10);

        graph.addEdge("Bandra", "Dadar", 3);

        graph.addEdge("Kurla", "Dadar", 1);

        return graph;
    }
}