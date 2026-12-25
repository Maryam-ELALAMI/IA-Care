import { test } from 'node:test';
import assert from 'node:assert/strict';
import { processClinicalTriage, EMERGENCY_KEYWORDS, CLINICAL_KNOWLEDGE_BASE } from '../services/clinicalTriage.js';

test('existing synthetic emergency keyword takes priority over specialty matching', () => {
  const result = processClinicalTriage(EMERGENCY_KEYWORDS[0] + ' ' + CLINICAL_KNOWLEDGE_BASE[0].keywords[0]);
  assert.equal(result.type, 'emergency');
  assert.equal(result.action, null);
});

test('unmatched synthetic input takes the general route', () => {
  assert.equal(processClinicalTriage('xyzqsynthetic').type, 'general');
});
