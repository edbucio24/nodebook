import type { Graph, Vertex, Edge } from "../graph/Graph";

const SVG_NS = "http://www.w3.org/2000/svg" as const;
const VERTEX_RADIUS = 18;

export class SVGRenderer {
  private svg: SVGSVGElement;
  private graph: Graph;

  constructor(svg: SVGSVGElement, graph: Graph) {
    this.svg = svg;
    this.graph = graph;
  }

  render(selectedVertexId: string | null = null): void {
    this.svg.innerHTML = "";

    for (const edge of this.graph.edges.values()) {
      this.drawEdge(edge);
    }
    for (const vertex of this.graph.vertices.values()) {
      this.drawVertex(vertex, vertex.id === selectedVertexId);
    }
  }

  private drawVertex(vertex: Vertex, isSelected: boolean): void {
    const group = document.createElementNS(SVG_NS, "g");
    group.setAttribute("data-vertex-id", vertex.id);
    group.style.cursor = "grab";

    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", String(vertex.x));
    circle.setAttribute("cy", String(vertex.y));
    circle.setAttribute("r", String(VERTEX_RADIUS));
    circle.setAttribute("fill", vertex.color);
    circle.setAttribute("stroke", isSelected ? "#ffb300" : "#222");
    circle.setAttribute("stroke-width", isSelected ? "4" : "2");

    const text = document.createElementNS(SVG_NS, "text");
    text.setAttribute("x", String(vertex.x));
    text.setAttribute("y", String(vertex.y));
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "central");
    text.setAttribute("fill", "#fff");
    text.setAttribute("font-size", "12");
    text.setAttribute("pointer-events", "none");
    text.textContent = vertex.label;

    group.appendChild(circle);
    group.appendChild(text);
    this.svg.appendChild(group);
  }

  private drawEdge(edge: Edge): void {
    const source = this.graph.vertices.get(edge.sourceId);
    const target = this.graph.vertices.get(edge.targetId);
    if (!source || !target) return;

    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("data-edge-id", edge.id);
    line.setAttribute("x1", String(source.x));
    line.setAttribute("y1", String(source.y));
    line.setAttribute("x2", String(target.x));
    line.setAttribute("y2", String(target.y));
    line.setAttribute("stroke", "#555");
    line.setAttribute("stroke-width", "2");
    line.style.cursor = "pointer";
    this.svg.appendChild(line);
  }
}