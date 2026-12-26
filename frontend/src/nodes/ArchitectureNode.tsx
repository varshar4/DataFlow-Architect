import {
    Handle,
    Position,
    type Node,
    type NodeProps,
} from "@xyflow/react";

import type { 
    PipelineCategory,
    PipelineComponentType
} from "../types/pipeline";

import "./ArchitectureNode.css";

export type ArchitectureNodeData = {
    [key: string]: unknown;
    label: string;
    category: PipelineCategory;
    componentType: PipelineComponentType;
    description: string;
    icon: string;
};

export type ArchitectureNodeType = Node<ArchitectureNodeData, "architecture">;

function ArchitectureNode({ 
    data, 
}: NodeProps<ArchitectureNodeType>) {
    const categoryClass = data.category.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className={`architecture-node ${categoryClass}`}>
            <Handle type="target" position={Position.Left} />
            <div className="architecture-node-content">
                <span className="architecture-node-icon">{data.icon}</span>
                <div>
                    <strong>{data.label}</strong>
                    <small>{data.category}</small>
                </div>

                <p>{data.description}</p>

                <Handle type="source" position={Position.Right} />
            </div>
        </div>
    );
}

export default ArchitectureNode;