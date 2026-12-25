import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { generateLocalClinicalSummary } from '../services/localAiInference.js';

describe('CareAI offline gateway fallback', () => {
  it('returns a structured fallback without live network access', async () => {
    mock.method(globalThis, 'fetch', async () => { throw new Error('Offline'); });
    try {
      const result = await generateLocalClinicalSummary('mild headache and fatigue for 2 days', 'general');
      assert.equal(result.status, 'fallback');
      assert.match(result.summary, /Clinical Triage/);
      assert.ok(result.provider);
    } finally {
      mock.restoreAll();
    }
  });

  it('handles the pediatric domain in the fallback', async () => {
    mock.method(globalThis, 'fetch', async () => { throw new Error('Offline'); });
    try {
      const result = await generateLocalClinicalSummary('fever 38.5C in 4 year old child', 'pediatric');
      assert.equal(result.status, 'fallback');
      assert.match(result.summary, /Pediatrician/);
    } finally {
      mock.restoreAll();
    }
  });
});
