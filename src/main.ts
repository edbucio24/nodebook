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

const controller = new InteractionController(svg, graph, renderer);

const moveBtn = document.querySelector<HTMLButtonElement>("#mode-move")!;
const connectBtn = document.querySelector<HTMLButtonElement>("#mode-connect")!;
const deleteBtn = document.querySelector<HTMLButtonElement>("#mode-delete")!;

moveBtn.addEventListener("click", () => {
  controller.setMode("move");
  moveBtn.classList.add("active");
  connectBtn.classList.remove("active");
  deleteBtn.classList.remove("active");
});

connectBtn.addEventListener("click", () => {
  controller.setMode("connect");
  connectBtn.classList.add("active");
  moveBtn.classList.remove("active");
  deleteBtn.classList.remove("active");
});

deleteBtn.addEventListener("click", () => {
  controller.setMode("delete");
  deleteBtn.classList.add("active");
  moveBtn.classList.remove("active");
  connectBtn.classList.remove("active");
});