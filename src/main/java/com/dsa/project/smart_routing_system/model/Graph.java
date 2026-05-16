package com.dsa.project.smart_routing_system.model;

import java.util.*;

public class Graph {

    private List<Node> nodes = new ArrayList<>();
    private Map<Node, List<Edge>> adjacencyList = new HashMap<>();

    public void addNode(String name) {
        Node node = new Node(name);
        nodes.add(node);
        adjacencyList.put(node, new ArrayList<>());
    }

    public Node getNode(String name) {
        for (Node node : nodes) {
            if (node.getName().equals(name)) {
                return node;
            }
        }
        return null;
    }

    public void addEdge(String src, String dest, int weight) {
        Node s = getNode(src);
        Node d = getNode(dest);

        adjacencyList.get(s).add(new Edge(d, weight));
        adjacencyList.get(d).add(new Edge(s, weight));
    }

    public List<Node> getNodes() {
        return nodes;
    }

    public Map<Node, List<Edge>> getAdjacencyList() {
        return adjacencyList;
    }
}