export enum UploadState {
	DEFAULT = "default",
	HOVERING = "hovering",
	PROCESSING = "processing",
	SUCCESS = "success",
	ERROR = "error",
}

export interface Node {
	id: number;
	lat: number;
	long: number;
	weight: number;
	description: string;
}
export type Nodes = Array<Node>;

export interface Edge {
	stNodeId: number;
	enNodeId: number;
	biDir: boolean;
}
export type Edges = Array<Edge>;
