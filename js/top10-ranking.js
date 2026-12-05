// ============================================================================
// AUTO DUEL — Version 1.2 Top 10 Ranking Leaderboard Stage
// ============================================================================

const RANKING_BOARDS = [
  {
    id: 'overall',
    labelKey: 'rankingBoardOverall',
    subKey: 'rankingBoardOverallSub',
    metricKey: 'rankingMetricOverall',
    usesWeights: true
  },
  {
    id: 'bestEngines',
    labelKey: 'rankingBoardBestEngines',
    subKey: 'rankingBoardBestEnginesSub',
    metricKey: 'rankingMetricEngine',
    usesWeights: false
  },
  {
    id: 'lowestFuel',
    labelKey: 'rankingBoardLowestFuel',
    subKey: 'rankingBoardLowestFuelSub',
    metricKey: 'rankingMetricFuel',
    usesWeights: false
  },
  {
    id: 'bestComfort',
    labelKey: 'rankingBoardBestComfort',
    subKey: 'rankingBoardBestComfortSub',
    metricKey: 'rankingMetricComfort',
    usesWeights: false
  },
  {
    id: 'fastestSprint',
    labelKey: 'rankingBoardFastestSprint',
    subKey: 'rankingBoardFastestSprintSub',
    metricKey: 'rankingMetricSprint',
    usesWeights: false
  },
  {
    id: 'highestPower',
    labelKey: 'rankingBoardHighestPower',
    subKey: 'rankingBoardHighestPowerSub',
    metricKey: 'rankingMetricPower',
    usesWeights: false
  },
  {
    id: 'biggestBoot',
    labelKey: 'rankingBoardBiggestBoot',
    subKey: 'rankingBoardBiggestBootSub',
    metricKey: 'rankingMetricBoot',
    usesWeights: false
  },
  {
    id: 'bestTowing',
    labelKey: 'rankingBoardBestTowing',
    subKey: 'rankingBoardBestTowingSub',
    metricKey: 'rankingMetricTowing',
    usesWeights: false
  }
];

const ENTHUSIAST_RANKING_BOARDS = [
  { id: 'overall', labelKey: 'rankingBoardOverall', subKey: 'rankingBoardOverallSub', metricKey: 'rankingMetricOverall', usesWeights: true },
  { id: 'driversCar', labelKey: 'rankingBoardDriversCar', subKey: 'rankingBoardDriversCarSub', metricKey: 'rankingMetricDrivers', usesWeights: false },
  { id: 'bestTrack', labelKey: 'rankingBoardBestTrack', subKey: 'rankingBoardBestTrackSub', metricKey: 'rankingMetricTrack', usesWeights: false },
  { id: 'bestTuning', labelKey: 'rankingBoardBestTuning', subKey: 'rankingBoardBestTuningSub', metricKey: 'rankingMetricTuning', usesWeights: false },
  { id: 'fastestSprint', labelKey: 'rankingBoardFastestSprint', subKey: 'rankingBoardFastestSprintSub', metricKey: 'rankingMetricSprint', usesWeights: false, supportsStageToggle: true },
  { id: 'fastestQuarterMile', labelKey: 'rankingBoardQuarterMile', subKey: 'rankingBoardQuarterMileSub', metricKey: 'rankingMetricQuarterMile', usesWeights: false, supportsStageToggle: true },
  { id: 'bestPowerToWeight', labelKey: 'rankingBoardPowerToWeight', subKey: 'rankingBoardPowerToWeightSub', metricKey: 'rankingMetricPtw', usesWeights: false, supportsStageToggle: true },
  { id: 'engineSound', labelKey: 'rankingBoardEngineSound', subKey: 'rankingBoardEngineSoundSub', metricKey: 'rankingMetricSound', usesWeights: false },
  { id: 'under30k', labelKey: 'rankingBoardUnder30k', subKey: 'rankingBoardUnder30kSub', metricKey: 'rankingMetricOverall', usesWeights: true }
];

function getActiveRankingBoards() {
  return isEnthusiastMode() ? ENTHUSIAST_RANKING_BOARDS : RANKING_BOARDS;
}

const RANKING_BUDGET_PRESETS = [5000, 10000, 15000, 20000, 25000, 30000, 50000, 100000];
let rankingOpenDropdown = null;

function getRankingOverallIconSvg() {
  return `<svg class="ranking-overall-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
}

function getRankingPriceCeiling() {
  const roster = getActiveRoster();
  let maxEur = 0;
  roster.forEach((baseCar) => {
    const baseP = parseRankingPriceEur(baseCar.estUsedPrice);
    if (baseP > maxEur) maxEur = baseP;
    (baseCar.engines || []).forEach((eng) => {
      const p = parseRankingPriceEur(eng.marketValueUsed);
      if (p > maxEur) maxEur = p;
    });
  });
  const rounded = Math.ceil(maxEur / 5000) * 5000;
  return Math.max(30000, rounded);
}

function getRankingModelsIconSvg() {
  return `<svg class="ranking-dd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14l2-5.5A2 2 0 0 1 6.9 7h8.2a2 2 0 0 1 1.8 1.2L19 12h1.5A1.5 1.5 0 0 1 22 13.5V16h-2"/><path d="M5 16H3v-2"/><path d="M9.5 16h5"/><circle cx="7.2" cy="16.2" r="2.1"/><circle cx="16.8" cy="16.2" r="2.1"/></svg>`;
}

function getRankingFuelIconSvg() {
  return `<svg class="ranking-dd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15"/><path d="M3 20h13"/><rect x="6.5" y="6" width="6" height="4" rx="0.5"/><path d="M15 9h1.5a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 0 3 0V9.5l-2-2"/></svg>`;
}

function getRankingGearbox5IconSvg() {
  return `<svg class="ranking-dd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="5.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="5.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="18" cy="5.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="6" cy="18.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1.7" fill="currentColor" stroke="none"/><path d="M6 7v10M12 7v10M18 7v5H6"/></svg>`;
}

function formatRankingFilterTriggerLabel(baseLabel, selectedLabels) {
  if (!selectedLabels || selectedLabels.length === 0) return baseLabel;
  if (selectedLabels.length === 1) return `${baseLabel}: ${selectedLabels[0]}`;
  return `${baseLabel} (${selectedLabels.length})`;
}

function parseRankingFuelMedian(str) {
  const txt = String(str || '').replace(/,/g, '.');
  const rangeM = txt.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)\s*L/i);
  if (rangeM) return (parseFloat(rangeM[1]) + parseFloat(rangeM[2])) / 2;
  const singleM = txt.match(/(\d+(?:\.\d+)?)\s*L/i);
  if (singleM) return parseFloat(singleM[1]);
  const cngM = txt.match(/(\d+(?:\.\d+)?)\s*kg/i);
  if (cngM) return parseFloat(cngM[1]);
  return null;
}

function parseRankingSprint(str) {
  const txt = String(str || '').replace(/,/g, '.');
  const m = txt.match(/(\d+(?:\.\d+)?)\s*s\b/i);
  return m ? parseFloat(m[1]) : null;
}

function parseRankingBootLiters(str) {
  const txt = String(str || '');
  const m = txt.match(/(\d[\d,.]*)\s*L\s*\/\s*(\d[\d,.]*)\s*L/i);
  if (m) {
    return {
      upL: parseInt(m[1].replace(/[,.]/g, ''), 10) || 0,
      downL: parseInt(m[2].replace(/[,.]/g, ''), 10) || 0
    };
  }
  const single = txt.match(/(\d[\d,.]*)\s*L/i);
  return {
    upL: single ? parseInt(single[1].replace(/[,.]/g, ''), 10) || 0 : 0,
    downL: 0
  };
}

function parseRankingTowingKg(str) {
  const txt = String(str || '');
  if (/^\s*0\s*kg/i.test(txt)) return 0;
  const m = txt.match(/(\d[\d,.]*)\s*kg/i);
  return m ? parseInt(m[1].replace(/[,.]/g, ''), 10) || 0 : 0;
}

function parseRankingTorqueNm(str) {
  const txt = String(str || '').replace(/,/g, '.');
  const m = txt.match(/(\d+(?:\.\d+)?)\s*Nm/i);
  return m ? Math.round(parseFloat(m[1])) : 0;
}

function parseRankingPriceEur(str) {
  const digits = String(str || '').replace(/[^\d]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

function parseRankingQuarterMile(str) {
  const raw = String(str || '');
  const m = raw.match(/(\d+(?:[.,]\d+)?)\s*s\b/i);
  if (!m) return null;
  const sec = parseFloat(m[1].replace(',', '.'));
  const trapM = raw.match(/@\s*(\d+(?:[.,]\d+)?)\s*km\/h/i);
  const trap = trapM ? parseFloat(trapM[1].replace(',', '.')) : 0;
  return { sec, trap, display: raw };
}

function parseRankingKerbKg(str) {
  const m = String(str || '').match(/(\d[\d,.]*)\s*kg/i);
  return m ? parseFloat(m[1].replace(/,/g, '')) : 0;
}

function formatRankingMetricDisplay(entry, boardId) {
  const hpUnit = currentLang === 'de' ? 'PS' : currentLang === 'ru' ? 'л.с.' : 'HP';
  if (boardId === 'bestEngines') {
    return { primary: `${entry.engineScore.toFixed(1)}/10`, secondary: `${entry.hp} ${hpUnit}` };
  }
  if (boardId === 'lowestFuel') {
    return { primary: entry.fuelDisplay, secondary: `${entry.fuelScore.toFixed(1)}/10` };
  }
  if (boardId === 'fastestSprint') {
    const tag = entry.activeStageLabel ? ` · ${entry.activeStageLabel}` : '';
    return { primary: `${entry.activeSprintSec.toFixed(1)} s`, secondary: `${entry.activeHp} ${hpUnit}${tag}` };
  }
  if (boardId === 'fastestQuarterMile') {
    const tag = entry.activeStageLabel ? ` · ${entry.activeStageLabel}` : '';
    const trapStr = entry.activeQmTrap ? ` @ ${entry.activeQmTrap} km/h` : '';
    return { primary: `${entry.activeQmSec.toFixed(1)} s${trapStr}`, secondary: `${entry.activeHp} ${hpUnit}${tag}` };
  }
  if (boardId === 'bestPowerToWeight') {
    const tag = entry.activeStageLabel ? ` · ${entry.activeStageLabel}` : '';
    return { primary: `${entry.activePtw.toFixed(2)} kg/${hpUnit}`, secondary: `${entry.activeHp} ${hpUnit}${tag}` };
  }
  if (boardId === 'driversCar') {
    return { primary: `${entry.driversScore.toFixed(1)}/10`, secondary: `${entry.hp} ${hpUnit}` };
  }
  if (boardId === 'bestTrack') {
    return { primary: `${entry.trackScore.toFixed(1)}/10`, secondary: `${entry.hp} ${hpUnit}` };
  }
  if (boardId === 'bestTuning') {
    const maxStr = entry.maxStageHp > entry.hp ? `Max ${entry.maxStageHp} ${hpUnit}` : `${entry.hp} ${hpUnit}`;
    return { primary: `${entry.tuningScore.toFixed(1)}/10`, secondary: maxStr };
  }
  if (boardId === 'engineSound') {
    return { primary: `${entry.soundScore.toFixed(1)}/10`, secondary: `${entry.hp} ${hpUnit}` };
  }
  if (boardId === 'biggestBoot') {
    return {
      primary: `${entry.bootUpL.toLocaleString('en-US')} L`,
      secondary: entry.bootDownL ? `/ ${entry.bootDownL.toLocaleString('en-US')} L` : ''
    };
  }
  if (boardId === 'bestTowing') {
    return { primary: `${entry.towingKg.toLocaleString('en-US')} kg`, secondary: `${entry.hp} ${hpUnit}` };
  }
  if (boardId === 'bestComfort') {
    const ui = t();
    return { primary: `${entry.comfortScore.toFixed(1)}/10`, secondary: `${ui.rankingRidePrefix} ${entry.rideScore.toFixed(1)}/10` };
  }
  if (boardId === 'highestPower') {
    return { primary: `${entry.hp} ${hpUnit}`, secondary: entry.torqueNm ? `${entry.torqueNm} Nm` : '' };
  }
  return { primary: `${entry.piScore}/10`, secondary: entry.priceDisplay || '' };
}

function formatRankingBudgetOptionLabel(amount, ui) {
  if (!amount) return ui.rankingBudgetAll;
  const k = Math.round(amount / 1000);
  return ui.rankingBudgetUnder.replace('{k}', String(k));
}

function hasActiveRankingFilters() {
  return (
    rankingBodyFilters.size > 0 ||
    rankingFuelFilters.size > 0 ||
    rankingGearboxFilter !== 'all' ||
    rankingMaxPrice > 0 ||
    !rankingPerModel
  );
}

function collectRankingEntries() {
  const entries = [];
  const roster = getActiveRoster();
  const pillars = getActivePillars();
  const boards = getActiveRankingBoards();
  const activeBoardObj = boards.find((b) => b.id === rankingBoard) || boards[0];
  const useTuned = Boolean(isEnthusiastMode() && activeBoardObj && activeBoardObj.supportsStageToggle && rankingStageMode === 'tuned');

  roster.forEach((baseCar) => {
    if (!isVehicleHydrated(baseCar.id)) return;
    if (rankingBodyFilters.size > 0 && !rankingBodyFilters.has(baseCar.carType)) return;

    (baseCar.engines || []).forEach((eng) => {
      const fuelCat = getEngineCategory(eng);
      if (rankingFuelFilters.size > 0 && !rankingFuelFilters.has(fuelCat)) return;

      const gearboxes = getEngineGearboxes(baseCar, eng);
      const gbList = gearboxes.length > 0 ? gearboxes : [{ id: null, category: 'manual', label: '6-MT' }];

      gbList.forEach((gb) => {
        const gbCat = gb.category || 'manual';
        if (rankingGearboxFilter !== 'all' && gbCat !== rankingGearboxFilter) return;

        const car = getCarById(baseCar.id, eng.id, gb.id);
        if (!car) return;

        const idx = calculateOverallIndex(car);
        const specs = car.specs || {};
        const fuelDisplay = resolvePlainSpecText(specs.realWorldFuel);
        const fuelMed = parseRankingFuelMedian(fuelDisplay);
        const sprintSec = parseRankingSprint(resolvePlainSpecText(specs.sprint0100));
        const boot = parseRankingBootLiters(resolvePlainSpecText(specs.bootVolume));
        const towingKg = parseRankingTowingKg(resolvePlainSpecText(specs.towingBraked));
        const priceDisplay = car.estUsedPrice || baseCar.estUsedPrice || '';
        const priceEur = parseRankingPriceEur(priceDisplay);
        const engineScore =
          (car.subStats && car.subStats.powertrainDurability && car.subStats.powertrainDurability.score) || 0;
        const fuelScore =
          (car.subStats && car.subStats.efficiencyFuel && car.subStats.efficiencyFuel.score) || 0;
        const comfortPillar = pillars.find((p) => p.id === 'comfortCabin');
        const comfortScore = comfortPillar ? getPillarScore(car, comfortPillar) : 0;
        const rideScore =
          (car.subStats && car.subStats.rideNoiseComfort && car.subStats.rideNoiseComfort.score) || 0;
        const torqueNm = parseRankingTorqueNm(resolvePlainSpecText(specs.peakTorque));

        const chassisPillar = pillars.find((p) => p.id === 'enthChassisTrack');
        const engagePillar = pillars.find((p) => p.id === 'enthEngagement');
        const tuningPillar = pillars.find((p) => p.id === 'enthTuning');
        const trackScore = chassisPillar ? getPillarScore(car, chassisPillar) : 0;
        const engageScore = engagePillar ? getPillarScore(car, engagePillar) : 0;
        const driversScore = Math.round(((trackScore + engageScore) / 2) * 10) / 10;
        const tuningScore = tuningPillar ? getPillarScore(car, tuningPillar) : 0;
        const thrScore = (car.subStats && car.subStats.throttlePowerband && car.subStats.throttlePowerband.score) || 0;
        const exhScore = (car.subStats && car.subStats.exhaustSoundCharacter && car.subStats.exhaustSoundCharacter.score) || 0;
        const soundScore = Math.round(((thrScore + exhScore) / 2) * 10) / 10;

        const kerbKg = parseRankingKerbKg(resolvePlainSpecText(specs.kerbWeight));
        const qmStock = parseRankingQuarterMile(resolvePlainSpecText(specs.quarterMile));
        const stages = getEngineTuningStages(eng);
        const topStage = stages.length ? stages[stages.length - 1] : null;
        const maxStageHp = topStage && typeof topStage.hp === 'number' ? topStage.hp : Number(eng.hp) || 0;

        let activeHp = Number(eng.hp) || 0;
        let activeSprintSec = sprintSec;
        let activeQmSec = qmStock ? qmStock.sec : null;
        let activeQmTrap = qmStock ? qmStock.trap : 0;
        let activeStageLabel = '';

        if (useTuned && topStage && topStage.id !== 'stock') {
          if (typeof topStage.hp === 'number' && topStage.hp > 0) activeHp = topStage.hp;
          const tSprint = parseRankingSprint(topStage.sprint0100);
          if (tSprint != null) activeSprintSec = tSprint;
          const tQm = parseRankingQuarterMile(topStage.quarterMile);
          if (tQm) {
            activeQmSec = tQm.sec;
            activeQmTrap = tQm.trap;
          }
          activeStageLabel = (topStage.label && (topStage.label[currentLang] || topStage.label.en)) || topStage.id;
        }
        const activePtw = kerbKg > 0 && activeHp > 0 ? kerbKg / activeHp : 99;

        if (rankingMaxPrice > 0 && (priceEur <= 0 || priceEur > rankingMaxPrice)) return;
        if (rankingBoard === 'under30k' && (priceEur <= 0 || priceEur > 30000)) return;
        if (rankingBoard === 'fastestSprint' && activeSprintSec == null) return;
        if (rankingBoard === 'fastestQuarterMile' && activeQmSec == null) return;
        if (rankingBoard === 'bestPowerToWeight' && !(kerbKg > 0 && activeHp > 0)) return;
        if (rankingBoard === 'biggestBoot' && boot.upL <= 0) return;
        if (rankingBoard === 'bestTowing' && towingKg <= 0) return;

        const gbLabel = resolveGearboxText(gb.shortLabel || gb.label) || (gbCat === 'automatic' ? 'AT' : 'MT');

        entries.push({
          carId: baseCar.id,
          number: baseCar.number,
          gridLabel: baseCar.gridLabel || baseCar.shortTitle,
          yearMake: baseCar.yearMake,
          carType: baseCar.carType,
          imageFacing: baseCar.imageFacing || 'right',
          thumb: `assets/thumbs/${baseCar.id}.webp`,
          engineId: eng.id,
          engineBadge: formatPowerUnit(eng.engineBadge),
          gbId: gb.id || null,
          gbCategory: gbCat,
          gbLabel,
          fuelCat,
          hp: Number(eng.hp) || 0,
          activeHp,
          maxStageHp,
          activeStageLabel,
          piScore: idx.piScore,
          piNum: idx.piNum,
          piBadgeText: idx.piBadgeText,
          piClassCss: idx.piClassCss,
          engineScore,
          fuelScore,
          comfortScore,
          rideScore,
          driversScore,
          trackScore,
          tuningScore,
          soundScore,
          torqueNm,
          fuelDisplay,
          fuelMed: fuelMed != null ? fuelMed : 99,
          sprintSec,
          activeSprintSec,
          activeQmSec,
          activeQmTrap,
          activePtw,
          bootUpL: boot.upL,
          bootDownL: boot.downL,
          towingKg,
          priceEur,
          priceDisplay
        });
      });
    });
  });

  entries.sort((a, b) => {
    if (rankingBoard === 'bestEngines') {
      return b.engineScore - a.engineScore || b.piNum - a.piNum;
    }
    if (rankingBoard === 'lowestFuel') {
      return b.fuelScore - a.fuelScore || a.fuelMed - b.fuelMed || b.piNum - a.piNum;
    }
    if (rankingBoard === 'fastestSprint') {
      return a.activeSprintSec - b.activeSprintSec || b.activeHp - a.activeHp || b.piNum - a.piNum;
    }
    if (rankingBoard === 'fastestQuarterMile') {
      return a.activeQmSec - b.activeQmSec || b.activeQmTrap - a.activeQmTrap || b.piNum - a.piNum;
    }
    if (rankingBoard === 'bestPowerToWeight') {
      return a.activePtw - b.activePtw || b.activeHp - a.activeHp || b.piNum - a.piNum;
    }
    if (rankingBoard === 'driversCar') {
      return b.driversScore - a.driversScore || b.trackScore - a.trackScore || b.piNum - a.piNum;
    }
    if (rankingBoard === 'bestTrack') {
      return b.trackScore - a.trackScore || b.piNum - a.piNum;
    }
    if (rankingBoard === 'bestTuning') {
      return b.tuningScore - a.tuningScore || b.maxStageHp - a.maxStageHp || b.piNum - a.piNum;
    }
    if (rankingBoard === 'engineSound') {
      return b.soundScore - a.soundScore || b.piNum - a.piNum;
    }
    if (rankingBoard === 'biggestBoot') {
      return b.bootUpL - a.bootUpL || b.bootDownL - a.bootDownL || b.piNum - a.piNum;
    }
    if (rankingBoard === 'bestTowing') {
      return b.towingKg - a.towingKg || b.piNum - a.piNum;
    }
    if (rankingBoard === 'bestComfort') {
      return b.comfortScore - a.comfortScore || b.rideScore - a.rideScore || b.piNum - a.piNum;
    }
    if (rankingBoard === 'highestPower') {
      return (
        b.hp - a.hp ||
        b.torqueNm - a.torqueNm ||
        (a.sprintSec != null ? a.sprintSec : 99) - (b.sprintSec != null ? b.sprintSec : 99) ||
        b.piNum - a.piNum
      );
    }
    return b.piNum - a.piNum || b.engineScore - a.engineScore;
  });

  const seenKeys = new Set();
  const finalList = entries.filter((item) => {
    const key = rankingPerModel ? item.carId : `${item.carId}:${item.engineId}`;
    if (seenKeys.has(key)) return false;
    seenKeys.add(key);
    return true;
  });

  return {
    top10: finalList.slice(0, Math.min(100, rankingLimit)),
    totalEligible: finalList.length
  };
}

function sendRankingEntryToDuel(carId, engineId, gearboxId) {
  const normId = normalizeCarId(carId);
  if (!normId) return;
  const normEng = engineId || null;
  const normGb = gearboxId || null;

  const matchesC1 =
    selectedLeftId === normId &&
    (!selectedLeftEngineId || selectedLeftEngineId === normEng) &&
    (!selectedLeftGearboxId || !normGb || selectedLeftGearboxId === normGb);
  const matchesC2 =
    selectedRightId === normId &&
    (!selectedRightEngineId || selectedRightEngineId === normEng) &&
    (!selectedRightGearboxId || !normGb || selectedRightGearboxId === normGb);

  if (matchesC1) {
    selectedLeftId = null;
    selectedLeftEngineId = null;
    selectedLeftGearboxId = null;
    updateArena();
    return;
  }

  if (matchesC2) {
    selectedRightId = null;
    selectedRightEngineId = null;
    selectedRightGearboxId = null;
    updateArena();
    return;
  }

  if (!selectedLeftId) {
    selectedLeftId = normId;
    selectedLeftEngineId = normEng;
    selectedLeftGearboxId = normGb;
  } else {
    selectedRightId = normId;
    selectedRightEngineId = normEng;
    selectedRightGearboxId = normGb;
  }

  isHomeView = false;
  isVehicleView = false;
  isRankingView = true;
  updateArena();

  if (selectedLeftId && selectedRightId) {
    runDuelEntranceSequence({ fromSmashPicker: false, fromRankingStage: true });
  }
}

function renderTop10RankingLoading() {
  const stage = document.getElementById('ranking-stage');
  if (!stage) return;
  const ui = t();
  stage.innerHTML = `
    <div class="ranking-shell">
      <div class="ranking-loading-box">
        <span class="ranking-loading-spinner" aria-hidden="true"></span>
        <span>${ui.rankingLoading}</span>
      </div>
    </div>
  `;
}

function buildRankingResultsHtml(top10, totalEligible, activeBoard, ui) {
  const podiumEntries = top10.slice(0, 3);
  const listEntries = top10.slice(3);

  const podiumHtml = podiumEntries
    .map((item, idx) => {
      const rank = idx + 1;
      const tierCls = rank === 1 ? 'is-gold' : rank === 2 ? 'is-silver' : 'is-bronze';
      const metric = formatRankingMetricDisplay(item, activeBoard.id);
      const mirrorCls = item.imageFacing === 'left' ? 'is-mirrored' : '';
      const isC1 =
        selectedLeftId === item.carId &&
        (!selectedLeftEngineId || selectedLeftEngineId === item.engineId) &&
        (!selectedLeftGearboxId || !item.gbId || selectedLeftGearboxId === item.gbId);
      const isC2 =
        selectedRightId === item.carId &&
        (!selectedRightEngineId || selectedRightEngineId === item.engineId) &&
        (!selectedRightGearboxId || !item.gbId || selectedRightGearboxId === item.gbId);
      const selCls = isC1 ? 'is-c1-selected' : isC2 ? 'is-c2-selected' : '';
      const duelCls = isC1 ? 'is-c1' : isC2 ? 'is-c2' : '';
      const duelLabel = isC1
        ? `<span class="ranking-duel-default">${ui.car1Tag} ✓</span><span class="ranking-duel-hover">${ui.car1Tag} ✕</span>`
        : isC2
          ? `<span class="ranking-duel-default">${ui.opponentTag} ✓</span><span class="ranking-duel-hover">${ui.opponentTag} ✕</span>`
          : ui.rankingDuelBtn;
      const gbAttr = item.gbId ? `data-ranking-gb="${escapeHtmlAttr(item.gbId)}"` : '';
      const secHtml = metric.secondary
        ? `<span class="ranking-metric-sub ${activeBoard.id === 'overall' ? 'ranking-price-val' : ''}">${metric.secondary}</span>`
        : '';
      const priceMetaHtml = item.priceDisplay ? ` · <span class="ranking-price-val">${item.priceDisplay}</span>` : '';
      return `
        <article class="ranking-podium-card ${tierCls} ${selCls}" data-ranking-open="${item.carId}" data-ranking-eng="${escapeHtmlAttr(item.engineId)}" ${gbAttr}>
          <div class="ranking-podium-top">
            <span class="ranking-medal-badge ${tierCls}">#${rank}</span>
            <span class="ranking-card-num">#${item.number} · ${getCarTypeLabel(item.carType)}</span>
            <span class="roster-class-pill ${item.piClassCss}">${item.piBadgeText} ${item.piScore}</span>
          </div>
          <div class="ranking-podium-img-wrap">
            <img class="ranking-podium-img ${mirrorCls}" src="${item.thumb}" alt="${escapeHtmlAttr(item.gridLabel)}" loading="lazy" />
          </div>
          <div class="ranking-podium-body">
            <div class="ranking-podium-body-main">
              <h3 class="ranking-podium-title">${item.gridLabel}</h3>
              <div class="ranking-podium-eng">${item.engineBadge}</div>
              <div class="ranking-podium-meta">${item.yearMake}${priceMetaHtml}</div>
            </div>
            <span class="ranking-podium-gb-pill ${item.gbCategory === 'automatic' ? 'is-automatic' : 'is-manual'}">
              ${getGearboxIconSvg(item.gbCategory)}
              <span>${item.gbLabel}</span>
            </span>
          </div>
          <div class="ranking-podium-footer">
            <div class="ranking-metric-readout">
              <span class="ranking-metric-kicker">${ui[activeBoard.metricKey]}</span>
              <span class="ranking-metric-val">${metric.primary}</span>
              ${secHtml}
            </div>
            <button
              type="button"
              class="ranking-duel-btn ${duelCls}"
              data-ranking-duel="${item.carId}"
              data-ranking-eng="${escapeHtmlAttr(item.engineId)}"
              ${gbAttr}
            >${duelLabel}</button>
          </div>
        </article>
      `;
    })
    .join('');

  const listHtml = listEntries
    .map((item, idx) => {
      const rank = idx + 4;
      const metric = formatRankingMetricDisplay(item, activeBoard.id);
      const mirrorCls = item.imageFacing === 'left' ? 'is-mirrored' : '';
      const isC1 =
        selectedLeftId === item.carId &&
        (!selectedLeftEngineId || selectedLeftEngineId === item.engineId) &&
        (!selectedLeftGearboxId || !item.gbId || selectedLeftGearboxId === item.gbId);
      const isC2 =
        selectedRightId === item.carId &&
        (!selectedRightEngineId || selectedRightEngineId === item.engineId) &&
        (!selectedRightGearboxId || !item.gbId || selectedRightGearboxId === item.gbId);
      const selCls = isC1 ? 'is-c1-selected' : isC2 ? 'is-c2-selected' : '';
      const duelCls = isC1 ? 'is-c1' : isC2 ? 'is-c2' : '';
      const duelLabel = isC1
        ? `<span class="ranking-duel-default">${ui.car1Tag} ✓</span><span class="ranking-duel-hover">${ui.car1Tag} ✕</span>`
        : isC2
          ? `<span class="ranking-duel-default">${ui.opponentTag} ✓</span><span class="ranking-duel-hover">${ui.opponentTag} ✕</span>`
          : ui.rankingDuelBtn;
      const gbAttr = item.gbId ? `data-ranking-gb="${escapeHtmlAttr(item.gbId)}"` : '';
      const secHtml = metric.secondary
        ? `<span class="ranking-metric-sub ${activeBoard.id === 'overall' ? 'ranking-price-val' : ''}">${metric.secondary}</span>`
        : '';
      return `
        <div class="ranking-list-row ${selCls}" data-ranking-open="${item.carId}" data-ranking-eng="${escapeHtmlAttr(item.engineId)}" ${gbAttr}>
          <div class="ranking-row-rank">#${rank}</div>
          <div class="ranking-row-thumb-wrap">
            <img class="ranking-row-thumb ${mirrorCls}" src="${item.thumb}" alt="${escapeHtmlAttr(item.gridLabel)}" loading="lazy" />
          </div>
          <div class="ranking-row-main">
            <div class="ranking-row-title-line">
              <span class="ranking-row-title">${item.gridLabel}</span>
              <span class="ranking-row-year">${item.yearMake}</span>
              <span class="ranking-row-type">${getCarTypeLabel(item.carType)}</span>
            </div>
            <div class="ranking-row-eng">${item.engineBadge} • ${item.gbLabel}</div>
          </div>
          <div class="ranking-row-metric">
            <span class="ranking-metric-kicker">${ui[activeBoard.metricKey]}</span>
            <span class="ranking-metric-val">${metric.primary}</span>
            ${secHtml}
          </div>
          <div class="ranking-row-actions">
            <span class="roster-class-pill ${item.piClassCss}">${item.piBadgeText} ${item.piScore}</span>
            <button
              type="button"
              class="ranking-duel-btn ${duelCls}"
              data-ranking-duel="${item.carId}"
              data-ranking-eng="${escapeHtmlAttr(item.engineId)}"
              ${gbAttr}
            >${duelLabel}</button>
          </div>
        </div>
      `;
    })
    .join('');

  const showMoreFrom = top10.length + 1;
  const showMoreTo = Math.min(100, totalEligible, top10.length + 5);
  const showMoreLabel =
    showMoreFrom === showMoreTo
      ? ui.rankingShowMore.replace('–#{to}', '').replace('{from}', String(showMoreFrom))
      : ui.rankingShowMore.replace('{from}', String(showMoreFrom)).replace('{to}', String(showMoreTo));
  const showMoreHtml =
    totalEligible > top10.length && top10.length < 100
      ? `<div class="ranking-more-wrap"><button type="button" class="ranking-more-btn" data-ranking-show-more="true">${showMoreLabel}</button></div>`
      : '';

  if (top10.length === 0) {
    return `<div class="ranking-empty-box">${ui.rankingEmpty}</div>`;
  }
  return `
    <div class="ranking-podium">${podiumHtml}</div>
    ${listEntries.length ? `<div class="ranking-list">${listHtml}</div>` : ''}
    ${showMoreHtml}
  `;
}

function refreshRankingResultsLive() {
  const ui = t();
  const activeBoard = RANKING_BOARDS.find((b) => b.id === rankingBoard) || RANKING_BOARDS[0];
  const { top10, totalEligible } = collectRankingEntries();
  const filtersActive = hasActiveRankingFilters();
  const ceiling = getRankingPriceCeiling();

  const resultsEl = document.getElementById('ranking-results-container');
  if (resultsEl) {
    resultsEl.innerHTML = buildRankingResultsHtml(top10, totalEligible, activeBoard, ui);
  }

  const countPill = document.getElementById('ranking-count-pill');
  if (countPill) {
    countPill.textContent = ui.rankingCountLabel.replace('{n}', String(totalEligible));
  }

  const budgetBtnLabel = document.getElementById('ranking-budget-btn-label');
  if (budgetBtnLabel) {
    budgetBtnLabel.textContent = rankingMaxPrice > 0 ? formatRankingBudgetOptionLabel(rankingMaxPrice, ui) : ui.rankingBudgetLabel;
  }

  const budgetTrig = document.getElementById('ranking-budget-trigger');
  if (budgetTrig) {
    budgetTrig.classList.toggle('has-budget', rankingMaxPrice > 0);
  }

  const resetBtn = document.getElementById('ranking-reset-all-btn');
  if (resetBtn) {
    resetBtn.classList.toggle('is-active', filtersActive);
    resetBtn.disabled = !filtersActive;
  }

  const readoutEl = document.getElementById('ranking-budget-readout');
  if (readoutEl) {
    readoutEl.textContent = formatRankingBudgetOptionLabel(rankingMaxPrice, ui);
  }

  const clearBtn = document.getElementById('ranking-budget-clear-btn');
  if (clearBtn) {
    clearBtn.disabled = rankingMaxPrice === 0;
  }

  const sliderEl = document.getElementById('ranking-budget-slider');
  if (sliderEl && document.activeElement !== sliderEl) {
    sliderEl.value = String(rankingMaxPrice > 0 ? Math.min(ceiling, Math.max(3000, rankingMaxPrice)) : ceiling + 1000);
  }

  const inputEl = document.getElementById('ranking-budget-input');
  if (inputEl && document.activeElement !== inputEl) {
    inputEl.value = rankingMaxPrice > 0 ? String(rankingMaxPrice) : '';
  }

  document.querySelectorAll('#ranking-budget-menu .ranking-budget-preset').forEach((btn) => {
    const amt = parseInt(btn.dataset.rankingBudgetOpt, 10) || 0;
    btn.classList.toggle('active', amt === rankingMaxPrice);
  });
}

function renderTop10Ranking() {
  const stage = document.getElementById('ranking-stage');
  if (!stage) return;

  const ui = t();
  if (!RANKING_BOARDS.some((b) => b.id === rankingBoard)) {
    rankingBoard = 'overall';
  }
  const boards = getActiveRankingBoards();
  const activeBoard = boards.find((b) => b.id === rankingBoard) || boards[0];
  const overallBoard = boards[0];
  const { top10, totalEligible } = collectRankingEntries();
  const customWeights = typeof hasCustomPillarWeights === 'function' && hasCustomPillarWeights();
  const filtersActive = hasActiveRankingFilters();

  let subtitleHtml = ui[activeBoard.subKey] || '';
  if (activeBoard.id === 'overall' && subtitleHtml.includes('{weights}')) {
    const linkBtn = `<button type="button" class="ranking-weights-hint-link" data-ranking-weights-hint="true">${ui.rankingWeightsLinkText}</button>`;
    subtitleHtml = subtitleHtml.replace('{weights}', linkBtn);
  }

  const boardTabsHtml = boards.slice(1)
    .map((b) => {
      const isAct = b.id === activeBoard.id;
      return `
        <button type="button" class="ranking-board-tab ${isAct ? 'active' : ''}" data-ranking-board="${b.id}">
          ${ui[b.labelKey]}
        </button>
      `;
    })
    .join('');

  const ceiling = getRankingPriceCeiling();
  const sliderMax = ceiling + 1000;
  const sliderVal = rankingMaxPrice > 0 ? Math.min(ceiling, Math.max(3000, rankingMaxPrice)) : sliderMax;
  const activeBudgetLabel = rankingMaxPrice > 0 ? formatRankingBudgetOptionLabel(rankingMaxPrice, ui) : ui.rankingBudgetLabel;
  const activeBudgetDisplay = formatRankingBudgetOptionLabel(rankingMaxPrice, ui);
  const budgetPresetsHtml = RANKING_BUDGET_PRESETS.map((amt) => {
    const isSel = rankingMaxPrice === amt;
    return `<button type="button" class="ranking-budget-preset ${isSel ? 'active' : ''}" data-ranking-budget-opt="${amt}">€${Math.round(amt / 1000)}k</button>`;
  }).join('');

  const bodyTypes = getActiveCarTypeOrder();
  const selectedBodyLabels = bodyTypes.filter((bt) => rankingBodyFilters.has(bt)).map((bt) => getCarTypeLabel(bt));
  const modelsTriggerLabel = formatRankingFilterTriggerLabel(ui.rankingFilterModels, selectedBodyLabels);
  const modelsOptsHtml = [
    `<button type="button" class="ranking-dd-opt ${rankingBodyFilters.size === 0 ? 'active' : ''}" data-ranking-body="all"><span>${ui.filterAll}</span><span class="ranking-dd-check">${rankingBodyFilters.size === 0 ? '✓' : ''}</span></button>`,
    ...bodyTypes.map((bt) => {
      const isAct = rankingBodyFilters.has(bt);
      return `<button type="button" class="ranking-dd-opt ${isAct ? 'active' : ''}" data-ranking-body="${bt}"><span>${getCarTypeLabel(bt)}</span><span class="ranking-dd-check">${isAct ? '✓' : ''}</span></button>`;
    })
  ].join('');

  const fuelOptions = [
    { id: 'petrol', label: ui.rankingFuelPetrol },
    { id: 'diesel', label: ui.rankingFuelDiesel },
    { id: 'hybrid', label: ui.rankingFuelHybrid }
  ];
  const selectedFuelLabels = fuelOptions.filter((f) => rankingFuelFilters.has(f.id)).map((f) => f.label);
  const fuelsTriggerLabel = formatRankingFilterTriggerLabel(ui.rankingFilterFuels, selectedFuelLabels);
  const fuelsOptsHtml = [
    `<button type="button" class="ranking-dd-opt ${rankingFuelFilters.size === 0 ? 'active' : ''}" data-ranking-fuel="all"><span>${ui.rankingFuelAll}</span><span class="ranking-dd-check">${rankingFuelFilters.size === 0 ? '✓' : ''}</span></button>`,
    ...fuelOptions.map((f) => {
      const isAct = rankingFuelFilters.has(f.id);
      return `<button type="button" class="ranking-dd-opt ${isAct ? 'active' : ''}" data-ranking-fuel="${f.id}"><span>${f.label}</span><span class="ranking-dd-check">${isAct ? '✓' : ''}</span></button>`;
    })
  ].join('');

  const gbOptions = [
    { id: 'manual', label: ui.rankingGbManual },
    { id: 'automatic', label: ui.rankingGbAuto }
  ];
  const activeGbObj = gbOptions.find((g) => g.id === rankingGearboxFilter);
  const gbTriggerLabel = activeGbObj ? `${ui.rankingFilterGearboxes}: ${activeGbObj.label}` : ui.rankingFilterGearboxes;
  const gbOptsHtml = [
    `<button type="button" class="ranking-dd-opt ${rankingGearboxFilter === 'all' ? 'active' : ''}" data-ranking-gb-filter="all"><span>${ui.rankingGbAll}</span><span class="ranking-dd-check">${rankingGearboxFilter === 'all' ? '✓' : ''}</span></button>`,
    ...gbOptions.map((g) => {
      const isAct = rankingGearboxFilter === g.id;
      return `<button type="button" class="ranking-dd-opt ${isAct ? 'active' : ''}" data-ranking-gb-filter="${g.id}"><span>${g.label}</span><span class="ranking-dd-check">${isAct ? '✓' : ''}</span></button>`;
    })
  ].join('');

  let c1ChipHtml = '';
  if (selectedLeftId) {
    const c1Base = getBaseCarById(selectedLeftId);
    const c1EngObj = c1Base && (c1Base.engines || []).find((e) => e.id === (selectedLeftEngineId || c1Base.defaultEngineId));
    const c1Label = c1Base ? (c1Base.gridLabel || c1Base.shortTitle) : selectedLeftId;
    const c1EngTxt = c1EngObj ? ` · ${formatPowerUnit(c1EngObj.engineBadge)}` : '';
    c1ChipHtml = `
      <span class="ranking-c1-chip">
        <span class="ranking-c1-tag">${ui.car1Tag}</span>
        <span class="ranking-c1-name">${c1Label}${c1EngTxt}</span>
        <button type="button" class="ranking-c1-clear" data-ranking-clear-c1="true" title="${escapeHtmlAttr(ui.closeBtn)}">✕</button>
      </span>
    `;
  }

  let c2ChipHtml = '';
  if (selectedRightId) {
    const c2Base = getBaseCarById(selectedRightId);
    const c2EngObj = c2Base && (c2Base.engines || []).find((e) => e.id === (selectedRightEngineId || c2Base.defaultEngineId));
    const c2Label = c2Base ? (c2Base.gridLabel || c2Base.shortTitle) : selectedRightId;
    const c2EngTxt = c2EngObj ? ` · ${formatPowerUnit(c2EngObj.engineBadge)}` : '';
    c2ChipHtml = `
      <span class="ranking-c2-chip">
        <span class="ranking-c2-tag">${ui.opponentTag}</span>
        <span class="ranking-c1-name">${c2Label}${c2EngTxt}</span>
        <button type="button" class="ranking-c1-clear" data-ranking-clear-c2="true" title="${escapeHtmlAttr(ui.closeBtn)}">✕</button>
      </span>
    `;
  }

  const contentHtml = buildRankingResultsHtml(top10, totalEligible, activeBoard, ui);

  const weightsPillHtml =
    activeBoard.usesWeights && customWeights
      ? `<button type="button" class="ranking-weights-pill" data-ranking-reset-weights="true" title="${escapeHtmlAttr(ui.rankingWeightsReset)}"><span>${ui.rankingWeightsActive}</span><span class="ranking-weights-clear" aria-hidden="true">✕</span></button>`
      : '';

  const prevTabsEl = stage.querySelector('.ranking-boards-tabs');
  const prevScrollLeft = prevTabsEl ? prevTabsEl.scrollLeft : 0;

  stage.innerHTML = `
    <div class="ranking-shell">
      <div class="ranking-header">
        <div class="ranking-header-copy">
          <h2 class="ranking-title">${ui.rankingTitle}</h2>
          <p class="ranking-subtitle">${subtitleHtml}</p>
        </div>
        <button type="button" class="stage-weights-cta-btn ${customWeights ? 'has-custom-weights' : ''}" id="ranking-weights-cta-btn" data-open-weights-cta="true">
          <svg class="stage-weights-cta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line>
            <line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line>
            <line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>
          </svg>
          <span class="stage-weights-cta-copy">
            <span class="stage-weights-cta-title">${ui.stageWeightsTitle || 'PRIORITY WEIGHTS'}</span>
            <span class="stage-weights-cta-sub">${customWeights ? (ui.stageWeightsSubActive || 'Custom active ✓') : (ui.stageWeightsSubDefault || 'Tailor scores to you')}</span>
          </span>
          <span class="stage-weights-cta-dot" aria-hidden="true"></span>
        </button>
        <div class="ranking-header-right">
          ${
            isEnthusiastMode() && activeBoard.supportsStageToggle
              ? `<div class="ranking-stage-toggle" role="group" aria-label="${escapeHtmlAttr(ui.tuningStageLabel)}">
                  <button type="button" class="ranking-stage-btn ${rankingStageMode === 'stock' ? 'active' : ''}" data-ranking-stage-mode="stock">${ui.rankingStageStock}</button>
                  <button type="button" class="ranking-stage-btn ${rankingStageMode === 'tuned' ? 'active' : ''}" data-ranking-stage-mode="tuned">${ui.rankingStageTuned}</button>
                </div>`
              : ''
          }
          <div class="ranking-contenders-slot">${c1ChipHtml}${c2ChipHtml}</div>
          <div class="ranking-header-meta">
            ${weightsPillHtml}
            <span class="ranking-count-pill" id="ranking-count-pill">${ui.rankingCountLabel.replace('{n}', String(totalEligible))}</span>
          </div>
        </div>
      </div>

      <div class="ranking-boards-bar" role="tablist" aria-label="${escapeHtmlAttr(ui.rankingTitle)}">
        <button type="button" class="ranking-overall-btn ${activeBoard.id === 'overall' ? 'active' : ''}" data-ranking-board="overall">
          ${getRankingOverallIconSvg()}
          <span>${ui[overallBoard.labelKey]}</span>
        </button>
        <span class="ranking-boards-divider" aria-hidden="true"></span>
        <div class="ranking-boards-slider">
          <button type="button" class="ranking-boards-arrow is-hidden" id="ranking-boards-prev" data-ranking-scroll="-1" aria-label="Scroll left" disabled>‹</button>
          <div class="ranking-boards-tabs" id="ranking-boards-tabs">
            ${boardTabsHtml}
          </div>
          <button type="button" class="ranking-boards-arrow is-hidden" id="ranking-boards-next" data-ranking-scroll="1" aria-label="Scroll right" disabled>›</button>
        </div>
        <span class="ranking-boards-divider" aria-hidden="true"></span>
        <div class="ranking-budget-wrap ${rankingOpenDropdown === 'budget' ? 'open' : ''}" id="ranking-budget-wrap">
          <button
            type="button"
            class="ranking-budget-btn ${rankingMaxPrice > 0 ? 'has-budget' : ''}"
            id="ranking-budget-trigger"
            data-ranking-budget-trigger="true"
            aria-expanded="${rankingOpenDropdown === 'budget'}"
          >
            <span class="ranking-budget-coin" aria-hidden="true">€</span>
            <span id="ranking-budget-btn-label">${activeBudgetLabel}</span>
            <span class="ranking-budget-chevron">▾</span>
          </button>
          <div class="ranking-budget-menu" id="ranking-budget-menu" role="menu">
            <div class="ranking-budget-head">
              <span class="ranking-budget-readout" id="ranking-budget-readout">${activeBudgetDisplay}</span>
              <button type="button" class="ranking-budget-clear-btn" id="ranking-budget-clear-btn" data-ranking-budget-opt="0" ${rankingMaxPrice === 0 ? 'disabled' : ''}>${ui.rankingBudgetAll}</button>
            </div>
            <div class="ranking-budget-slider-wrap">
              <input type="range" class="ranking-budget-slider" id="ranking-budget-slider" min="3000" max="${sliderMax}" step="1000" value="${sliderVal}" data-ceiling="${ceiling}" />
              <div class="ranking-budget-scale"><span>€3k</span><span>${ui.rankingBudgetAll}</span></div>
            </div>
            <div class="ranking-budget-stepper-row">
              <button type="button" class="ranking-budget-step-btn" data-ranking-budget-step="-1000">−1k</button>
              <label class="ranking-budget-input-wrap">
                <span>€</span>
                <input type="number" class="ranking-budget-input" id="ranking-budget-input" min="1000" max="500000" step="1000" value="${rankingMaxPrice > 0 ? rankingMaxPrice : ''}" placeholder="Any" />
              </label>
              <button type="button" class="ranking-budget-step-btn" data-ranking-budget-step="1000">+1k</button>
            </div>
            <div class="ranking-budget-presets">${budgetPresetsHtml}</div>
          </div>
        </div>
      </div>

      <div class="ranking-filters-bar">
        <div class="ranking-filters-left">
          <div class="ranking-dd-wrap ${rankingOpenDropdown === 'models' ? 'open' : ''}">
            <button type="button" class="ranking-dd-btn ${rankingBodyFilters.size > 0 ? 'has-selection' : ''}" data-ranking-dd-trigger="models" aria-expanded="${rankingOpenDropdown === 'models'}">
              ${getRankingModelsIconSvg()}
              <span>${modelsTriggerLabel}</span>
              <span class="ranking-dd-chevron">▾</span>
            </button>
            <div class="ranking-dd-menu" role="menu">${modelsOptsHtml}</div>
          </div>

          <div class="ranking-dd-wrap ${rankingOpenDropdown === 'fuels' ? 'open' : ''}">
            <button type="button" class="ranking-dd-btn ${rankingFuelFilters.size > 0 ? 'has-selection' : ''}" data-ranking-dd-trigger="fuels" aria-expanded="${rankingOpenDropdown === 'fuels'}">
              ${getRankingFuelIconSvg()}
              <span>${fuelsTriggerLabel}</span>
              <span class="ranking-dd-chevron">▾</span>
            </button>
            <div class="ranking-dd-menu" role="menu">${fuelsOptsHtml}</div>
          </div>

          <div class="ranking-dd-wrap ${rankingOpenDropdown === 'gearboxes' ? 'open' : ''}">
            <button type="button" class="ranking-dd-btn ${rankingGearboxFilter !== 'all' ? 'has-selection' : ''}" data-ranking-dd-trigger="gearboxes" aria-expanded="${rankingOpenDropdown === 'gearboxes'}">
              ${getRankingGearbox5IconSvg()}
              <span>${gbTriggerLabel}</span>
              <span class="ranking-dd-chevron">▾</span>
            </button>
            <div class="ranking-dd-menu" role="menu">${gbOptsHtml}</div>
          </div>
        </div>
        <div class="ranking-filters-right">
          <div class="ranking-scope-toggle" role="group">
            <button type="button" class="ranking-scope-btn ${rankingPerModel ? 'active' : ''}" data-ranking-scope="model">${ui.rankingScopePerModel}</button>
            <button type="button" class="ranking-scope-btn ${!rankingPerModel ? 'active' : ''}" data-ranking-scope="all">${ui.rankingScopeAllEngines}</button>
          </div>
          <button
            type="button"
            class="ranking-reset-btn ${filtersActive ? 'is-active' : ''}"
            id="ranking-reset-all-btn"
            data-ranking-reset-all="true"
            ${filtersActive ? '' : 'disabled'}
          >${ui.rankingResetAll}</button>
        </div>
      </div>

      <div id="ranking-results-container">${contentHtml}</div>
    </div>
  `;

  const tabsEl = document.getElementById('ranking-boards-tabs');
  if (tabsEl) {
    if (prevScrollLeft > 0) tabsEl.scrollLeft = prevScrollLeft;
    tabsEl.addEventListener('scroll', syncRankingBoardsArrows, { passive: true });
    syncRankingBoardsArrows();
  }

  if (typeof maybeStartPageTour === 'function') maybeStartPageTour('ranking');
}

function syncRankingBoardsArrows() {
  const tabsEl = document.getElementById('ranking-boards-tabs');
  const prevBtn = document.getElementById('ranking-boards-prev');
  const nextBtn = document.getElementById('ranking-boards-next');
  if (!tabsEl || !prevBtn || !nextBtn) return;

  const hasOverflow = tabsEl.scrollWidth > tabsEl.clientWidth + 2;
  prevBtn.classList.toggle('is-hidden', !hasOverflow);
  nextBtn.classList.toggle('is-hidden', !hasOverflow);
  if (!hasOverflow) {
    tabsEl.classList.remove('has-fade-left', 'has-fade-right');
    return;
  }

  const canPrev = tabsEl.scrollLeft > 2;
  const canNext = tabsEl.scrollLeft + tabsEl.clientWidth < tabsEl.scrollWidth - 2;
  tabsEl.classList.toggle('has-fade-left', canPrev);
  tabsEl.classList.toggle('has-fade-right', canNext);
  prevBtn.disabled = !canPrev;
  nextBtn.disabled = !canNext;
}

function setRankingWeightsSpotlight(active) {
  const isActive = Boolean(active);
  const btn = document.getElementById('weight-menu-toggle-btn');
  if (btn) btn.classList.toggle('is-weights-spotlight', isActive);
  const ctaBtn = document.getElementById('ranking-weights-cta-btn');
  if (ctaBtn) ctaBtn.classList.toggle('is-weights-spotlight', isActive);
}

function bindTop10RankingEvents() {
  const stage = document.getElementById('ranking-stage');
  if (!stage || stage.dataset.rankingBound === 'true') return;
  stage.dataset.rankingBound = 'true';

  stage.addEventListener('mouseover', (event) => {
    if (event.target.closest('[data-ranking-weights-hint]')) {
      setRankingWeightsSpotlight(true);
    }
  });

  stage.addEventListener('mouseout', (event) => {
    const hint = event.target.closest('[data-ranking-weights-hint]');
    if (hint && (!event.relatedTarget || !hint.contains(event.relatedTarget))) {
      setRankingWeightsSpotlight(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.ranking-dd-wrap') && !event.target.closest('.ranking-budget-wrap')) {
      if (rankingOpenDropdown !== null) {
        rankingOpenDropdown = null;
        document.querySelectorAll('#ranking-stage .ranking-dd-wrap.open, #ranking-stage .ranking-budget-wrap.open').forEach((el) => {
          el.classList.remove('open');
          const btn = el.querySelector('[aria-expanded]');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    }
  });

  window.addEventListener('resize', syncRankingBoardsArrows);

  stage.addEventListener('input', (event) => {
    if (event.target.id === 'ranking-budget-slider') {
      const ceiling = parseInt(event.target.dataset.ceiling, 10) || 30000;
      const val = parseInt(event.target.value, 10) || 0;
      rankingMaxPrice = val > ceiling ? 0 : val;
      rankingLimit = 10;
      refreshRankingResultsLive();
      return;
    }

    if (event.target.id === 'ranking-budget-input') {
      const raw = parseInt(event.target.value, 10);
      rankingMaxPrice = !raw || raw <= 0 ? 0 : Math.min(500000, raw);
      rankingLimit = 10;
      refreshRankingResultsLive();
    }
  });

  stage.addEventListener('keydown', (event) => {
    if (event.target.id === 'ranking-budget-input' && (event.key === 'Enter' || event.key === 'Escape')) {
      rankingOpenDropdown = null;
      const wrap = document.getElementById('ranking-budget-wrap');
      const trig = document.getElementById('ranking-budget-trigger');
      if (wrap) wrap.classList.remove('open');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    }
  });

  stage.addEventListener('click', (event) => {
    const scrollBtn = event.target.closest('[data-ranking-scroll]');
    if (scrollBtn) {
      const tabsEl = document.getElementById('ranking-boards-tabs');
      if (tabsEl) {
        const dir = parseInt(scrollBtn.dataset.rankingScroll, 10) || 1;
        tabsEl.scrollBy({ left: dir * 240, behavior: 'smooth' });
      }
      return;
    }
    const stageModeBtn = event.target.closest('[data-ranking-stage-mode]');
    if (stageModeBtn) {
      event.stopPropagation();
      rankingStageMode = stageModeBtn.getAttribute('data-ranking-stage-mode') === 'tuned' ? 'tuned' : 'stock';
      renderTop10Ranking();
      return;
    }

    const resetWeightsBtn = event.target.closest('[data-ranking-reset-weights]');
    if (resetWeightsBtn) {
      event.stopPropagation();
      pillarWeights = { ...getActiveDefaultWeights() };
      savePillarWeights();
      if (typeof renderWeightEqualizer === 'function') renderWeightEqualizer();
      updateArena();
      return;
    }

    const weightsHint = event.target.closest('[data-ranking-weights-hint]');
    if (weightsHint) {
      event.stopPropagation();
      setRankingWeightsSpotlight(false);
      const toggleBtn = document.getElementById('weight-menu-toggle-btn');
      if (toggleBtn) toggleBtn.click();
      return;
    }

    const ddTrig = event.target.closest('[data-ranking-dd-trigger]');
    if (ddTrig) {
      event.stopPropagation();
      const which = ddTrig.dataset.rankingDdTrigger;
      rankingOpenDropdown = rankingOpenDropdown === which ? null : which;
      renderTop10Ranking();
      return;
    }

    const budgetTrig = event.target.closest('[data-ranking-budget-trigger]');
    if (budgetTrig) {
      event.stopPropagation();
      rankingOpenDropdown = rankingOpenDropdown === 'budget' ? null : 'budget';
      renderTop10Ranking();
      return;
    }

    const budgetStepBtn = event.target.closest('[data-ranking-budget-step]');
    if (budgetStepBtn) {
      event.stopPropagation();
      const delta = parseInt(budgetStepBtn.dataset.rankingBudgetStep, 10) || 0;
      const ceiling = getRankingPriceCeiling();
      if (rankingMaxPrice === 0) {
        rankingMaxPrice = delta < 0 ? ceiling : 10000;
      } else {
        rankingMaxPrice = Math.min(500000, Math.max(1000, rankingMaxPrice + delta));
      }
      rankingLimit = 10;
      refreshRankingResultsLive();
      return;
    }

    const budgetOpt = event.target.closest('[data-ranking-budget-opt]');
    if (budgetOpt) {
      event.stopPropagation();
      rankingMaxPrice = parseInt(budgetOpt.dataset.rankingBudgetOpt, 10) || 0;
      rankingLimit = 10;
      refreshRankingResultsLive();
      return;
    }

    const resetBtn = event.target.closest('[data-ranking-reset-all]');
    if (resetBtn) {
      rankingBodyFilters.clear();
      rankingFuelFilters.clear();
      rankingGearboxFilter = 'all';
      rankingMaxPrice = 0;
      rankingPerModel = true;
      rankingLimit = 10;
      rankingOpenDropdown = null;
      renderTop10Ranking();
      return;
    }

    const clearC1Btn = event.target.closest('[data-ranking-clear-c1]');
    if (clearC1Btn) {
      event.stopPropagation();
      selectedLeftId = null;
      selectedLeftEngineId = null;
      selectedLeftGearboxId = null;
      updateArena();
      return;
    }

    const clearC2Btn = event.target.closest('[data-ranking-clear-c2]');
    if (clearC2Btn) {
      event.stopPropagation();
      selectedRightId = null;
      selectedRightEngineId = null;
      selectedRightGearboxId = null;
      updateArena();
      return;
    }

    const duelBtn = event.target.closest('[data-ranking-duel]');
    if (duelBtn) {
      event.stopPropagation();
      sendRankingEntryToDuel(duelBtn.dataset.rankingDuel, duelBtn.dataset.rankingEng, duelBtn.dataset.rankingGb || null);
      return;
    }

    const boardBtn = event.target.closest('[data-ranking-board]');
    if (boardBtn) {
      rankingBoard = boardBtn.dataset.rankingBoard;
      rankingLimit = 10;
      renderTop10Ranking();
      if (typeof syncBrowserHistory === 'function') syncBrowserHistory();
      return;
    }

    const bodyBtn = event.target.closest('[data-ranking-body]');
    if (bodyBtn) {
      event.stopPropagation();
      const val = bodyBtn.dataset.rankingBody;
      if (val === 'all') {
        rankingBodyFilters.clear();
      } else if (rankingBodyFilters.has(val)) {
        rankingBodyFilters.delete(val);
      } else {
        rankingBodyFilters.add(val);
      }
      rankingLimit = 10;
      renderTop10Ranking();
      return;
    }

    const fuelBtn = event.target.closest('[data-ranking-fuel]');
    if (fuelBtn) {
      event.stopPropagation();
      const val = fuelBtn.dataset.rankingFuel;
      if (val === 'all') {
        rankingFuelFilters.clear();
      } else if (rankingFuelFilters.has(val)) {
        rankingFuelFilters.delete(val);
      } else {
        rankingFuelFilters.add(val);
      }
      rankingLimit = 10;
      renderTop10Ranking();
      return;
    }

    const gbBtn = event.target.closest('[data-ranking-gb-filter]');
    if (gbBtn) {
      event.stopPropagation();
      rankingGearboxFilter = gbBtn.dataset.rankingGbFilter || 'all';
      rankingLimit = 10;
      renderTop10Ranking();
      return;
    }

    const scopeBtn = event.target.closest('[data-ranking-scope]');
    if (scopeBtn) {
      rankingPerModel = scopeBtn.dataset.rankingScope === 'model';
      rankingLimit = 10;
      renderTop10Ranking();
      return;
    }

    const showMoreBtn = event.target.closest('[data-ranking-show-more]');
    if (showMoreBtn) {
      rankingLimit = Math.min(100, rankingLimit + 5);
      refreshRankingResultsLive();
      return;
    }

    const openEl = event.target.closest('[data-ranking-open]');
    if (openEl) {
      isRankingView = false;
      openVehicleView(openEl.dataset.rankingOpen, openEl.dataset.rankingEng || null, openEl.dataset.rankingGb || null);
    }
  });
}
