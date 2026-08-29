# Nodebook

# Graph Theorist's Sketchpad

An interactive graph theory tool built with **TypeScript + raw SVG** — no rendering framework. Create vertices and edges, drag to reposition, label and color vertices, and represent loops and parallel edges with curved paths.

Built to explore core CS/graph-theory concepts (data modeling, DOM/SVG manipulation, event-driven interaction design) without hiding the mechanics behind a framework.

## Features

- **Graphical display** of vertices and edges via SVG
- **Input** — click empty canvas to add a vertex; drag between vertices to add an edge
- **Reposition** vertices by dragging (adjacent edges update live)
- **Delete** vertices or edges in Delete mode
- **Parallel edges** — multiple edges between the same pair of vertices automatically fan out into curves
- **Loops** — edges from a vertex to itself render as circles beside the vertex, and multiple loops on one vertex spread out automatically
- **Vertex labeling and coloring** — click a vertex (in Move mode) to edit its label and pick from a color palette

<img width="1335" height="988" alt="image" src="https://github.com/user-attachments/assets/7c5b562e-e025-40e1-9264-3dcaedbcb4b5" />

## Tech stack

- TypeScript
- Vite (dev server + bundler)
- Native SVG DOM APIs (`createElementNS`) 

## Getting started

```bash
npm install
npm run dev
```

Open the printed `localhost` URL in your browser.

## Usage

The toolbar has three modes:

| Mode | Action |
|---|---|
| **Move** | Click empty canvas to add a vertex. Drag a vertex to reposition it. Click (without dragging) a vertex to select it and edit its label/color in the side panel. |
| **Connect** | Drag from one vertex to another to create an edge. Drag from a vertex back onto itself to create a loop. Repeating between the same two vertices (or the same vertex) creates parallel edges/loops, which render as curves. |
| **Delete** | Click a vertex to remove it (and any edges touching it). Click an edge or loop to remove just that edge. |

## Architecture

The codebase separates **model**, **rendering**, and **interaction** into independent layers:

```
src/
├── main.ts                          # composition root — wires model, renderer, controller, UI
├── graph/
│   └── Graph.ts                     # pure data model: Vertex, Edge, Graph class (no DOM)
├── render/
│   ├── svgrenderer.ts                # draws Graph state to SVG (no interaction logic)
│   └── layout.ts                     # pure math: parallel-edge offsets, loop positioning, curve paths
└── interaction/
    └── InteractionController.ts      # all mouse event handling, mode state machine
```

**Why this shape:**
- `Graph.ts` has zero DOM dependencies — it's just data and mutation methods, which makes it trivially unit-testable and reusable (e.g., for algorithms run against it later).
- `layout.ts` isolates the curve-placement math (perpendicular offsets for parallel edges, angular fanning for loops) from the actual SVG element creation in `svgrenderer.ts` — so the geometry can be tested independently of the DOM.
- `InteractionController.ts` owns all mouse-event wiring and mode logic (Move / Connect / Delete) so `main.ts` stays a thin composition layer rather than a grab-bag of event listeners.


## License

