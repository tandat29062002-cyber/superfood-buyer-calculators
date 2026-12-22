import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcAcousticWallPanels,
  calcBeefBoxPortionCost,
  calcCarPlayLandedCost,
  calcFilamentUnitRoi,
  calcGpsTrackerOwnership,
  calcObd2ScannerRoi,
  calcRedLightSessionCost,
  calcSeaMossCost,
  calcSunscreenSupplyCost,
  convertMenswearAndSneakerSize,
} from './calculators.mjs';

test('defaults match superfoodreviewlab.com baseline figures', () => {
  assert.deepEqual(calcFilamentUnitRoi(), {
    usableGrams: 850,
    netPartsPerSpool: 17,
    costPerPart: 1.53,
    annualDryerSavings: 125,
  });

  assert.deepEqual(calcSeaMossCost(), {
    totalServings: 28,
    supplyDays: 14,
    costPerTbsp: 1.07,
    annualBundleSavings: 0,
  });

  assert.deepEqual(calcGpsTrackerOwnership(), {
    paidSimMonths: 12,
    simCostPerUnit: 239.4,
    totalPerUnit: 252.39,
    effectiveMonthly: 21.03,
    fleetTotal: 252.39,
  });

  assert.deepEqual(calcAcousticWallPanels(), {
    wallSqFt: 80,
    adjustedTargetSqFt: 88,
    boxesNeeded: 6,
    coveredSqFt: 93,
    totalProjectCost: 779.94,
    costPerSqFt: 8.39,
  });

  assert.deepEqual(calcCarPlayLandedCost(), {
    subtotalHardware: 380.8,
    customsFee: 30.46,
    deliveredHardware: 411.26,
    allInTotal: 411.26,
  });

  assert.deepEqual(convertMenswearAndSneakerSize(), {
    ukSneaker: 8.5,
    euSneaker: 43,
    wholeSizeSandalUs: 10,
    itJacket: 52,
    itTrouser: 50,
    waistCm: 86.4,
  });

  assert.deepEqual(calcSunscreenSupplyCost(), {
    dailyUsageMl: 2,
    daysPerBottle: 30,
    costPerUseEur: 0.67,
    tubesPerYear: 12.2,
    annualCostEur: 243,
  });

  assert.deepEqual(calcBeefBoxPortionCost(), {
    costPerKgEur: 39.95,
    portions: 8,
    costPerPortionEur: 9.99,
    freezerWeeks: 4,
    annualizedBudgetEur: 1039,
  });

  assert.deepEqual(calcRedLightSessionCost(), {
    totalSessions: 520,
    costPerSession: 0.92,
    breakEvenVisits: 6,
    netSavings: 48921,
  });

  assert.deepEqual(calcObd2ScannerRoi(), {
    renewalCostYr2To3: 0,
    total3YearCost: 519,
    breakEvenVisits: 4,
    net3YearSavings: 786,
  });
});
