import "./style.css";
import { Graph } from "./graph/Graph";

const graph = new Graph();

const svg = document.querySelector<SVGSVGElement>("#canvas")!;
svg.setAttribute("width", "100%");
svg.setAttribute("height", "600");
svg.style.border = "1px solid #ccc";
svg.style.background = "#fafafa";

console.log("Graph app initialized", graph);