import { 
    useCallback, 
    useEffect,
    useRef, 
    useState,
    type ChangeEvent,
} from "react";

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
import NodeConfigPanel from "./NodeConfigPanel";
import ArchitectureNode from "../nodes/ArchitectureNode";

import type { ArchitectureNodeType } from "../nodes/ArchitectureNode";
import type { PipelineComponent } from "../types/pipeline"; 

import { componentLibrary } from "../utils/componentLibrary";

import type { PipelineFile } from "../types/pipelineFile";
import { validatePipelineFile } from "../utils/validatePipelineFiles";

import ValidationPanel from "./ValidationPanel";
import { validateArchitecture } from "../utils/validateArchitecture";
import type { ValidationResult } from "../types/validation";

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
            componentType: component.type,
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

    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
    
    const nextNodeId = useRef(4);

    const selectedNode = nodes.find((node) => node.id === selectedNodeId) ?? null;

    const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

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

    const updateNode = (
        nodeId: string,
        updates: {
            label?: string;
            description?: string;
        }
    ) => {
        setNodes((existingNodes) =>
            existingNodes.map((node) =>
                node.id === nodeId
                    ? {
                        ...node,
                        data: {
                            ...node.data,
                            ...updates,
                        },
                    }
                : node
            )
        );
    };

    const deleteNode = (nodeId: string) => {
        // Remove the selected node
        setNodes((existingNodes) =>
            existingNodes.filter((node) => node.id !== nodeId)
        );

        // Remove connections involving the deleted node
        setEdges((existingEdges) =>
            existingEdges.filter(
                (edge) => 
                    edge.source !== nodeId && edge.target !== nodeId
            )
        );

        // Close the configuration panel
        setSelectedNodeId(null);
    }

    const clearPipeline = () => {
        const confirmed = window.confirm(
            "Are you sure you want to clear the entire pipeline?"
        );

        if (!confirmed) {
            return;
        }

        setNodes([]);
        setEdges([]);
        setSelectedNodeId(null);
    };

    const exportPipeline = () => {
        const pipelineData: PipelineFile = {
            version: "1.0",
            name: "My Data Pipeline",
            createdAt: new Date().toISOString(),
            nodes: nodes,
            edges: edges,
        };

        const json = JSON.stringify(pipelineData, null, 2);

        const blob = new Blob([json], {
            type: "application/json",
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "dataflow-pipeline.json";

        document.body.appendChild(link);

        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    };

    const importPipeline = async (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        try {
            const fileContent = await file.text();

            const parsedData: unknown = JSON.parse(fileContent);

            if (!validatePipelineFile(parsedData)) {
                window.alert("Invalid pipeline file. Please upload a valid DataFlow Architect JSON file.");
                return;
            }

            const confirmed = window.confirm("Importing this file will replace your current pipeline. Continue?");

            if (!confirmed) { return; }

            setNodes(parsedData.nodes);
            setEdges(parsedData.edges);
            setSelectedNodeId(null);

            const highestNodeId = parsedData.nodes.reduce(
                (highest, node) => {
                    const numericId = Number(node.id);

                    return Number.isFinite(numericId) ? Math.max(highest, numericId) : highest;
                },
                0
            );

            nextNodeId.current = highestNodeId + 1;

            window.alert("Pipeline imported successfully!");
        } catch (error) {
            console.error("Pipeline import failed: ", error);

            window.alert("Unable to read this file. Please check that it contains valid JSON.");
        } finally {
            event.target.value = "";
        }
    };

    const runValidation = () = {
        const result = validateArchitecture(nodes, edges);
        setValidationResult(result);
    };

    useEffect(() => {
        setValidationResult(null);
    }, [nodes, edges]);

    // Close the config panel
    const closeConfigPanel = () => {
        setSelectedNodeId(null);
    };

    return (
        <div className="pipeline-container">

            <div className="pipeline-toolbar">
                <h3>Pipeline Designer</h3>

                <div className="pipeline-actions">
                    <label className="import-pipeline-button">
                        Import JSON

                        <input 
                            type="file"
                            accept=".json,application/json"
                            onChange={importPipeline}
                            hidden
                        />
                    </label>

                    <button
                        type="button"
                        className="export-pipeline-button"
                        onClick={exportPipeline}
                    >
                        Export JSON
                    </button>

                    <button
                        type="button"
                        className="clear-pipeline-button"
                        onClick={clearPipeline}
                    >
                        Clear Pipeline
                    </button>

                    <button
                        type="button"
                        className="validate-architecture-button"
                        onClick={runValidation}
                    >
                        Validate Architecture
                    </button>
                </div>
            </div>

            <div className="pipeline-workspace">
                
                {/* Component Library Sidebar */}
                <ComponentSidebar onAddComponent={addComponent} />
                
                {/* Interactive Architecture Canvas */}
                <div className="pipeline-canvas">
                    <ReactFlow<ArchitectureNodeType, Edge>
                        nodes={nodes}
                        edges={edges}
                        nodeTypes={nodeTypes}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onNodeClick={(_, node) =>
                            setSelectedNodeId(node.id)
                        }
                        onPaneClick={closeConfigPanel}
                        fitView
                    >
                        <Background />
                        <Controls />
                        <MiniMap />
                    </ReactFlow>
                </div>

                {validationResult && (
                    <ValidationPanel
                        result={validationResult}
                        onClose={() => setValidationResult(null)}
                    />
                )}

                {selectedNode && (
                    <NodeConfigPanel   
                        selectedNode={selectedNode}
                        onUpdateNode={updateNode}
                        onDeleteNode={deleteNode}
                        onClose={closeConfigPanel}
                    />
                )}
            </div>
        </div>
    );
}

export default PipelineCanvas;
