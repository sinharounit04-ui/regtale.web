import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPARISON_ROWS,
  FUTURE_PROOF_ITEMS,
  MENTOR_TRACKS,
  REVIEW_LOOP_STEPS,
  STAKEHOLDER_TABS,
} from './ecosystemData';

test('Mentor tracks contain 4 configurable domains with no invented real names or photos', () => {
  assert.equal(MENTOR_TRACKS.length, 4);
  for (const track of MENTOR_TRACKS) {
    assert.equal(track.realName, undefined);
    assert.equal(track.photoUrl, undefined);
    assert.ok(track.tags.length === 2);
  }
});

test('Comparison matrix has 6 criteria rows and highlights RegTale with check markers', () => {
  assert.equal(COMPARISON_ROWS.length, 6);
  for (const row of COMPARISON_ROWS) {
    assert.equal(row.regtale.marker, 'check');
  }
  assert.equal(FUTURE_PROOF_ITEMS.length, 3);
});

test('Stakeholder tabs cover Students, Universities, and Industry with complete previews', () => {
  assert.deepEqual(
    STAKEHOLDER_TABS.map((t) => t.id),
    ['students', 'universities', 'industry']
  );
  for (const tab of STAKEHOLDER_TABS) {
    assert.equal(tab.outcomes.length, 4);
    assert.equal(tab.previewRows.length, 4);
  }
  assert.equal(REVIEW_LOOP_STEPS.length, 3);
});

test('Ecosystem data adheres strictly to honesty and standard guardrails', () => {
  const serialized = JSON.stringify({
    MENTOR_TRACKS,
    REVIEW_LOOP_STEPS,
    COMPARISON_ROWS,
    FUTURE_PROOF_ITEMS,
    STAKEHOLDER_TABS,
  }).toLowerCase();
  assert.equal(serialized.includes('ectd 4.0'), false);
  assert.equal(serialized.includes('metformin'), false);
  assert.equal(serialized.includes('21 cfr compliant'), false);
  assert.equal(serialized.includes('audit ready'), false);
});
