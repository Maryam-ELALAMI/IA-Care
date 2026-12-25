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

describe('CareAI gateway response contracts (synthetic, no live models)', () => {
  it('accepts OpenAI-style responses without embedding an authorization secret', async () => {
    const calls = [];
    mock.method(globalThis, 'fetch', async (url, options) => {
      calls.push({ url, options });
      return { ok: true, json: async () => ({ choices: [{ message: { content: 'synthetic output' } }], usage: { prompt_tokens_saved: 3 } }) };
    });
    try {
      const result = await generateLocalClinicalSummary('synthetic test');
      assert.equal(result.status, 'success');
      assert.equal(result.summary, 'synthetic output');
      assert.equal(result.tokensSaved, 3);
      assert.equal(calls.length, 1);
      assert.equal(new Headers(calls[0].options.headers).has('authorization'), false);
    } finally {
      mock.restoreAll();
    }
  });

  it('accepts Ollama-style response after the two OpenAI-style gateways fail', async () => {
    const calls = [];
    mock.method(globalThis, 'fetch', async (url) => {
      calls.push(url);
      if (calls.length < 3) return { ok: false };
      return { ok: true, json: async () => ({ message: { content: 'synthetic local output' } }) };
    });
    try {
      const result = await generateLocalClinicalSummary('synthetic test');
      assert.equal(result.status, 'success');
      assert.equal(result.summary, 'synthetic local output');
      assert.equal(calls.length, 3);
      assert.match(calls[2], /11434/);
    } finally {
      mock.restoreAll();
    }
  });
});
