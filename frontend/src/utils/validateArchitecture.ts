import type { Edge } from "@xyflow/react";

import type { ArchitectureNodeType } from "../nodes/ArchitectureNode";

import type {
  ValidationFinding,
  ValidationResult,
} from "../types/validation";

export function validateArchitecture(
  nodes: ArchitectureNodeType[],
  edges: Edge[]
): ValidationResult {
  const findings: ValidationFinding[] = [];

  const nodeIds = new Set(nodes.map((node) => node.id));

  const validEdges = edges.filter(
    (edge) =>
      nodeIds.has(edge.source) &&
      nodeIds.has(edge.target)
  );

  // VAL-001: Disconnected nodes
  for (const node of nodes) {
    const hasConnection = validEdges.some(
      (edge) =>
        edge.source === node.id ||
        edge.target === node.id
    );

    if (!hasConnection) {
      findings.push({
        id: `VAL-001-${node.id}`,
        ruleId: "VAL-001",
        severity: "warning",
        title: "Disconnected Component",
        message: `${node.data.label} has no connections.`,
        recommendation:
          "Connect this component to the pipeline or remove it.",
        affectedNodeIds: [node.id],
      });
    }
  }

  // VAL-002: Missing data source
  const hasDataSource = nodes.some(
    (node) => node.data.category === "Data Source"
  );

  if (!hasDataSource) {
    findings.push({
      id: "VAL-002",
      ruleId: "VAL-002",
      severity: "error",
      title: "Missing Data Source",
      message: "The pipeline does not contain a data source.",
      recommendation:
        "Add a SQL Database, REST API, or another data source.",
      affectedNodeIds: [],
    });
  }

  // VAL-003: Missing analytics destination
  const hasAnalytics = nodes.some(
    (node) => node.data.category === "Analytics"
  );

  if (!hasAnalytics) {
    findings.push({
      id: "VAL-003",
      ruleId: "VAL-003",
      severity: "info",
      title: "No Analytics Destination",
      message:
        "The pipeline does not contain an analytics component.",
      recommendation:
        "Consider adding Power BI if the pipeline supports reporting.",
      affectedNodeIds: [],
    });
  }

  // VAL-004: Direct source-to-analytics connection
  for (const edge of validEdges) {
    const sourceNode = nodes.find(
      (node) => node.id === edge.source
    );

    const targetNode = nodes.find(
      (node) => node.id === edge.target
    );

    if (
      sourceNode?.data.category === "Data Source" &&
      targetNode?.data.category === "Analytics"
    ) {
      findings.push({
        id: `VAL-004-${edge.id}`,
        ruleId: "VAL-004",
        severity: "warning",
        title: "Direct Source-to-Analytics Connection",
        message:
          `${sourceNode.data.label} connects directly to ` +
          `${targetNode.data.label}.`,
        recommendation:
          "Review whether transformation, staging, or data quality checks are needed.",
        affectedNodeIds: [
          sourceNode.id,
          targetNode.id,
        ],
      });
    }
  }

  // VAL-005: Circular dependency detection
  const adjacency = new Map<string, string[]>();

  for (const node of nodes) {
    adjacency.set(node.id, []);
  }

  for (const edge of validEdges) {
    adjacency.get(edge.source)?.push(edge.target);
  }

  const visited = new Set<string>();
  const active = new Set<string>();
  let cycleDetected = false;

  function visit(nodeId: string): boolean {
    if (active.has(nodeId)) {
      return true;
    }

    if (visited.has(nodeId)) {
      return false;
    }

    visited.add(nodeId);
    active.add(nodeId);

    for (const neighbor of adjacency.get(nodeId) ?? []) {
      if (visit(neighbor)) {
        return true;
      }
    }

    active.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (visit(node.id)) {
      cycleDetected = true;
      break;
    }
  }

  if (cycleDetected) {
    findings.push({
      id: "VAL-005",
      ruleId: "VAL-005",
      severity: "warning",
      title: "Circular Dependency Detected",
      message:
        "The architecture contains a circular data flow.",
      recommendation:
        "Review whether the cycle is intentional and supported.",
      affectedNodeIds: [],
    });
  }

  return {
    findings,
    validatedAt: new Date().toISOString(),
  };
}
