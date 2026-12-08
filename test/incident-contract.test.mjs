import test from "node:test";
import assert from "node:assert/strict";
import { validateIncidentRecord, riskBand } from "../src/incident-contract.mjs";

const fictionalRecord = {
  id: "TEST-001",
  category: "weather",
  summary: "Fictional sample for schema validation.",
  riskScore: 42,
  status: "unverified",
  source: "fictional-test-fixture",
  observedAt: "2026-01-15T10:00:00Z"
};

test("accepts a complete fictional incident record", () => {
  assert.equal(validateIncidentRecord(fictionalRecord), true);
});

test("rejects missing identifiers and invalid risk scores", () => {
  assert.equal(validateIncidentRecord({ ...fictionalRecord, id: " " }), false);
  assert.equal(validateIncidentRecord({ ...fictionalRecord, riskScore: 101 }), false);
  assert.equal(validateIncidentRecord({ ...fictionalRecord, riskScore: -1 }), false);
});

test("rejects unknown management states and invalid timestamps", () => {
  assert.equal(validateIncidentRecord({ ...fictionalRecord, status: "assumed-unmanaged" }), false);
  assert.equal(validateIncidentRecord({ ...fictionalRecord, observedAt: "not-a-date" }), false);
});

test("maps risk score boundaries to the specified bands", () => {
  assert.equal(riskBand(0), "low");
  assert.equal(riskBand(29), "low");
  assert.equal(riskBand(30), "elevated");
  assert.equal(riskBand(59), "elevated");
  assert.equal(riskBand(60), "high");
  assert.equal(riskBand(89), "high");
  assert.equal(riskBand(90), "extreme");
  assert.equal(riskBand(100), "extreme");
});

test("rejects out-of-range and non-integer risk scores", () => {
  assert.equal(riskBand(-1), null);
  assert.equal(riskBand(101), null);
  assert.equal(riskBand(29.5), null);
});
