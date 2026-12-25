import { useCallback, useRef } from "react";

import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    addEdge,
    useNodesState,
    useEdgesState,
    type Connection,
    type Edge,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import ComponentSidebar from "./ComponentSidebar";
import ArchitectureNode from "../nodes/ArchitectureNode";

import type { ArchitectureNodeType } from "../nodes/ArchitectureNode";
import type { PipelineComponent } from "../types/pipeline"; 

import { componentLibrary } from "../utils/componentLibrary";

// Register custom node types
const nodeTypes = {
    architecture: ArchitectureNode,
};

// Helper function to create architecture nodes
function createArchitectureNode(
    id: string,
    component: PipelineComponent,
    x: number,
    y: number
): ArchitectureNodeType {
    return {
        id,
        type: "architecture",
        position: { x, y },
        data: {
            label: component.label,
            category: component.category,
            description: component.description,
            icon: component.icon,
        },
    };
}

// Initial architecture nodes
const initialNodes: ArchitectureNodeType[] = [
    createArchitectureNode("1", componentLibrary[0], 100, 100), // SQL Database
    createArchitectureNode("2", componentLibrary[2], 400, 100), // ETL Pipeline
    createArchitectureNode("3", componentLibrary[3], 700, 100), // Lakehouse
]

// Initial connections
const initialEdges: Edge[] = [
    { id: "e1-2", source: "1", target: "2" },
    { id: "e2-3", source: "2", target: "3" },
];

function PipelineCanvas() {
    const [nodes, setNodes, onNodesChange] = useNodesState<ArchitectureNodeType>(initialNodes);
    
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    
    const nextNodeId = useRef(4);

    // Connect nodes
    const onConnect = useCallback(
        (connection: Connection) => {
            setEdges((existingEdges) => 
                addEdge(connection, existingEdges)
            );
        },
        [setEdges]
    );

    // Add new components from sidebar
    const addComponent = (component: PipelineComponent) => {
        const id = nextNodeId.current++;

        const newNode = createArchitectureNode(
            String(id),
            component,
            100 + ((id - 4) % 4) * 250, // x position
            300 + Math.floor((id - 4) / 4) * 150 // y position
        );

        setNodes((existingNodes) => [...existingNodes, newNode]);
    };

    return (
        <div className="pipeline-workspace">
            
            {/* Component Library Sidebar */}
            <ComponentSidebar onAddComponent={addComponent} />
            
            {/* Interactive Architecture Canvas */}
            <div className="pipeline-canvas">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    nodeTypes={nodeTypes}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    fitView
                >
                    <Background />
                    <Controls />
                    <MiniMap />
                </ReactFlow>
            </div>
        </div>
    );
}

export default PipelineCanvas;