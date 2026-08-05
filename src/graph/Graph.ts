export interface Vertex{
    id: string,
    x: number,
    y:number,
    label:string,
    color:string
}

//The info for edges
export interface Edge {
    id:string,
    sourceId: string, 
    targetId:string,
    isLoop:boolean
}

export class Graph {
    vertices: Map <String, Vertex> = new Map();
    edges : Map<string, Edge> = new Map();

    private nextVertexNumber = 1;
    private nextEdgeNumbner = 1;

    addVertex(x: number, y :number) : Vertex{
        const id = `v${this.nextVertexNumber++}`;
        const vertex: Vertex= {
            id,
            x,
            y,
            label:id,
            color :"#4a90d9",
        };
        this.vertices.set(id,vertex);
        return vertex;
    }

    addEdge(sourceId: string,targetId:string):Edge| null{
    if(!this.vertices.has(sourceId)||!this.vertices.has(targetId)){
        return null;
    }

    const id = `e${this.nextEdgeNumbner++}`;
    const edge: Edge={
        id,
        sourceId,
        targetId,
        isLoop:sourceId == targetId,
    };
    this.edges.set(id,edge);
    return edge;
}

    removeVertex(id:string):void{
        this.vertices.delete(id);
        for(const [edgeId,edge] of this.edges){
            if(edge.sourceId==id ||edge.targetId == id){
                this.edges.delete(edgeId)
            }
        }
    }

    removeEdge(id:string):void{
        this.edges.delete(id);
    }

    moveVertex(id:string,x:number,y:number):void{
        const vertex = this.vertices.get(id);
        if(vertex){
            vertex.x = x,
            vertex.y = y
        }
    }

    setVertexLabel(id: string, label: string): void {
    const vertex = this.vertices.get(id);
    if (vertex) vertex.label = label;
    }

    setVertexColor(id: string, color: string): void {
    const vertex = this.vertices.get(id);
    if (vertex) vertex.color = color;
    }
}