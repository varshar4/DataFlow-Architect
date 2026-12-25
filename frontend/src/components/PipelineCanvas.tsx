import { useCallback } from "react";

import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    addEdge,
    useNodesState,
    useEdgesState,
    type Connection,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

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
    const [nodes, , onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    const onConnect = useCallback(
        (connection: Connection) => setEdges((existingEdges) => addEdge(connection, existingEdges)),
        [setEdges]
    );

    return (
        <div style={{ width: "100%", height: "500vh" }}>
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