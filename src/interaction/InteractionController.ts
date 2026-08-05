import type { Graph } from "../graph/Graph";
import type { SVGRenderer } from "../render/svgrenderer";

const SVG_NS = "http://www.w3.org/2000/svg" as const;

export class InteractionController{
    private svg : SVGSVGElement;
    private graph: Graph;
    private renderer : SVGRenderer

    private drawingFromVertexId:string | null = null;
    private tempLine :SVGLineElement | null = null;

    constructor(svg:SVGSVGElement,graph:Graph,renderer:SVGRenderer){
        this.svg = svg;
        this.graph = graph;
        this.renderer = renderer;
        this.attachListeners();
    }
    
    private attachListeners():void{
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
    if (!vertexId) return; // mousedown on empty canvas — handled by onClick instead

    // stop this from also triggering the "click empty canvas = add vertex" handler
    event.stopPropagation();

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
  };

  private onMouseMove = (event: MouseEvent): void => {
    if (!this.drawingFromVertexId || !this.tempLine) return;
    const { x, y } = this.svgCoords(event);
    this.tempLine.setAttribute("x2", String(x));
    this.tempLine.setAttribute("y2", String(y));
  };

  private onMouseUp = (event: MouseEvent): void => {
    if (!this.drawingFromVertexId) return;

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
  };

  private onClick = (event: MouseEvent): void => {
    const vertexId = this.vertexIdFromTarget(event.target);
    if (vertexId) return; // clicking a vertex shouldn't also spawn a new one

    const { x, y } = this.svgCoords(event);
    this.graph.addVertex(x, y);
    this.renderer.render();
  };

}
