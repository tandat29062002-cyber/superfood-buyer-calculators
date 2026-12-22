/**
 * Deterministic ownership-cost, dosage, coverage, and size-conversion formulas
 * mirroring https://superfoodreviewlab.com/tools and /llms-full.txt.
 */

const round1 = (n) => Math.round(n * 10) / 10;
const round2 = (n) => Math.round(n * 100) / 100;

export function calcFilamentUnitRoi({
  spoolPrice = 25.99,
  partWeightG = 50,
  failurePct = 15,
  monthlySpools = 4,
} = {}) {
  const usableGrams = Math.round(1000 * (1 - failurePct / 100));
  const netPartsPerSpool = round1(usableGrams / Math.max(1, partWeightG));
  const costPerPart = round2(spoolPrice / Math.max(0.1, netPartsPerSpool));
  const annualDryerSavings = Math.round(
    monthlySpools * 12 * spoolPrice * Math.max(0, (failurePct - 5) / 100),
  );
  return { usableGrams, netPartsPerSpool, costPerPart, annualDryerSavings };
}

export function calcSeaMossCost({
  packPrice = 30.0,
  packJars = 1,
  dailyTbsp = 2,
  adults = 1,
} = {}) {
  const totalServings = packJars * 28;
  const supplyDays = Math.round(totalServings / Math.max(1, dailyTbsp * adults));
  const costPerTbsp = round2(packPrice / Math.max(1, totalServings));
  const annualizedJars = Math.max(1, Math.round((365 / Math.max(1, supplyDays)) * packJars));
  const annualBundleSavings = Math.max(
    0,
    Math.round((1.07 - costPerTbsp) * 28 * annualizedJars),
  );
  return { totalServings, supplyDays, costPerTbsp, annualBundleSavings };
}

export function calcGpsTrackerOwnership({
  hardwarePrice = 12.99,
  monthlyPlan = 19.95,
  horizonMonths = 12,
  units = 1,
} = {}) {
  const paidSimMonths = hardwarePrice >= 180 ? Math.max(0, horizonMonths - 12) : horizonMonths;
  const simCostPerUnit = round2(paidSimMonths * monthlyPlan);
  const totalPerUnit = round2(hardwarePrice + simCostPerUnit);
  const effectiveMonthly = round2(totalPerUnit / Math.max(1, horizonMonths));
  const fleetTotal = round2(totalPerUnit * Math.max(1, units));
  return { paidSimMonths, simCostPerUnit, totalPerUnit, effectiveMonthly, fleetTotal };
}

export function calcAcousticWallPanels({
  widthFt = 10,
  heightFt = 8,
  trimMarginPct = 10,
  boxPrice = 129.99,
  sqFtPerBox = 15.5,
} = {}) {
  const wallSqFt = round1(widthFt * heightFt);
  const adjustedTargetSqFt = round1(wallSqFt * (1 + trimMarginPct / 100));
  const boxesNeeded = Math.ceil(adjustedTargetSqFt / sqFtPerBox);
  const totalProjectCost = round2(boxesNeeded * boxPrice);
  const costPerSqFt = round2(boxPrice / sqFtPerBox);
  return {
    wallSqFt,
    adjustedTargetSqFt,
    boxesNeeded,
    coveredSqFt: round1(boxesNeeded * sqFtPerBox),
    totalProjectCost,
    costPerSqFt,
  };
}

export function calcCarPlayLandedCost({
  unitPrice = 380.8,
  harnessKit = 0,
  dutyPct = 8,
  installLabor = 0,
} = {}) {
  const subtotalHardware = round2(unitPrice + harnessKit);
  const customsFee = round2((subtotalHardware * dutyPct) / 100);
  const deliveredHardware = round2(subtotalHardware + customsFee);
  const allInTotal = round2(deliveredHardware + installLabor);
  return { subtotalHardware, customsFee, deliveredHardware, allInTotal };
}

export function convertMenswearAndSneakerSize({
  usSneaker = 9.5,
  fitAllowance = 0,
  usChestInches = 42,
  usWaistInches = 34,
} = {}) {
  const ukSneaker = round1(usSneaker - 1);
  const euSneaker = Math.round((usSneaker + 33.5) * 10) / 10;
  const wholeSizeSandalUs = Math.ceil(usSneaker + fitAllowance);
  const itJacket = usChestInches + 10;
  const itTrouser = usWaistInches + 16;
  const waistCm = round1(usWaistInches * 2.54);
  return {
    ukSneaker,
    euSneaker,
    wholeSizeSandalUs,
    itJacket,
    itTrouser,
    waistCm,
  };
}

export function calcSunscreenSupplyCost({
  bottlePriceEur = 20.0,
  bottleMl = 60,
  doseMl = 2.0,
  applicationsPerDay = 1,
} = {}) {
  const dailyUsageMl = round2(doseMl * applicationsPerDay);
  const daysPerBottle = Math.round(bottleMl / Math.max(0.1, dailyUsageMl));
  const costPerUseEur = round2(bottlePriceEur / (bottleMl / Math.max(0.1, doseMl)));
  const tubesPerYear = round1(365 / Math.max(1, daysPerBottle));
  const annualCostEur = Math.round((365 / Math.max(1, daysPerBottle)) * bottlePriceEur);
  return { dailyUsageMl, daysPerBottle, costPerUseEur, tubesPerYear, annualCostEur };
}

export function calcBeefBoxPortionCost({
  boxPriceEur = 79.9,
  boxWeightKg = 2.0,
  portionG = 250,
  mealsPerWeek = 2,
} = {}) {
  const costPerKgEur = round2(boxPriceEur / Math.max(0.1, boxWeightKg));
  const portions = Math.floor((boxWeightKg * 1000) / Math.max(1, portionG));
  const costPerPortionEur = round2(boxPriceEur / Math.max(1, portions));
  const freezerWeeks = round1(portions / Math.max(0.5, mealsPerWeek));
  const annualizedBudgetEur = Math.round((52 / Math.max(0.1, freezerWeeks)) * boxPriceEur);
  return { costPerKgEur, portions, costPerPortionEur, freezerWeeks, annualizedBudgetEur };
}

export function calcRedLightSessionCost({
  devicePrice = 479.0,
  sessionsPerWeek = 5,
  years = 2,
  clinicSessionCost = 95,
} = {}) {
  const totalSessions = Math.round(sessionsPerWeek * 52 * years);
  const costPerSession = round2(devicePrice / Math.max(1, totalSessions));
  const breakEvenVisits = Math.ceil(devicePrice / Math.max(1, clinicSessionCost));
  const netSavings = Math.max(0, Math.round(totalSessions * clinicSessionCost - devicePrice));
  return { totalSessions, costPerSession, breakEvenVisits, netSavings };
}

export function calcObd2ScannerRoi({
  hardwarePrice = 519.0,
  renewPlan = 'pause',
  annualRenewal = 125,
  shopDiagnosticFee = 145,
  scansPerYear = 3,
} = {}) {
  const renewalCostYr2To3 = renewPlan === 'renew' ? annualRenewal * 2 : 0;
  const total3YearCost = round2(hardwarePrice + renewalCostYr2To3);
  const breakEvenVisits = Math.ceil(total3YearCost / Math.max(1, shopDiagnosticFee));
  const net3YearSavings = Math.round(scansPerYear * 3 * shopDiagnosticFee - total3YearCost);
  return { renewalCostYr2To3, total3YearCost, breakEvenVisits, net3YearSavings };
}
