export type ValidationSeverity = "error" | "warning" | "info";

export type ValidationRuleId =
  | "VAL-001"
  | "VAL-002"
  | "VAL-003"
  | "VAL-004"
  | "VAL-005";

export interface ValidationFinding {
  id: string;
  ruleId: ValidationRuleId;
  severity: ValidationSeverity;
  title: string;
  message: string;
  recommendation: string;
  affectedNodeIds: string[];
}

export interface ValidationResult {
  findings: ValidationFinding[];
  validatedAt: string;
}
