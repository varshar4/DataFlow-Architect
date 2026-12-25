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
    type Node,
    type Edge,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import ComponentSidebar from "./ComponentSidebar";

import type { PipelineComponent } from "../types/pipeline"; 

const initialNodes = [
    {
        id: "1",
        position: { x: 100, y: 100 },
        data: { 
            label: "SQL Database" ,
            componentType: "sql-database",
        },
    },
    {
        id: "2",
        position: { x: 400, y: 100 },
        data: { 
            label: "ETL Pipeline" ,
            componentType: "etl",
        },
    },
    {
        id: "3",
        position: { x: 700, y: 100 },
        data: { 
            label: "Lakehouse" ,
            componentType: "lakehouse",
        },
    },
];

const initialEdges: Edge[] = [
    { id: "e1-2", source: "1", target: "2" },
    { id: "e2-3", source: "2", target: "3" },
];

function PipelineCanvas() {
    const [nodes, setNodes, onNodesChange] = useNodesState<Node>(initialNodes);
    
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(initialEdges);
    
    const nextNodeId = useRef(4);

    const onConnect = useCallback(
        (connection: Connection) => {
            setEdges((existingEdges) => 
                addEdge(connection, existingEdges)
            );
        },
        [setEdges]
    );

    const addComponent = (component: PipelineComponent) => {
        const id = nextNodeId.current++;

        const newNode: Node = {
            id: String(id),

            position: { 
                x: 100 + ((id - 4) % 4) * 200, 
                y: 250 + Math.floor((id - 4) / 4) * 120,
            },

            data: { 
                label: component.label,
                componentType: component.type,
            },
        };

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