import "./style.css";
import { Graph } from "./graph/Graph";
import { SVGRenderer } from "./render/svgrenderer";
import { InteractionController } from "./interaction/InteractionController";
import { vertexCount, edgeCount, degreeOf } from "./graph/algorithms";

const graph = new Graph();

const svg = document.querySelector<SVGSVGElement>("#canvas")!;
svg.setAttribute("width", "100%");
svg.setAttribute("height", "600");
svg.style.border = "1px solid #ccc";
svg.style.background = "#fafafa";

const renderer = new SVGRenderer(svg, graph);
renderer.render();

const infoEmpty = document.querySelector<HTMLParagraphElement>("#info-empty")!;
const infoEditor = document.querySelector<HTMLDivElement>("#info-editor")!;
const labelInput = document.querySelector<HTMLInputElement>("#label-input")!;
const swatchContainer = document.querySelector<HTMLDivElement>("#color-swatches")!;
const statsSummary = document.querySelector<HTMLParagraphElement>("#stats-summary")!;
const degreeInfo = document.querySelector<HTMLParagraphElement>("#degree-info")!;

const PALETTE = ["#4a90d9", "#d94a4a", "#4ad97a", "#d9c34a", "#a04ad9", "#333333"];

let currentSelectedId: string | null = null;

function updateStats(): void {
  statsSummary.textContent = `${vertexCount(graph)} vertices, ${edgeCount(graph)} edges`;
}

function renderPanel(vertexId: string | null): void {
  currentSelectedId = vertexId;
  updateStats();

  if (!vertexId) {
    infoEmpty.style.display = "block";
    infoEditor.style.display = "none";
    return;
  }

  const vertex = graph.vertices.get(vertexId);
  if (!vertex) return;

  infoEmpty.style.display = "none";
  infoEditor.style.display = "block";
  labelInput.value = vertex.label;
  degreeInfo.textContent = `Degree: ${degreeOf(graph, vertexId)}`;

  swatchContainer.innerHTML = "";
  for (const color of PALETTE) {
    const swatch = document.createElement("div");
    swatch.className = "swatch" + (color === vertex.color ? " selected" : "");
    swatch.style.background = color;
    swatch.addEventListener("click", () => {
      graph.setVertexColor(vertexId, color);
      renderer.render(currentSelectedId);
      renderPanel(vertexId);
    });
    swatchContainer.appendChild(swatch);
  }
}

labelInput.addEventListener("input", () => {
  if (!currentSelectedId) return;
  graph.setVertexLabel(currentSelectedId, labelInput.value);
  renderer.render(currentSelectedId);
});

const controller = new InteractionController(svg, graph, renderer, renderPanel);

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

updateStats();