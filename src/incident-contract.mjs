const allowedStatuses = new Set(["unverified", "investigating", "managed", "unmanaged"]);

export function validateIncidentRecord(record) {
  if (!record || typeof record !== "object" || Array.isArray(record)) return false;

  return (
    typeof record.id === "string" &&
    record.id.trim().length > 0 &&
    typeof record.category === "string" &&
    record.category.trim().length > 0 &&
    typeof record.summary === "string" &&
    record.summary.trim().length > 0 &&
    Number.isInteger(record.riskScore) &&
    record.riskScore >= 0 &&
    record.riskScore <= 100 &&
    allowedStatuses.has(record.status) &&
    typeof record.source === "string" &&
    record.source.trim().length > 0 &&
    typeof record.observedAt === "string" &&
    !Number.isNaN(Date.parse(record.observedAt))
  );
}

export function riskBand(score) {
  if (!Number.isInteger(score) || score < 0 || score > 100) return null;
  if (score <= 29) return "low";
  if (score <= 59) return "elevated";
  if (score <= 89) return "high";
  return "extreme";
}
