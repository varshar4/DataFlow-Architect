import type { ArchitectureNodeType } from "../nodes/ArchitectureNode";

interface NodeConfigPanelProps {
    selectedNode: ArchitectureNodeType | null;

    onUpdateNode: (
        nodeId: string,
        updates: {
            label?: string;
            description?: string;
        }
    ) => void;

    onDeleteNode: (nodeId: string) => void;

    onClose: () => void;
}

function NodeConfigPanel({
    selectedNode,
    onUpdateNode,
    onDeleteNode,
    onClose,
}: NodeConfigPanelProps) {
    if (!selectedNode) {
        return null;
    }

    return (
        <aside className="node-config-panel">
            <div className="config-header">
                <h3>Node Configuration</h3>

                <button 
                    type="button"
                    className="config-close"
                    onClick={onClose}
                    aria-label="Close configuration panel"
                >
                    x
                </button>
            </div>

            <div className="config-field">
                <label htmlFor="node-name">
                    Component Name
                </label>

                <input
                    id="node-name"
                    type="text"
                    value={selectedNode.data.label}
                    onChange={(event) =>
                        onUpdateNode(selectedNode.id, {
                            label: event.target.value,
                        })
                    }
                />
            </div>

            <div className="config-field">
                <label htmlFor="node-category">
                    Category
                </label>

                <input
                    id="node-category"
                    type="text"
                    value={selectedNode.data.label}
                    disabled
                />
            </div>

            <div className="config-field">
                <label htmlFor="node-type">
                    Component Type
                </label>

                <input
                    id="node-type"
                    type="text"
                    value={selectedNode.data.componentType}
                    disabled
                />
            </div>

            <div className="config-field">
                <label htmlFor="node-description">
                    Description
                </label>

                <textarea
                    id="node-description"
                    rows={4}
                    value={selectedNode.data.description}
                    onChange={(event) =>
                        onUpdateNode(selectedNode.id, {
                            description: event.target.value,
                        })
                    }
                />
            </div>

            <button
                type="button"
                className="delete-node-button"
                onClick= {() => onDeleteNode(selectedNode.id)}
            >
                Delete Component
            </button>
        </aside>
    )
}

export default NodeConfigPanel;