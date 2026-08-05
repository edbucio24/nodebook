import type { Graph } from "../graph/Graph";
import type { SVGRenderer } from "../render/svgrenderer";

const SVG_NS = "http://www.w3.org/2000/svg" as const;

export type Mode = "move" | "connect";

export class InteractionController {
  private svg: SVGSVGElement;
  private graph: Graph;
  private renderer: SVGRenderer;
  private mode: Mode = "move";

  // connect mode state
  private drawingFromVertexId: string | null = null;
  private tempLine: SVGLineElement | null = null;

  // move mode state
  private draggingVertexId: string | null = null;
  private dragOffsetX = 0;
  private dragOffsetY = 0;

  // prevents a stray "add vertex" click firing right after a drag ends
  private suppressNextClick = false;

  constructor(svg: SVGSVGElement, graph: Graph, renderer: SVGRenderer) {
    this.svg = svg;
    this.graph = graph;
    this.renderer = renderer;
    this.attachListeners();
  }

  setMode(mode: Mode): void {
    this.mode = mode;
  }

  private attachListeners(): void {
    this.svg.addEventListener("mousedown", this.onMouseDown);
    this.svg.addEventListener("mousemove", this.onMouseMove);
    this.svg.addEventListener("mouseup", this.onMouseUp);
    this.svg.addEventListener("click", this.onClick);
  }

  private vertexIdFromTarget(target: EventTarget | null): string | null {
    if (!(target instanceof Element)) return null;
    const group = target.closest("[data-vertex-id]");
    return group ? group.getAttribute("data-vertex-id") : null;
  }

  private svgCoords(event: MouseEvent): { x: number; y: number } {
    const rect = this.svg.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  private onMouseDown = (event: MouseEvent): void => {
    const vertexId = this.vertexIdFromTarget(event.target);
    if (!vertexId) return;

    event.stopPropagation();
    this.suppressNextClick = true;

    if (this.mode === "connect") {
      this.drawingFromVertexId = vertexId;
      const vertex = this.graph.vertices.get(vertexId)!;
      this.tempLine = document.createElementNS(SVG_NS, "line");
      this.tempLine.setAttribute("x1", String(vertex.x));
      this.tempLine.setAttribute("y1", String(vertex.y));
      this.tempLine.setAttribute("x2", String(vertex.x));
      this.tempLine.setAttribute("y2", String(vertex.y));
      this.tempLine.setAttribute("stroke", "#999");
      this.tempLine.setAttribute("stroke-width", "2");
      this.tempLine.setAttribute("stroke-dasharray", "4");
      this.svg.appendChild(this.tempLine);
    } else {
      // move mode
      const vertex = this.graph.vertices.get(vertexId)!;
      const { x, y } = this.svgCoords(event);
      this.draggingVertexId = vertexId;
      this.dragOffsetX = vertex.x - x;
      this.dragOffsetY = vertex.y - y;
    }
  };

  private onMouseMove = (event: MouseEvent): void => {
    if (this.mode === "connect" && this.drawingFromVertexId && this.tempLine) {
      const { x, y } = this.svgCoords(event);
      this.tempLine.setAttribute("x2", String(x));
      this.tempLine.setAttribute("y2", String(y));
      return;
    }

    if (this.mode === "move" && this.draggingVertexId) {
      const { x, y } = this.svgCoords(event);
      this.graph.moveVertex(
        this.draggingVertexId,
        x + this.dragOffsetX,
        y + this.dragOffsetY
      );
      this.renderer.render();
    }
  };

  private onMouseUp = (event: MouseEvent): void => {
    if (this.mode === "connect" && this.drawingFromVertexId) {
      const targetVertexId = this.vertexIdFromTarget(event.target);
      if (this.tempLine) {
        this.tempLine.remove();
        this.tempLine = null;
      }
      if (targetVertexId) {
        this.graph.addEdge(this.drawingFromVertexId, targetVertexId);
        this.renderer.render();
      }
      this.drawingFromVertexId = null;
    }

    if (this.mode === "move" && this.draggingVertexId) {
      this.draggingVertexId = null;
    }
  };

  private onClick = (event: MouseEvent): void => {
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }
    const vertexId = this.vertexIdFromTarget(event.target);
    if (vertexId) return;

    const { x, y } = this.svgCoords(event);
    this.graph.addVertex(x, y);
    this.renderer.render();
  };
}