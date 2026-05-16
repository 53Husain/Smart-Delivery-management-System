package com.dsa.project.smart_routing_system.algorithm;

import com.dsa.project.smart_routing_system.model.*;

import java.util.*;

public class Dijkstra {

    public Map<Node, Integer> shortestPath(Graph graph, Node source) {

        Map<Node, Integer> distance = new HashMap<>();
        PriorityQueue<Node> pq = new PriorityQueue<>(Comparator.comparingInt(distance::get));

        for (Node node : graph.getNodes()) {
            distance.put(node, Integer.MAX_VALUE);
        }

        distance.put(source, 0);
        pq.add(source);

        while (!pq.isEmpty()) {
            Node current = pq.poll();

            for (Edge edge : graph.getAdjacencyList().get(current)) {
                Node neighbor = edge.getDestination();
                int newDist = distance.get(current) + edge.getWeight();

                if (newDist < distance.get(neighbor)) {
                    distance.put(neighbor, newDist);
                    pq.add(neighbor);
                }
            }
        }

        return distance;
    }
}