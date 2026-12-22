import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_DOSSIER_MODULES,
  calculateModuleProgress,
  cloneDossierModules,
  countPendingChecks,
  getModuleStatus,
  getNextPendingCheck,
  validateChecklistNode,
} from './dossierData';

test('M3 starts at 100% validated structure', () => {
  const m3 = INITIAL_DOSSIER_MODULES.find((m) => m.id === 'm3');
  assert.ok(m3);
  assert.equal(calculateModuleProgress(m3), 100);
  assert.equal(getModuleStatus(m3), 'VALIDATED');
  assert.equal(getNextPendingCheck(m3), null);
});

test('Validating a pending node in M1 updates progress to 100% without mutating source', () => {
  const original = cloneDossierModules();
  const m1Before = original.find((m) => m.id === 'm1');
  assert.ok(m1Before);
  assert.equal(calculateModuleProgress(m1Before), 67);
  assert.equal(getModuleStatus(m1Before), 'PENDING');

  const next = getNextPendingCheck(m1Before);
  assert.ok(next);
  assert.equal(next.id, 'm1-label');

  const updated = validateChecklistNode(original, 'm1', next.id);
  const m1After = updated.find((m) => m.id === 'm1');
  assert.ok(m1After);
  assert.equal(calculateModuleProgress(m1After), 100);
  assert.equal(getModuleStatus(m1After), 'VALIDATED');

  // Original remains unmutated
  assert.equal(calculateModuleProgress(original.find((m) => m.id === 'm1')!), 67);
  assert.equal(countPendingChecks(updated), countPendingChecks(original) - 1);
});

test('All seed modules strictly use eCTD 3.2.2 / ICH DTD 3.2 and avoid forbidden copy', () => {
  const serialized = JSON.stringify(INITIAL_DOSSIER_MODULES).toLowerCase();
  assert.equal(serialized.includes('ectd 4.0'), false);
  assert.equal(serialized.includes('metformin'), false);
  assert.equal(serialized.includes('21 cfr compliant'), false);
  assert.equal(serialized.includes('audit ready'), false);
});
