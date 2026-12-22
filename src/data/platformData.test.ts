import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import {
  DOSSIER_FORMATS,
  JURISDICTIONS,
  PIPELINE_LOG_STEPS,
  VALIDATOR_MODES,
  getFormatById,
  getJurisdictionByAgency,
} from './platformData';

test('All three dossier formats exist with expected structures', () => {
  assert.deepEqual(
    DOSSIER_FORMATS.map((f) => f.label),
    ['eCTD 3.2.2', 'CTD', 'ACTD']
  );
  const ectd = getFormatById('ectd');
  assert.equal(ectd.nodes.length, 5);
  const m3 = ectd.nodes.find((n) => n.path === 'm3/32-body-data/');
  assert.ok(m3?.children?.length === 2);

  const actd = getFormatById('actd');
  assert.equal(actd.nodes.length, 4);
  assert.equal(actd.nodes[0].label, 'Admin & Product Info');
});

test('Validator transitions cleanly between 42% flawed and 100% validated', () => {
  assert.equal(VALIDATOR_MODES.flawed.score, 42);
  assert.equal(VALIDATOR_MODES.flawed.fileName, 'Final_Product_Specs_v2_FINAL.pdf');
  assert.equal(VALIDATOR_MODES.fixed.score, 100);
  assert.equal(VALIDATOR_MODES.fixed.fileName, 'm3-2-p-5-1-specifications.pdf');
});

test('Jurisdictions cover every agency in siteConfig including ASEAN (ACTD)', () => {
  assert.deepEqual(
    JURISDICTIONS.map((j) => j.agency),
    [...siteConfig.agencies]
  );
  const asean = getJurisdictionByAgency('ASEAN (ACTD)');
  assert.equal(asean.formatBadge, 'ACTD');
  assert.equal(asean.insightTag, 'ASEAN Harmonized Part I–IV');
});

test('Pipeline logs and platform data respect credibility guardrails', () => {
  assert.equal(PIPELINE_LOG_STEPS.length, 4);
  assert.equal(PIPELINE_LOG_STEPS[3].isFinal, true);
  assert.ok(PIPELINE_LOG_STEPS[3].text.includes('regtale_sequence_0000.zip'));

  const serialized = JSON.stringify({
    DOSSIER_FORMATS,
    VALIDATOR_MODES,
    PIPELINE_LOG_STEPS,
    JURISDICTIONS,
  }).toLowerCase();
  assert.equal(serialized.includes('ectd 4.0'), false);
  assert.equal(serialized.includes('metformin'), false);
  assert.equal(serialized.includes('21 cfr compliant'), false);
  assert.equal(serialized.includes('audit ready'), false);
});
