import "./style.css";
import { Graph } from "./graph/Graph";
import { SVGRenderer } from "./render/svgrenderer";


const graph = new Graph();

const svg = document.querySelector<SVGSVGElement>("#canvas")!;
svg.setAttribute("width", "100%");
svg.setAttribute("height", "600");
svg.style.border = "1px solid #ccc";
svg.style.background = "#fafafa";

const renderer = new SVGRenderer(svg,graph);
renderer.render();

svg.addEventListener("click",(event:MouseEvent)=>{
  console.log("click registered", event.clientX, event.clientY);
  const rect = svg.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  graph.addVertex(x,y);
  renderer.render();
})