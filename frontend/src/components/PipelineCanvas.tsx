import { useCallback, useState } from "react";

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
        data: { label: "SQL Database" },
    },
    {
        id: "2",
        position: { x: 400, y: 100 },
        data: { label: "ETL Pipeline" },
    },
    {
        id: "3",
        position: { x: 700, y: 100 },
        data: { label: "Lakehouse" },
    },
];

const initialEdges = [
    { id: "e1-2", source: "1", target: "2" },
    { id: "e2-3", source: "2", target: "3" },
];

function PipelineCanvas() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    
    const [nodeCounter, setNodeCounter] = useState(4); // Start from 4 since we have 3 initial nodes

    const onConnect = useCallback(
        (connection: Connection) => {
            setEdges((existingEdges) => 
                addEdge(connection, existingEdges)
            );
        },
        [setEdges]
    );

    const addComponent = (component: PipelineComponent) => {
        const newNode: Node = {
            id: String(nodeCounter),

            position: { 
                x: 100 + (nodeCounter % 4) * 200, 
                y: 250 + Math.floor(nodeCounter / 4) * 100,
            },

            data: { 
                label: component.label,
                componentType: component.type,
            },
        };

        setNodes((existingNodes) => [
            ...existingNodes, 
            newNode,
        ]);

        setNodeCounter((current) => current + 1);
    };

    return (
        <div className="pipeline-workspace">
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
    );
}

export default PipelineCanvas;