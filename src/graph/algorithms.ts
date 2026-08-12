import type { Graph } from "./Graph";

export function vertexCount(graph: Graph): number {
  return graph.vertices.size;
}

export function edgeCount(graph: Graph): number {
  return graph.edges.size;
}

// A loop counts twice toward a vertex's degree (standard graph theory convention).
export function degreeOf(graph: Graph, vertexId: string): number {
  let degree = 0;
  for (const edge of graph.edges.values()) {
    if (edge.isLoop && edge.sourceId === vertexId) {
      degree += 2;
    } else if (edge.sourceId === vertexId || edge.targetId === vertexId) {
      degree += 1;
    }
  }
  return degree;
}

export function allDegrees(graph: Graph): Map<string, number> {
  const degrees = new Map<string, number>();
  for (const vertexId of graph.vertices.keys()) {
    degrees.set(vertexId, degreeOf(graph, vertexId));
  }
  return degrees;
}