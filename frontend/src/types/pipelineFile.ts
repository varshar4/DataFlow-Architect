import type { Edge } from "@xyflow/react";
import type { ArchitectureNodeType } from "../nodes/ArchitectureNode";

export interface PipelineFile {
    version: string;
    name: string;
    createdAt: string;
    nodes: ArchitectureNodeType[];
    edges: Edge[];
}