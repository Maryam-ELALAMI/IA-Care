import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { getHealthStatus } from '../monitoring/health.js';

test('health status returns UP', () => {
  const health = getHealthStatus();
  assert.equal(health.status, 'UP');
  assert.equal(health.service, 'IA-Care');
});

test('evaluation harness reports a passing smoke check', () => {
  const script = fileURLToPath(new URL('../scripts/eval_harness.js', import.meta.url));
  const output = execFileSync(process.execPath, [script], { encoding: 'utf8' });
  const report = JSON.parse(output.slice(output.indexOf('Evaluation Results:') + 'Evaluation Results:'.length));
  assert.equal(report.status, 'PASSED');
  assert.ok(Number.isFinite(report.metrics.quality_index));
});
