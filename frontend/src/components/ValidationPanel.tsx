import type { ValidationResult } from "../types/validation";

interface ValidationPanelProps {
  result: ValidationResult | null;
  onClose: () => void;
}

function ValidationPanel({
  result,
  onClose,
}: ValidationPanelProps) {
  if (!result) {
    return null;
  }

  const errors = result.findings.filter(
    (finding) => finding.severity === "error"
  ).length;

  const warnings = result.findings.filter(
    (finding) => finding.severity === "warning"
  ).length;

  const info = result.findings.filter(
    (finding) => finding.severity === "info"
  ).length;

  return (
    <aside className="validation-panel">
      <div className="validation-header">
        <h3>Architecture Validation</h3>

        <button
          type="button"
          className="config-close"
          onClick={onClose}
          aria-label="Close validation panel"
        >
          ×
        </button>
      </div>

      <div className="validation-summary">
        <span>{errors} Errors</span>
        <span>{warnings} Warnings</span>
        <span>{info} Info</span>
      </div>

      {result.findings.length === 0 ? (
        <p className="validation-success">
          No findings under the current validation rules.
        </p>
      ) : (
        <div className="validation-findings">
          {result.findings.map((finding) => (
            <div
              key={finding.id}
              className={`validation-finding ${finding.severity}`}
            >
              <strong>
                {finding.ruleId}: {finding.title}
              </strong>

              <p>{finding.message}</p>

              <small>
                Recommendation: {finding.recommendation}
              </small>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}

export default ValidationPanel;
