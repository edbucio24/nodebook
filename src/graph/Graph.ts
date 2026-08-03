export interface Vertex{
    id: string,
    x: number,
    y:number,
    label:string,
    color:string
}

export interface Edge {
    id:string,
    sourceId: string,
    targetId:string,
    isLoop:boolean
}

