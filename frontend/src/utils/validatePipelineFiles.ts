import type { PipelineFile } from "../types/pipelineFile";
import { componentLibrary } from "./componentLibrary";
const validComponentTypes = new Set(
    componentLibrary.map((component) => component.type)
);
function isRecord(
    value: unknown
): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}
export function validatePipelineFile(
    value: unknown
): value is PipelineFile {
    if (!isRecord(value)) {
        return false;
    }
    if (
        value.version !== "1.0" ||
        typeof value.name !== "string" ||
        typeof value.createdAt !== "string" ||
        !Array.isArray(value.nodes) ||
        !Array.isArray(value.edges)
    ) {
        return false;
    }
    const nodeIds = new Set<string>();
    for (const node of value.nodes) {
        if (
            !isRecord(node) ||
            typeof node.id !== "string" ||
            node.id.length === 0 ||
            node.type !== "architecture" ||
            !isRecord(node.position) ||
            typeof node.position.x !== "number" ||
            typeof node.position.y !== "number" ||
            !isRecord(node.data) ||
            typeof node.data.label !== "string" ||
            typeof node.data.description !== "string" ||
            typeof node.data.icon !== "string" ||
            typeof node.data.category !== "string" ||
            typeof node.data.componentType !== "string" ||
            !validComponentTypes.has(
                node.data.componentType as never
            )
        ) {
            return false;
        }
        if (nodeIds.has(node.id)) {
            return false;
        }
        nodeIds.add(node.id);
    }
    for (const edge of value.edges) {
        if (
            !isRecord(edge) ||
            typeof edge.id !== "string" ||
            typeof edge.source !== "string" ||
            typeof edge.target !== "string" ||
            !nodeIds.has(edge.source) ||
            !nodeIds.has(edge.target)
        ) {
            return false;
        }
    }
    return true;
}