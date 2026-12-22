import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { computeEstimate } from './calculator.js';
import { HOUSE_MODELS, getModelEstimate } from './catalog.js';

describe('computeEstimate core scenarios', () => {
  test('new-build standard 130 flat ceramic no addons', () => {
    const result = computeEstimate({
      mode: 'new-build',
      area: 130,
      plot: 'flat',
      wall: 'ceramic',
      tierId: 'standard',
      addons: [],
    });
    assert.equal(result.totalMin, 5460000);
    assert.equal(result.totalMax, 6760000);
    assert.equal(result.reserveMin, 546000);
    assert.equal(result.reserveMax, 676000);
    assert.equal(result.minMonths, 10);
    assert.equal(result.maxMonths, 13);
    assert.deepEqual(result.nzu, { min: 0, max: 0 });
  });

  test('new-build finish_ready 180 slope ytong project+energy', () => {
    const result = computeEstimate({
      mode: 'new-build',
      area: 180,
      plot: 'slope',
      wall: 'ytong',
      tierId: 'finish_ready',
      addons: ['project', 'energy'],
    });
    assert.equal(result.totalMin, 6607199);
    assert.equal(result.totalMax, 8758253);
    assert.deepEqual(result.nzu, { min: 220000, max: 380000 });
  });

  test('new-build passive returns top NZÚ subsidy tier', () => {
    const result = computeEstimate({
      mode: 'new-build',
      area: 200,
      plot: 'flat',
      wall: 'monolith',
      tierId: 'passive',
      addons: [],
    });
    assert.deepEqual(result.nzu, { min: 420000, max: 535000 });
    const pctSum = result.breakdown.reduce((sum, b) => sum + b.pct, 0);
    assert.equal(pctSum, 100);
  });

  test('renovation complete + demolition + energy computes plot extras and NZÚ', () => {
    const result = computeEstimate({
      mode: 'renovation',
      area: 120,
      plot: 'demolition',
      wall: 'monolith', // ignored in renovation mode
      tierId: 'complete',
      addons: ['energy'],
    });
    assert.equal(result.totalMin, 120 * 16000 + 220000 + 320000);
    assert.equal(result.totalMax, 120 * 30000 + 420000 + 580000);
    assert.equal(result.minMonths, 4 + 1);
    assert.equal(result.maxMonths, 7 + 1 + 1);
    assert.deepEqual(result.nzu, { min: 280000, max: 550000 });
  });

  test('renovation medium + energy returns mid NZÚ tier; cosmetic returns zero', () => {
    const med = computeEstimate({
      mode: 'renovation',
      area: 100,
      plot: 'flat',
      tierId: 'medium',
      addons: ['energy'],
    });
    assert.deepEqual(med.nzu, { min: 160000, max: 260000 });

    const cos = computeEstimate({
      mode: 'renovation',
      area: 100,
      plot: 'flat',
      tierId: 'cosmetic',
      addons: ['energy'],
    });
    assert.deepEqual(cos.nzu, { min: 0, max: 0 });
  });

  test('mortgage estimate computes positive loan, equity, and monthly payment', () => {
    const result = computeEstimate({
      mode: 'new-build',
      area: 130,
      plot: 'flat',
      wall: 'ceramic',
      tierId: 'standard',
      addons: [],
    });
    const mid = (result.totalMin + result.totalMax) / 2;
    assert.equal(result.mortgage.loanCzk + result.mortgage.equityCzk, Math.round(mid));
    assert.ok(result.mortgage.monthlyCzk > 20000 && result.mortgage.monthlyCzk < 40000);
  });
});

describe('catalog and calculator parity', () => {
  test('all HOUSE_MODELS compute valid estimates matching computeEstimate()', () => {
    assert.equal(HOUSE_MODELS.length, 4);
    for (const model of HOUSE_MODELS) {
      const catEst = getModelEstimate(model);
      const directEst = computeEstimate({
        mode: 'new-build',
        area: model.areaM2,
        plot: 'flat',
        wall: model.defaultWall,
        tierId: model.tier,
        addons: [...model.defaultAddons],
      });
      assert.equal(catEst.totalMin, directEst.totalMin, `${model.id} min mismatch`);
      assert.equal(catEst.totalMax, directEst.totalMax, `${model.id} max mismatch`);
      assert.equal(catEst.minMonths, directEst.minMonths, `${model.id} minMonths mismatch`);
      assert.equal(catEst.maxMonths, directEst.maxMonths, `${model.id} maxMonths mismatch`);
      assert.ok(catEst.totalMin > 0 && catEst.totalMax >= catEst.totalMin);
      assert.ok(catEst.minMonths > 0 && catEst.maxMonths >= catEst.minMonths);
      const pctSum = catEst.breakdown.reduce((sum, b) => sum + b.pct, 0);
      assert.equal(pctSum, 100, `${model.id} breakdown pct must sum to 100`);
    }
  });

  test('breakdown shares always sum to 100 across every tier and mode', () => {
    const scenarios = [
      { mode: 'new-build', tierId: 'shell', addons: [] },
      { mode: 'new-build', tierId: 'finish_ready', addons: ['project'] },
      { mode: 'new-build', tierId: 'standard', addons: ['utilities', 'exterior'] },
      { mode: 'new-build', tierId: 'comfort', addons: ['energy'] },
      { mode: 'new-build', tierId: 'passive', addons: ['project', 'utilities', 'energy', 'exterior'] },
      { mode: 'renovation', tierId: 'cosmetic', addons: [] },
      { mode: 'renovation', tierId: 'medium', addons: ['energy'] },
      { mode: 'renovation', tierId: 'complete', addons: ['project', 'exterior'] },
      { mode: 'renovation', tierId: 'heavy', addons: ['utilities', 'energy'] },
    ];
    for (const sc of scenarios) {
      const est = computeEstimate({ area: 140, plot: 'flat', wall: 'ceramic', ...sc });
      const sum = est.breakdown.reduce((acc, b) => acc + b.pct, 0);
      assert.equal(sum, 100, `${sc.mode}/${sc.tierId} breakdown sum was ${sum}`);
      assert.ok(est.breakdown.length >= 3 && est.breakdown.length <= 5);
    }
  });
});
