import test from 'node:test';
import assert from 'node:assert/strict';
import {
  comparisonDimensions,
  getComparisonRows,
  getProgramFormatById,
  journeyStages,
  operatingPrinciples,
  programFormats,
} from './programsData.ts';

test('programFormats defines 3 equal-weight formats with required fields', () => {
  assert.equal(programFormats.length, 3);
  assert.deepEqual(
    programFormats.map((f) => f.durationCode),
    ['03M', '06M', '12M']
  );
  for (const format of programFormats) {
    assert.equal(format.highlights.length, 3);
    assert.equal(format.id, format.eventFormatKey);
    assert.ok(format.ctaLabel.includes('Overview'));
  }
});

test('getProgramFormatById returns exact format', () => {
  assert.equal(getProgramFormatById('3-month').durationCode, '03M');
  assert.equal(getProgramFormatById('6-month').durationCode, '06M');
  assert.equal(getProgramFormatById('1-year').durationCode, '12M');
});

test('getComparisonRows maps all dimensions across all formats', () => {
  const rows = getComparisonRows();
  assert.equal(rows.length, comparisonDimensions.length);
  for (const row of rows) {
    assert.equal(row.values.length, programFormats.length);
    for (const cell of row.values) {
      assert.ok(cell.value.trim().length > 0);
    }
  }
});

test('journeyStages and operatingPrinciples match Step 4 structure', () => {
  assert.deepEqual(
    journeyStages.map((s) => `${s.step} ${s.title}`),
    ['01 Orient', '02 Execute', '03 Defend']
  );
  assert.equal(operatingPrinciples.length, 4);
});

test('programsData enforces credibility and technical standard guardrails', () => {
  const serialized = JSON.stringify({
    programFormats,
    journeyStages,
    operatingPrinciples,
  });
  const forbiddenPatterns = [
    /eCTD\s*4\.0/i,
    /21\s*CFR\s*Compliant/i,
    /Audit\s*Ready/i,
    /Metformin/i,
    /\$\d+/,
    /₹\d+/,
    /\bINR\s*\d+/i,
  ];
  for (const pattern of forbiddenPatterns) {
    assert.equal(
      pattern.test(serialized),
      false,
      `Unexpected forbidden text matching ${pattern}`
    );
  }
});
