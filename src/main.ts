import "./style.css";
import { Graph } from "./graph/Graph";
import { SVGRenderer } from "./render/svgrenderer";
import { InteractionController } from "./interaction/InteractionController";

const graph = new Graph();

const svg = document.querySelector<SVGSVGElement>("#canvas")!;
svg.setAttribute("width", "100%");
svg.setAttribute("height", "600");
svg.style.border = "1px solid #ccc";
svg.style.background = "#fafafa";

const renderer = new SVGRenderer(svg, graph);
renderer.render();

new InteractionController(svg, graph, renderer);