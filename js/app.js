// ============================================================================
// AUTO DUEL — Shell Orchestrator, URL Router, HUD Controls & Boot
// ============================================================================

function initSpecHoverTooltip() {
  if (document.getElementById('spec-hover-tooltip')) return;
  const tipEl = document.createElement('div');
  tipEl.id = 'spec-hover-tooltip';
  tipEl.className = 'spec-hover-tooltip';
  tipEl.setAttribute('role', 'tooltip');
  tipEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tipEl);

  let activeTarget = null;
  let showTimer = null;

  const hideTip = () => {
    clearTimeout(showTimer);
    showTimer = null;
    activeTarget = null;
    tipEl.classList.remove('is-visible');
    tipEl.setAttribute('aria-hidden', 'true');
  };

  const positionTip = (el) => {
    const rect = el.getBoundingClientRect();
    const tipRect = tipEl.getBoundingClientRect();
    const margin = 10;
    const gap = 8;

    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(margin, Math.min(window.innerWidth - tipRect.width - margin, left));

    let top = rect.top - tipRect.height - gap;
    if (top < margin) {
      top = rect.bottom + gap;
    }
    if (top + tipRect.height > window.innerHeight - margin) {
      top = Math.max(margin, window.innerHeight - tipRect.height - margin);
    }

    tipEl.style.left = `${Math.round(left)}px`;
    tipEl.style.top = `${Math.round(top)}px`;
  };

  const showTip = (el) => {
    const title = el.getAttribute('data-tip-title') || '';
    const body = el.getAttribute('data-tip-body') || '';
    const hint = el.getAttribute('data-tip-hint') || '';
    if (!body) return;

    tipEl.innerHTML = `
      ${title ? `<div class="spec-tip-title">${title}</div>` : ''}
      <div class="spec-tip-body">${body}</div>
      ${hint ? `<div class="spec-tip-hint">${hint}</div>` : ''}
    `;
    tipEl.setAttribute('aria-hidden', 'false');
    tipEl.classList.add('is-visible');
    positionTip(el);
  };

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-tip-body]');
    if (!target) {
      if (activeTarget) hideTip();
      return;
    }
    if (target === activeTarget) return;
    const wasVisible = tipEl.classList.contains('is-visible');
    activeTarget = target;
    clearTimeout(showTimer);
    if (wasVisible) {
      showTip(target);
    } else {
      showTimer = setTimeout(() => {
        if (activeTarget === target) showTip(target);
      }, 130);
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (!activeTarget) return;
    const related = e.relatedTarget;
    if (related && activeTarget.contains(related)) return;
    if (related && related.closest && related.closest('[data-tip-body]')) return;
    hideTip();
  });

  document.addEventListener('mousedown', hideTip, { passive: true });
  document.addEventListener('scroll', hideTip, { capture: true, passive: true });
}


function applyStaticTranslations() {
  const ui = t();
  document.documentElement.lang = currentLang;

  const brandSubtitle = document.getElementById('brand-subtitle');
  if (brandSubtitle) brandSubtitle.textContent = isEnthusiastMode() ? (ui.brandSubtitleEnthusiast || ui.brandSubtitle) : ui.brandSubtitle;

  const modeSwitcher = document.getElementById('mode-switcher');
  if (modeSwitcher) modeSwitcher.title = ui.modeSwitchTitle || '';
  const modeEvBtn = document.getElementById('mode-everyday-btn');
  const modeEnBtn = document.getElementById('mode-enthusiast-btn');
  if (modeEvBtn) {
    modeEvBtn.textContent = ui.modeEveryday || 'Everyday';
    modeEvBtn.classList.toggle('active', !isEnthusiastMode());
  }
  if (modeEnBtn) {
    modeEnBtn.textContent = ui.modeEnthusiast || 'Enthusiast';
    modeEnBtn.classList.toggle('active', isEnthusiastMode());
  }

  const navCatalogLabel = document.getElementById('nav-catalog-label');
  const navCatalogCount = document.getElementById('nav-catalog-count');
  const navShowroomLabel = document.getElementById('nav-showroom-label');
  const navCompareLabel = document.getElementById('nav-compare-label');
  const navRankingLabel = document.getElementById('nav-ranking-label');
  if (navCatalogLabel) navCatalogLabel.textContent = ui.navShowroom;
  if (navCatalogCount) navCatalogCount.textContent = String(getActiveRoster().length);
  if (navShowroomLabel) {
    const activeVehicleId = getNavVehicleTargetId();
    const activeVehicleBase = activeVehicleId ? getBaseCarById(activeVehicleId) : null;
    navShowroomLabel.textContent = activeVehicleBase
      ? (activeVehicleBase.gridLabel || activeVehicleBase.shortTitle)
      : ui.navVehicle;
  }
  if (navCompareLabel) navCompareLabel.textContent = ui.navCompare;
  if (navRankingLabel) navRankingLabel.textContent = ui.navRanking;

  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.title = ui.themeToggleTitle;
    themeToggleBtn.setAttribute('aria-label', ui.themeToggleTitle);
  }

  document.querySelectorAll('.lang-btn[data-lang-choice]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang-choice') === currentLang);
  });

  document.getElementById('tag-car-1').textContent = ui.car1Tag;
  document.getElementById('tag-opponent').textContent = ui.opponentTag;
  document.getElementById('expand-label-left').textContent = ui.expandFullCar;
  document.getElementById('expand-label-right').textContent = ui.expandFullCar;
  ['left', 'right'].forEach((side) => {
    const labelEl = document.getElementById(`duel-indepth-label-${side}`);
    const btnEl = document.getElementById(`duel-indepth-${side}`);
    if (labelEl) labelEl.textContent = ui.inspectCardBtn;
    if (btnEl) btnEl.setAttribute('aria-label', ui.inspectCardBtn);
    const swapLabelEl = document.getElementById(`swap-car-label-${side}`);
    const swapBtnEl = document.getElementById(`swap-car-${side}-btn`);
    if (swapLabelEl) swapLabelEl.textContent = ui.swapCarBtn;
    if (swapBtnEl) {
      swapBtnEl.title = ui.swapCarTitle;
      swapBtnEl.setAttribute('aria-label', ui.swapCarTitle);
    }
  });
  const navCompareHint = document.getElementById('nav-compare-hint');
  if (navCompareHint) navCompareHint.textContent = ui.compareNeedTwoCars;
  document.getElementById('lightbox-close-btn').textContent = ui.closeBtn;
  const prevDosBtn = document.getElementById('dossier-nav-prev');
  const nextDosBtn = document.getElementById('dossier-nav-next');
  const engPickClose = document.getElementById('engine-picker-close-btn');
  if (prevDosBtn) prevDosBtn.setAttribute('aria-label', ui.ariaPrevDossier);
  if (nextDosBtn) nextDosBtn.setAttribute('aria-label', ui.ariaNextDossier);
  if (engPickClose) engPickClose.setAttribute('aria-label', ui.closeBtn);

  const footerImpressum = document.getElementById('footer-impressum-link');
  const footerPrivacy = document.getElementById('footer-privacy-link');
  if (footerImpressum) footerImpressum.textContent = ui.footerImpressum;
  if (footerPrivacy) footerPrivacy.textContent = ui.footerPrivacy;

  const indexBtnLabel = document.getElementById('index-classes-btn-label');
  const indexPopoverTitle = document.getElementById('index-classes-popover-title');
  if (indexBtnLabel) indexBtnLabel.textContent = ui.indexClassesBtn;
  if (indexPopoverTitle) indexPopoverTitle.textContent = ui.indexClassesTitle;

  const weightBtnLabel = document.getElementById('weight-menu-btn-label');
  const weightPopoverTitle = document.getElementById('weight-popover-title');
  const weightResetBtn = document.getElementById('weight-reset-btn');
  if (weightBtnLabel) weightBtnLabel.textContent = ui.weightMenuBtn;
  if (weightPopoverTitle) weightPopoverTitle.textContent = ui.weightPopoverTitle;
  if (weightResetBtn) weightResetBtn.textContent = ui.weightResetBtn;

  const catalogSearch = document.getElementById('catalog-search');
  if (catalogSearch) catalogSearch.placeholder = ui.searchPlaceholder;
  const catalogBrandTrigger = document.getElementById('catalog-brand-trigger');
  if (catalogBrandTrigger) catalogBrandTrigger.setAttribute('aria-label', ui.brandLabel);
  const catalogSortLabel = document.getElementById('catalog-sort-label');
  if (catalogSortLabel) catalogSortLabel.textContent = ui.sortLabel;
  if (typeof renderSearchHelpPopover === 'function') renderSearchHelpPopover();
  if (typeof renderBrandDropdown === 'function') renderBrandDropdown();
  if (typeof renderCatalogFilters === 'function') renderCatalogFilters();
  if (typeof renderSortDropdown === 'function') renderSortDropdown();

  if (typeof renderWeightEqualizer === 'function') renderWeightEqualizer();
  if (typeof syncTourHelpButton === 'function') syncTourHelpButton();
  applyCarRequestTranslations(ui);
  renderHomeLanding();
}


let compareHintTimer = null;
let compareShakeTimer = null;

function hideCompareHint() {
  clearTimeout(compareHintTimer);
  compareHintTimer = null;
  const hint = document.getElementById('nav-compare-hint');
  if (hint) {
    hint.classList.remove('is-visible');
    hint.setAttribute('aria-hidden', 'true');
  }
}

function triggerCompareGuardFeedback() {
  const btn = document.getElementById('nav-compare-btn');
  const hint = document.getElementById('nav-compare-hint');
  if (btn) {
    clearTimeout(compareShakeTimer);
    btn.classList.remove('is-shaking');
    void btn.offsetWidth;
    btn.classList.add('is-shaking');
    compareShakeTimer = setTimeout(() => {
      btn.classList.remove('is-shaking');
    }, 400);
  }
  if (hint) {
    hint.textContent = t().compareNeedTwoCars;
    hint.classList.add('is-visible');
    hint.setAttribute('aria-hidden', 'false');
    clearTimeout(compareHintTimer);
    compareHintTimer = setTimeout(() => {
      hideCompareHint();
    }, 2400);
  }
}

let isRestoringHistory = false;
let lastHistoryKey = '';

function getCurrentHistorySnapshot(modal = null) {
  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  const view = isHomeView
    ? 'home'
    : isRankingView
      ? 'ranking'
      : isVehicleView
        ? 'vehicle'
        : bothSelected && !smashPickerForceOpen
          ? 'compare'
          : 'showroom';
  return {
    autoDuelHistory: true,
    view,
    rankingBoard,
    modal: modal || null,
    vehicleViewCarId,
    vehicleViewEngineId,
    vehicleViewGearboxId,
    selectedLeftId,
    selectedLeftEngineId,
    selectedLeftGearboxId,
    selectedRightId,
    selectedRightEngineId,
    selectedRightGearboxId,
    smashPickerForceOpen: view === 'showroom' && bothSelected
  };
}

function getHistoryStateKey(snap) {
  if (!snap) return '';
  let base = snap.view || 'showroom';
  if (snap.view === 'ranking') {
    base = 'ranking';
  } else if (snap.view === 'vehicle') {
    base = `vehicle:${snap.vehicleViewCarId || ''}`;
  } else if (snap.view === 'compare') {
    base = `compare:${snap.selectedLeftId || ''}+${snap.selectedRightId || ''}`;
  }
  return snap.modal ? `${base}|modal:${snap.modal}` : base;
}

function buildHistoryHash(snap) {
  if (!snap) return '#home';
  if (snap.view === 'home') return '#home';
  if (snap.view === 'ranking') return '#top10';
  if (snap.view === 'vehicle') return `#vehicle/${snap.vehicleViewCarId || ''}`;
  if (snap.view === 'compare') return `#compare/${snap.selectedLeftId || ''}+${snap.selectedRightId || ''}`;
  return '#showroom';
}

function syncBrowserHistory() {
  if (isRestoringHistory || !window.history || typeof window.history.pushState !== 'function') return;
  const snap = getCurrentHistorySnapshot(null);
  const key = getHistoryStateKey(snap);
  const hash = buildHistoryHash(snap);
  const replacingModal = Boolean(window.history.state && window.history.state.autoDuelHistory && window.history.state.modal);
  try {
    if (!lastHistoryKey || key === lastHistoryKey || replacingModal) {
      window.history.replaceState(snap, '', hash);
    } else {
      window.history.pushState(snap, '', hash);
    }
    lastHistoryKey = key;
  } catch {}
}

function pushModalHistory(modalName) {
  if (isRestoringHistory || !window.history || typeof window.history.pushState !== 'function') return;
  const cur = window.history.state;
  if (cur && cur.autoDuelHistory && cur.modal === modalName) return;
  const snap = getCurrentHistorySnapshot(modalName);
  try {
    window.history.pushState(snap, '', buildHistoryHash(snap));
    lastHistoryKey = getHistoryStateKey(snap);
  } catch {}
}

function popModalHistory(modalName, skipHistory = false) {
  if (skipHistory === true || isRestoringHistory || !window.history) return;
  const cur = window.history.state;
  if (cur && cur.autoDuelHistory && cur.modal === modalName) {
    try {
      window.history.back();
    } catch {}
  }
}

function restoreHistoryState(event) {
  isRestoringHistory = true;
  try {
    const st = event && event.state;
    if (!st || !st.autoDuelHistory) {
      closeAllMenusAndModals(true);
      return;
    }

    const currentBaseKey = getHistoryStateKey(getCurrentHistorySnapshot(null));
    const targetKey = getHistoryStateKey(st);
    closeAllMenusAndModals(true);

    if (!st.modal && targetKey === currentBaseKey) {
      lastHistoryKey = targetKey;
      return;
    }

    cancelDuelTransition();
    selectedLeftId = normalizeCarId(st.selectedLeftId) || null;
    selectedLeftEngineId = st.selectedLeftEngineId || null;
    selectedLeftGearboxId = st.selectedLeftGearboxId || null;
    selectedRightId = normalizeCarId(st.selectedRightId) || null;
    selectedRightEngineId = st.selectedRightEngineId || null;
    selectedRightGearboxId = st.selectedRightGearboxId || null;
    vehicleViewCarId = normalizeCarId(st.vehicleViewCarId) || null;
    vehicleViewEngineId = st.vehicleViewEngineId || null;
    vehicleViewGearboxId = st.vehicleViewGearboxId || null;

    if (st.view === 'home') {
      isHomeView = true;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = false;
    } else if (st.view === 'ranking') {
      isHomeView = false;
      isRankingView = true;
      isVehicleView = false;
      smashPickerForceOpen = false;
      if (st.rankingBoard) rankingBoard = st.rankingBoard;
    } else if (st.view === 'vehicle') {
      isHomeView = false;
      isRankingView = false;
      isVehicleView = true;
      smashPickerForceOpen = false;
    } else if (st.view === 'compare' && selectedLeftId && selectedRightId) {
      isHomeView = false;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = false;
    } else {
      isHomeView = false;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = Boolean(selectedLeftId && selectedRightId);
    }

    lastHistoryKey = getHistoryStateKey(getCurrentHistorySnapshot(null));
    updateArena();
  } finally {
    isRestoringHistory = false;
  }
}

function getNavVehicleTargetId() {
  return vehicleViewCarId || selectedLeftId || selectedRightId || null;
}

function openRankingView() {
  cancelDuelTransition();
  closeAllMenusAndModals(true);
  isHomeView = false;
  isVehicleView = false;
  isRankingView = true;
  updateArena();
}

function syncTopNavState() {
  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  const showHome = Boolean(isHomeView);
  const showRanking = !showHome && Boolean(isRankingView);
  const showVehicle = !showHome && !showRanking && Boolean(isVehicleView);
  const showSmashGrid = !showHome && !showRanking && !showVehicle && (!bothSelected || smashPickerForceOpen);
  const showDuel = !showHome && !showRanking && !showVehicle && bothSelected && !smashPickerForceOpen;

  const navCatalog = document.getElementById('nav-catalog-btn');
  const navShowroom = document.getElementById('nav-showroom-btn');
  const navShowroomLabel = document.getElementById('nav-showroom-label');
  const navCompare = document.getElementById('nav-compare-btn');
  const navCompareDot = document.getElementById('nav-compare-dot');
  const navRanking = document.getElementById('nav-ranking-btn');

  const activeVehicleId = getNavVehicleTargetId();
  const activeVehicleBase = activeVehicleId ? getBaseCarById(activeVehicleId) : null;

  if (navCatalog) navCatalog.classList.toggle('active', showSmashGrid);
  if (navShowroom) {
    navShowroom.disabled = !activeVehicleBase;
    navShowroom.classList.toggle('active', showVehicle);
  }
  if (navShowroomLabel) {
    navShowroomLabel.textContent = activeVehicleBase
      ? (activeVehicleBase.gridLabel || activeVehicleBase.shortTitle)
      : t().navVehicle;
  }
  if (navCompare) {
    navCompare.disabled = false;
    navCompare.classList.toggle('active', showDuel);
    navCompare.classList.toggle('is-locked', !bothSelected);
  }
  if (navCompareDot) {
    navCompareDot.hidden = !bothSelected;
  }
  if (navRanking) {
    navRanking.classList.toggle('active', showRanking);
  }
  if (bothSelected) {
    hideCompareHint();
  }
}

function updateArena() {
  if (typeof syncTourHelpButton === 'function') syncTourHelpButton();
  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  const showHome = Boolean(isHomeView);
  const showRanking = !showHome && Boolean(isRankingView);
  const showVehicle = !showHome && !showRanking && Boolean(isVehicleView);
  const showSmashGrid = !showHome && !showRanking && !showVehicle && (!bothSelected || smashPickerForceOpen);
  const pendingVehicleLoad = showVehicle && needsVehicleHydration(vehicleViewCarId);
  const pendingCompareLoad =
    !showHome &&
    !showRanking &&
    !showVehicle &&
    !showSmashGrid &&
    bothSelected &&
    (needsVehicleHydration(selectedLeftId) || needsVehicleHydration(selectedRightId));

  const duelStage = document.querySelector('.duel-stage');
  const versusArena = document.getElementById('versus-arena');
  const homeStage = document.getElementById('home-landing-stage');
  const smashStage = document.getElementById('smash-picker-stage');
  const rankingStage = document.getElementById('ranking-stage');
  const vehicleStage = document.getElementById('vehicle-stage');

  document.body.classList.toggle('is-home-view', showHome);
  if (duelStage) {
    duelStage.classList.toggle('no-left-car', showHome || showRanking || showVehicle || showSmashGrid || pendingCompareLoad || !selectedLeftId);
    duelStage.classList.toggle('no-right-car', showHome || showRanking || showVehicle || showSmashGrid || pendingCompareLoad || !selectedRightId);
  }
  if (versusArena) {
    versusArena.classList.toggle('awaiting-selection', showHome || showRanking || showVehicle || showSmashGrid || pendingCompareLoad);
    versusArena.classList.toggle('has-left-car', !showHome && !showVehicle && Boolean(selectedLeftId));
    versusArena.classList.toggle('has-right-car', !showHome && !showVehicle && Boolean(selectedRightId));
  }
  if (homeStage) {
    homeStage.classList.toggle('is-hidden', !showHome);
    homeStage.setAttribute('aria-hidden', String(!showHome));
  }
  if (smashStage) {
    smashStage.classList.toggle('is-hidden', !showSmashGrid);
    smashStage.setAttribute('aria-hidden', String(!showSmashGrid));
  }
  if (rankingStage) {
    rankingStage.classList.toggle('is-hidden', !showRanking);
    rankingStage.setAttribute('aria-hidden', String(!showRanking));
  }
  if (vehicleStage) {
    vehicleStage.classList.toggle('is-hidden', !showVehicle);
    vehicleStage.setAttribute('aria-hidden', String(!showVehicle));
  }

  applyStaticTranslations();
  syncTopNavState();
  syncBrowserHistory();
  renderSmashPicker();

  if (showRanking) {
    const statsCenter = document.getElementById('stats-center');
    if (statsCenter) statsCenter.innerHTML = '';
    bindTop10RankingEvents();
    const pendingAll = getActiveRoster().some((c) => !isVehicleHydrated(c.id));
    if (pendingAll) {
      renderTop10RankingLoading();
      ensureAllVehiclesLoaded().then(() => {
        if (isRankingView && !isHomeView) renderTop10Ranking();
      });
    } else {
      renderTop10Ranking();
    }
    return;
  }

  if (showVehicle) {
    const statsCenter = document.getElementById('stats-center');
    if (statsCenter) statsCenter.innerHTML = '';
    if (pendingVehicleLoad) {
      ensureVehiclesLoaded([vehicleViewCarId]).then(() => updateArena());
      return;
    }
    renderVehicleView();
    return;
  }

  if (showHome || showSmashGrid || !bothSelected) {
    const statsCenter = document.getElementById('stats-center');
    if (statsCenter) statsCenter.innerHTML = '';
    return;
  }

  if (pendingCompareLoad) {
    ensureVehiclesLoaded([selectedLeftId, selectedRightId]).then(() => updateArena());
    return;
  }

  const leftCar = getCarById(selectedLeftId, selectedLeftEngineId, selectedLeftGearboxId, isEnthusiastMode() ? selectedLeftStageId : null);
  const rightCar = getCarById(selectedRightId, selectedRightEngineId, selectedRightGearboxId, isEnthusiastMode() ? selectedRightStageId : null);

  // Render Left and Right Forza Stat Columns
  updateStatColumnsOnly();

  // Update Center Split-Screen Images & Labels (always face each other toward the center VS line)
  const imgLeft = document.getElementById('img-left');
  const imgRight = document.getElementById('img-right');
  imgLeft.src = leftCar.image;
  imgLeft.alt = leftCar.fullName;
  imgLeft.classList.toggle('mirrored-car', (leftCar.imageFacing || 'right') === 'left');
  imgRight.src = rightCar.image;
  imgRight.alt = rightCar.fullName;
  imgRight.classList.toggle('mirrored-car', (rightCar.imageFacing || 'right') === 'right');

  document.getElementById('watermark-left').textContent = `#${leftCar.number}`;
  document.getElementById('watermark-right').textContent = `#${rightCar.number}`;

  // Render Interactive Engine, Gearbox & Tuning Stage Selectors
  renderEngineSelector('left', leftCar);
  renderEngineSelector('right', rightCar);
  renderGearboxSelector('left', leftCar);
  renderGearboxSelector('right', rightCar);
  renderStageSelector('left', leftCar);
  renderStageSelector('right', rightCar);

  // Render Remarkable Positive & Negative Traits directly under each Car Picture
  renderCarTraitsTray(leftCar, 'traits-left');
  renderCarTraitsTray(rightCar, 'traits-right');
  syncCarViewportAlignment();

  if (smashAlignmentTimer) clearTimeout(smashAlignmentTimer);
  smashAlignmentTimer = setTimeout(() => {
    syncCarViewportAlignment();
  }, 430);

  if (typeof maybeStartPageTour === 'function') maybeStartPageTour('duel');
}

// Initialize Interactive Engine Selector Menus on Both Sides
function initEngineSelectorMenus() {
  const leftWrapper = document.getElementById('engine-wrapper-left');
  const leftBtn = document.getElementById('engine-btn-left');
  const leftDropdown = document.getElementById('engine-dropdown-left');

  const rightWrapper = document.getElementById('engine-wrapper-right');
  const rightBtn = document.getElementById('engine-btn-right');
  const rightDropdown = document.getElementById('engine-dropdown-right');

  const gbLeftWrapper = document.getElementById('gearbox-wrapper-left');
  const gbLeftBtn = document.getElementById('gearbox-btn-left');
  const gbLeftDropdown = document.getElementById('gearbox-dropdown-left');

  const gbRightWrapper = document.getElementById('gearbox-wrapper-right');
  const gbRightBtn = document.getElementById('gearbox-btn-right');
  const gbRightDropdown = document.getElementById('gearbox-dropdown-right');

  const closeAllSelectorMenus = (exceptDropdown = null) => {
    [
      [leftBtn, leftDropdown],
      [rightBtn, rightDropdown],
      [gbLeftBtn, gbLeftDropdown],
      [gbRightBtn, gbRightDropdown]
    ].forEach(([b, d]) => {
      if (b && d && d !== exceptDropdown) setPopupOpen(b, d, false);
    });
  };

  leftBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !leftDropdown.classList.contains('open');
    closeAllSelectorMenus(leftDropdown);
    setPopupOpen(leftBtn, leftDropdown, open);
  });

  rightBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !rightDropdown.classList.contains('open');
    closeAllSelectorMenus(rightDropdown);
    setPopupOpen(rightBtn, rightDropdown, open);
  });

  if (gbLeftBtn && gbLeftDropdown) {
    gbLeftBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !gbLeftDropdown.classList.contains('open');
      closeAllSelectorMenus(gbLeftDropdown);
      setPopupOpen(gbLeftBtn, gbLeftDropdown, open);
    });
  }

  if (gbRightBtn && gbRightDropdown) {
    gbRightBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !gbRightDropdown.classList.contains('open');
      closeAllSelectorMenus(gbRightDropdown);
      setPopupOpen(gbRightBtn, gbRightDropdown, open);
    });
  }

  document.addEventListener('click', (e) => {
    if (!leftWrapper.contains(e.target)) {
      setPopupOpen(leftBtn, leftDropdown, false);
    }
    if (!rightWrapper.contains(e.target)) {
      setPopupOpen(rightBtn, rightDropdown, false);
    }
    if (gbLeftWrapper && !gbLeftWrapper.contains(e.target)) {
      setPopupOpen(gbLeftBtn, gbLeftDropdown, false);
    }
    if (gbRightWrapper && !gbRightWrapper.contains(e.target)) {
      setPopupOpen(gbRightBtn, gbRightDropdown, false);
    }
  });

  const openSingleCarSwap = (targetSlot) => {
    cancelDuelTransition();
    closeAllMenusAndModals(true);
    activeRosterTarget = targetSlot;
    isHomeView = false;
    isRankingView = false;
    isVehicleView = false;
    smashPickerForceOpen = true;
    updateArena();
  };
  const swapLeftBtn = document.getElementById('swap-car-left-btn');
  const swapRightBtn = document.getElementById('swap-car-right-btn');
  if (swapLeftBtn) swapLeftBtn.addEventListener('click', () => openSingleCarSwap('p1'));
  if (swapRightBtn) swapRightBtn.addEventListener('click', () => openSingleCarSwap('p2'));
}

// Initialize Top Navigation Bar (Showroom | Vehicle | Compare | Top 10)
function initTopNav() {
  const navCatalog = document.getElementById('nav-catalog-btn');
  const navShowroom = document.getElementById('nav-showroom-btn');
  const navCompare = document.getElementById('nav-compare-btn');
  const navRanking = document.getElementById('nav-ranking-btn');
  const compareWrap = document.getElementById('nav-compare-wrap');
  const vehicleBackBtn = document.getElementById('vehicle-back-btn');

  if (navCatalog) {
    navCatalog.addEventListener('click', () => {
      cancelDuelTransition();
      closeAllMenusAndModals(true);
      isHomeView = false;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = true;
      updateArena();
    });
  }

  if (navShowroom) {
    navShowroom.addEventListener('click', () => {
      const targetId = getNavVehicleTargetId();
      if (!targetId) return;
      openVehicleView(targetId);
    });
  }

  if (vehicleBackBtn) {
    vehicleBackBtn.addEventListener('click', () => {
      cancelDuelTransition();
      closeAllMenusAndModals(true);
      isHomeView = false;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = true;
      updateArena();
    });
  }

  if (navCompare) {
    navCompare.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!(selectedLeftId && selectedRightId)) {
        triggerCompareGuardFeedback();
        return;
      }
      hideCompareHint();
      cancelDuelTransition();
      closeAllMenusAndModals(true);
      isHomeView = false;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = false;
      updateArena();
    });
  }

  if (navRanking) {
    navRanking.addEventListener('click', () => {
      openRankingView();
    });
  }

  if (compareWrap) {
    document.addEventListener('click', (e) => {
      if (!compareWrap.contains(e.target)) {
        hideCompareHint();
      }
    });
  }
}

// Initialize Theme & Segmented Language Controls in Top HUD
function initHudUtilityMenus() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', currentTheme);
    });
  }

  document.querySelectorAll('.lang-btn[data-lang-choice]').forEach((item) => {
    item.addEventListener('click', () => {
      const nextLang = item.getAttribute('data-lang-choice');
      if (!nextLang || nextLang === currentLang) return;
      currentLang = nextLang;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {}
      updateArena();
    });
  });
}

// Initialize Clickable Index Classes Popover Menu
function initClassIndexMenu() {
  const toggleBtn = document.getElementById('class-menu-toggle-btn');
  const popover = document.getElementById('class-menu-popover');
  const closeBtn = document.getElementById('class-popover-close');
  const wrapper = document.getElementById('class-menu-wrapper');
  if (!toggleBtn || !popover || !wrapper) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isCurrentlyOpen = popover.classList.contains('open');
    if (!isCurrentlyOpen) {
      setPopupOpen(
        document.getElementById('weight-menu-toggle-btn'),
        document.getElementById('weight-menu-popover'),
        false
      );
    }
    setPopupOpen(toggleBtn, popover, !isCurrentlyOpen);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPopupOpen(toggleBtn, popover, false);
    });
  }

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target) && !e.target.closest('[data-open-weights-cta]')) {
      setPopupOpen(toggleBtn, popover, false);
    }
  });
}

const WEIGHT_EQ_PRESETS = [
  { id: 'balanced', key: 'eqPresetBalanced', weights: { performanceDynamics: 3, reliabilityQuality: 3, runningCostsTco: 3, comfortCabin: 3, spacePracticality: 3 } },
  { id: 'reliability', key: 'eqPresetReliability', weights: { performanceDynamics: 2, reliabilityQuality: 5, runningCostsTco: 4, comfortCabin: 3, spacePracticality: 3 } },
  { id: 'budget', key: 'eqPresetBudget', weights: { performanceDynamics: 2, reliabilityQuality: 4, runningCostsTco: 5, comfortCabin: 2, spacePracticality: 3 } },
  { id: 'driving', key: 'eqPresetDriving', weights: { performanceDynamics: 5, reliabilityQuality: 3, runningCostsTco: 2, comfortCabin: 3, spacePracticality: 2 } },
  { id: 'family', key: 'eqPresetFamily', weights: { performanceDynamics: 2, reliabilityQuality: 4, runningCostsTco: 3, comfortCabin: 4, spacePracticality: 5 } }
];

function getNormalizedPillarShares() {
  const pillars = getActivePillars();
  const mults = pillars.map((p) => WEIGHT_LEVEL_MULTIPLIERS[pillarWeights[p.id] || 3] || 1.0);
  const sum = mults.reduce((a, b) => a + b, 0) || 1;
  const raw = mults.map((m) => (m / sum) * 100);
  const rounded = raw.map((v) => Math.floor(v));
  let remainder = 100 - rounded.reduce((a, b) => a + b, 0);
  const order = raw
    .map((v, i) => ({ i, frac: v - rounded[i] }))
    .sort((a, b) => b.frac - a.frac);
  for (let k = 0; k < order.length && remainder > 0; k++, remainder--) {
    rounded[order[k].i] += 1;
  }
  const map = {};
  pillars.forEach((p, i) => {
    map[p.id] = rounded[i];
  });
  return map;
}

function getActiveEqPresetId() {
  if (isEnthusiastMode()) return null;
  const pillars = getActivePillars();
  const match = WEIGHT_EQ_PRESETS.find((pr) =>
    pillars.every((p) => (pillarWeights[p.id] || 3) === (pr.weights[p.id] || 3))
  );
  return match ? match.id : null;
}

function getEqCurveGeometry() {
  // 5 rows centered vertically at y = 16, 56, 96, 136, 176 in a 200x192 SVG viewBox
  const width = 200;
  const ys = [16, 56, 96, 136, 176];
  const pts = getActivePillars().map((p, idx) => {
    const level = pillarWeights[p.id] || 3;
    const norm = (level - 1) / 4; // 0..1
    const x = norm * width;
    return { x, y: ys[idx] };
  });

  let linePath = `M ${pts[0].x.toFixed(1)} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const curr = pts[i];
    const next = pts[i + 1];
    const cy = ((curr.y + next.y) / 2).toFixed(1);
    linePath += ` C ${curr.x.toFixed(1)} ${cy}, ${next.x.toFixed(1)} ${cy}, ${next.x.toFixed(1)} ${next.y}`;
  }
  return { linePath };
}

function getEqFillSegment(level) {
  const pct = ((level - 1) / 4) * 100;
  if (pct >= 50) {
    return { left: 50, width: pct - 50 };
  }
  return { left: pct, width: 50 - pct };
}

function updateWeightEqualizerVisuals() {
  const isCustom = hasCustomPillarWeights();
  const toggleBtn = document.getElementById('weight-menu-toggle-btn');
  if (toggleBtn) {
    toggleBtn.classList.toggle('has-custom-weights', isCustom);
  }
  const activeDot = document.getElementById('weight-active-dot');
  if (activeDot) {
    activeDot.hidden = !isCustom;
  }
  const ui = t();
  document.querySelectorAll('.stage-weights-cta-btn').forEach((ctaBtn) => {
    ctaBtn.classList.toggle('has-custom-weights', isCustom);
    const titleSpan = ctaBtn.querySelector('.stage-weights-cta-title');
    const subSpan = ctaBtn.querySelector('.stage-weights-cta-sub');
    if (titleSpan) titleSpan.textContent = ui.stageWeightsTitle || 'PRIORITY WEIGHTS';
    if (subSpan) {
      subSpan.textContent = isCustom
        ? (ui.stageWeightsSubActive || 'Custom active ✓')
        : (ui.stageWeightsSubDefault || 'Tailor scores to you');
    }
  });
  const resetBtn = document.getElementById('weight-reset-btn');
  if (resetBtn) {
    resetBtn.classList.toggle('has-custom-weights', isCustom);
  }

  const lineEl = document.getElementById('eq-curve-line');
  if (lineEl) {
    const { linePath } = getEqCurveGeometry();
    lineEl.setAttribute('d', linePath);
  }

  const shares = getNormalizedPillarShares();
  const activePresetId = getActiveEqPresetId();
  document.querySelectorAll('.eq-preset-btn[data-eq-preset]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-eq-preset') === activePresetId);
  });

  getActivePillars().forEach((p) => {
    const row = document.querySelector(`.eq-row[data-pillar-id="${p.id}"]`);
    if (!row) return;
    const level = pillarWeights[p.id] || 3;
    const pct = ((level - 1) / 4) * 100;
    const seg = getEqFillSegment(level);
    const mult = WEIGHT_LEVEL_MULTIPLIERS[level] || 1.0;

    const fill = row.querySelector('.eq-h-fill');
    const dot = row.querySelector('.eq-h-thumb');
    const multEl = row.querySelector('.eq-row-mult');
    const pctEl = row.querySelector('.eq-row-pct');
    const rangeEl = row.querySelector('.eq-h-range');
    if (fill) {
      fill.style.left = `${seg.left}%`;
      fill.style.width = `${seg.width}%`;
    }
    if (dot) dot.style.left = `${pct}%`;
    if (rangeEl) rangeEl.value = String(level);
    if (multEl) multEl.textContent = `${Number(mult.toFixed(2))}×`;
    if (pctEl) pctEl.textContent = `${shares[p.id] ?? 20}%`;
    row.classList.toggle('is-boosted', level > 3);
    row.classList.toggle('is-reduced', level < 3);
  });
}

function renderWeightEqualizer() {
  const board = document.getElementById('weight-eq-board');
  if (!board) return;
  if (board.dataset.lang === currentLang && board.dataset.mode === currentMode && board.querySelector('.eq-rows-wrap')) {
    updateWeightEqualizerVisuals();
    return;
  }
  board.dataset.lang = currentLang;
  board.dataset.mode = currentMode;
  const ui = t();
  const { linePath } = getEqCurveGeometry();
  const shares = getNormalizedPillarShares();
  const activePresetId = getActiveEqPresetId();

  const presetsHtml = !isEnthusiastMode()
    ? `<div class="eq-presets-bar">${WEIGHT_EQ_PRESETS.map((pr) => `<button type="button" class="eq-preset-btn ${pr.id === activePresetId ? 'active' : ''}" data-eq-preset="${pr.id}">${ui[pr.key] || pr.id}</button>`).join('')}</div>`
    : '';

  const rowsHtml = getActivePillars().map((p) => {
    const level = pillarWeights[p.id] || 3;
    const pct = ((level - 1) / 4) * 100;
    const seg = getEqFillSegment(level);
    const mult = WEIGHT_LEVEL_MULTIPLIERS[level] || 1.0;
    const multText = `${Number(mult.toFixed(2))}×`;
    const shareText = `${shares[p.id] ?? 20}%`;
    const stateCls = level > 3 ? 'is-boosted' : level < 3 ? 'is-reduced' : '';
    const shortName = p.label[currentLang] || p.label.en;
    const iconSvg = PILLAR_ICONS[p.id] || '';

    return `
      <div class="eq-row ${stateCls}" data-pillar-id="${p.id}">
        <div class="eq-row-label" title="${shortName}">
          <span class="eq-col-icon">${iconSvg}</span>
          <span class="eq-col-name">${shortName}</span>
        </div>
        <div class="eq-h-track-wrap">
          <div class="eq-h-ticks" aria-hidden="true">
            <span class="eq-snap-tick"></span>
            <span class="eq-snap-tick"></span>
            <span class="eq-snap-tick is-mid"></span>
            <span class="eq-snap-tick"></span>
            <span class="eq-snap-tick"></span>
          </div>
          <div class="eq-h-rail" aria-hidden="true">
            <div class="eq-h-fill" style="left: ${seg.left}%; width: ${seg.width}%;"></div>
          </div>
          <div class="eq-h-thumb" style="left: ${pct}%;" aria-hidden="true"></div>
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value="${level}"
            class="eq-h-range"
            data-pillar-id="${p.id}"
            aria-label="${shortName}"
          />
        </div>
        <div class="eq-row-readout">
          <span class="eq-row-mult">${multText}</span>
          <span class="eq-row-pct">${shareText}</span>
        </div>
      </div>
    `;
  }).join('');

  board.innerHTML = `
    ${presetsHtml}
    <div class="eq-scale-header">
      <span></span>
      <div class="eq-scale-ticks" aria-hidden="true">
        <span></span>
        <span class="eq-axis-mid">${ui.weightDefaultLabel}</span>
        <span></span>
      </div>
      <span></span>
    </div>
    <div class="eq-rows-wrap">
      <svg class="eq-vcurve-svg" viewBox="0 0 200 192" preserveAspectRatio="none" aria-hidden="true">
        <path id="eq-curve-line" class="eq-curve-line" d="${linePath}"></path>
      </svg>
      ${rowsHtml}
    </div>
    <div class="eq-hint-bar">${ui.weightHint}</div>
  `;

  board.querySelectorAll('.eq-preset-btn[data-eq-preset]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const preset = WEIGHT_EQ_PRESETS.find((pr) => pr.id === btn.getAttribute('data-eq-preset'));
      if (!preset) return;
      pillarWeights = { ...preset.weights };
      savePillarWeights();
      updateWeightEqualizerVisuals();
      updateArena();
    });
  });

  board.querySelectorAll('.eq-h-track-wrap').forEach((trackWrap) => {
    const row = trackWrap.closest('.eq-row');
    const pid = row ? row.getAttribute('data-pillar-id') : null;
    if (!pid) return;

    const applyClientX = (clientX) => {
      const rect = trackWrap.getBoundingClientRect();
      if (!rect.width) return;
      const norm = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const val = Math.round(norm * 4) + 1;
      if (pillarWeights[pid] !== val) {
        pillarWeights[pid] = val;
        savePillarWeights();
        updateWeightEqualizerVisuals();
        updateArena();
      }
    };

    trackWrap.addEventListener('dragstart', (e) => e.preventDefault());

    trackWrap.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      applyClientX(e.clientX);

      const onMouseMove = (moveEvt) => {
        moveEvt.preventDefault();
        applyClientX(moveEvt.clientX);
      };

      const onMouseUp = () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('blur', onMouseUp);
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('blur', onMouseUp);
    });

    trackWrap.addEventListener('touchstart', (e) => {
      if (!e.touches || !e.touches.length) return;
      e.preventDefault();
      e.stopPropagation();
      applyClientX(e.touches[0].clientX);

      const onTouchMove = (moveEvt) => {
        if (!moveEvt.touches || !moveEvt.touches.length) return;
        moveEvt.preventDefault();
        applyClientX(moveEvt.touches[0].clientX);
      };

      const onTouchEnd = () => {
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('touchend', onTouchEnd);
        window.removeEventListener('touchcancel', onTouchEnd);
      };

      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onTouchEnd);
      window.addEventListener('touchcancel', onTouchEnd);
    }, { passive: false });
  });

  board.querySelectorAll('.eq-h-range').forEach((input) => {
    input.addEventListener('input', (e) => {
      const pid = e.target.getAttribute('data-pillar-id');
      const val = Number(e.target.value);
      if (pid && [1, 2, 3, 4, 5].includes(val) && pillarWeights[pid] !== val) {
        pillarWeights[pid] = val;
        savePillarWeights();
        updateWeightEqualizerVisuals();
        updateArena();
      }
    });
  });

  updateWeightEqualizerVisuals();
}

function initWeightEqualizerMenu() {
  const toggleBtn = document.getElementById('weight-menu-toggle-btn');
  const popover = document.getElementById('weight-menu-popover');
  const closeBtn = document.getElementById('weight-popover-close');
  const resetBtn = document.getElementById('weight-reset-btn');
  const wrapper = document.getElementById('weight-menu-wrapper');
  if (!toggleBtn || !popover || !wrapper) return;

  renderWeightEqualizer();

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isCurrentlyOpen = popover.classList.contains('open');
    if (!isCurrentlyOpen) {
      setPopupOpen(
        document.getElementById('class-menu-toggle-btn'),
        document.getElementById('class-menu-popover'),
        false
      );
    }
    setPopupOpen(toggleBtn, popover, !isCurrentlyOpen);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPopupOpen(toggleBtn, popover, false);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      pillarWeights = { ...getActiveDefaultWeights() };
      savePillarWeights();
      renderWeightEqualizer();
      updateArena();
    });
  }

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target) && !e.target.closest('[data-open-weights-cta]')) {
      setPopupOpen(toggleBtn, popover, false);
    }
  });
}

function closeAllMenusAndModals(skipHistory = false) {
  closeCarLightbox(skipHistory);
  closeStatDossier(skipHistory);
  closeEnginePickerModal(skipHistory);
  closeCarRequestModal(skipHistory);
  closeSearchHelpPopover();
  hideCompareHint();
  document.querySelectorAll('.price-info-anchor.is-open').forEach((el) => el.classList.remove('is-open'));
  const brandWrap = document.getElementById('catalog-brand-dropdown');
  const brandTrig = document.getElementById('catalog-brand-trigger');
  if (brandWrap) brandWrap.classList.remove('open');
  if (brandTrig) brandTrig.setAttribute('aria-expanded', 'false');
  const sortWrap = document.getElementById('catalog-sort-dropdown');
  const sortTrig = document.getElementById('catalog-sort-trigger');
  if (sortWrap) sortWrap.classList.remove('open');
  if (sortTrig) sortTrig.setAttribute('aria-expanded', 'false');
  const vJumpWrap = document.getElementById('vehicle-car-jump-wrap');
  const vJumpTrig = document.getElementById('vehicle-car-jump-trigger');
  if (vJumpWrap) vJumpWrap.classList.remove('open');
  if (vJumpTrig) vJumpTrig.setAttribute('aria-expanded', 'false');
  const vEngWrap = document.getElementById('vehicle-engine-dropdown');
  const vEngTrig = document.getElementById('vehicle-engine-trigger');
  if (vEngWrap) vEngWrap.classList.remove('open');
  if (vEngTrig) vEngTrig.setAttribute('aria-expanded', 'false');
  const vGbWrap = document.getElementById('vehicle-gearbox-dropdown');
  const vGbTrig = document.getElementById('vehicle-gearbox-trigger');
  if (vGbWrap) vGbWrap.classList.remove('open');
  if (vGbTrig) vGbTrig.setAttribute('aria-expanded', 'false');
  [
    ['engine-btn-left', 'engine-dropdown-left'],
    ['engine-btn-right', 'engine-dropdown-right'],
    ['gearbox-btn-left', 'gearbox-dropdown-left'],
    ['gearbox-btn-right', 'gearbox-dropdown-right'],
    ['class-menu-toggle-btn', 'class-menu-popover'],
    ['weight-menu-toggle-btn', 'weight-menu-popover']
  ].forEach(([btnId, menuId]) => {
    const btn = document.getElementById(btnId);
    const menu = document.getElementById(menuId);
    if (btn && menu) setPopupOpen(btn, menu, false);
  });
}

function initGarageDoorIntro() {
  const door = document.getElementById('garage-door-intro');
  if (!door) return;

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    door.classList.add('is-complete');
    return;
  }

  let finished = false;
  const finishDoor = () => {
    if (finished) return;
    finished = true;
    door.classList.add('is-complete');
  };

  requestAnimationFrame(() => {
    door.classList.add('is-charging');
    setTimeout(() => {
      door.classList.add('is-opening');
    }, 680);
  });

  const leftPanel = door.querySelector('.door-panel-left');
  if (leftPanel) {
    leftPanel.addEventListener('transitionend', (e) => {
      if (e.propertyName === 'transform') finishDoor();
    });
  }
  setTimeout(finishDoor, 2900);
}

// Initialize Event Listeners
function initAutoDuel() {
  initGarageDoorIntro();
  initTopNav();
  initCatalogControls();
  initHudUtilityMenus();
  initEngineSelectorMenus();
  initClassIndexMenu();
  initWeightEqualizerMenu();

  // Homepage CTA button -> Choose Your Contenders picker
  const homeStartBtn = document.getElementById('home-start-btn');
  if (homeStartBtn) {
    homeStartBtn.addEventListener('click', () => {
      isHomeView = false;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = false;
      updateArena();
    });
  }

  const tourHelpBtn = document.getElementById('tour-help-btn');
  if (tourHelpBtn) {
    tourHelpBtn.addEventListener('click', () => {
      if (tourHelpBtn.disabled) return;
      if (typeof openPageTour === 'function' && typeof getActiveTourPage === 'function') {
        openPageTour(getActiveTourPage(), true);
      } else if (typeof openShowroomTour === 'function') {
        openShowroomTour(true);
      }
    });
  }

  const homeOpenRankingBtn = document.getElementById('home-open-ranking-btn');
  if (homeOpenRankingBtn) {
    homeOpenRankingBtn.addEventListener('click', () => {
      openRankingView();
    });
  }

  const homeOpenEnthusiastBtn = document.getElementById('home-open-enthusiast-btn');
  if (homeOpenEnthusiastBtn && homeOpenEnthusiastBtn.getAttribute('aria-disabled') !== 'true') {
    homeOpenEnthusiastBtn.addEventListener('click', () => {
      switchAppMode('enthusiast', { enterShowroom: true });
    });
  }

  document.querySelectorAll('.mode-switch-btn[data-mode-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
      const choice = btn.getAttribute('data-mode-choice') || 'everyday';
      switchAppMode(choice);
    });
  });

  // Center AUTO DUEL brand logo -> Return to Homepage (and reset contender selection)
  const brandHomeBtn = document.getElementById('hud-brand-home-btn');
  if (brandHomeBtn) {
    const goHome = () => {
      if (isHomeView) return;
      cancelDuelTransition();
      isHomeView = true;
      isRankingView = false;
      isVehicleView = false;
      selectedLeftId = null;
      selectedRightId = null;
      selectedLeftEngineId = null;
      selectedRightEngineId = null;
      selectedLeftGearboxId = null;
      selectedRightGearboxId = null;
      smashPickerForceOpen = false;
      activeRosterTarget = 'p1';
      const smashStage = document.getElementById('smash-picker-stage');
      if (smashStage) smashStage.scrollTop = 0;
      closeAllMenusAndModals(true);
      updateArena();
    };
    brandHomeBtn.addEventListener('click', goHome);
    brandHomeBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goHome();
      }
    });
  }

  // Close open market price popovers and Vehicle dropdowns on outside click
  document.addEventListener('click', (e) => {
    const weightsCta = e.target.closest('[data-open-weights-cta]');
    if (weightsCta) {
      e.stopPropagation();
      const wBtn = document.getElementById('weight-menu-toggle-btn');
      if (wBtn) wBtn.click();
      return;
    }
    if (!e.target.closest('.price-info-anchor')) {
      document.querySelectorAll('.price-info-anchor.is-open').forEach((el) => el.classList.remove('is-open'));
    }
    const vJumpWrap = document.getElementById('vehicle-car-jump-wrap');
    const vJumpTrig = document.getElementById('vehicle-car-jump-trigger');
    if (vJumpWrap && !vJumpWrap.contains(e.target)) {
      vJumpWrap.classList.remove('open');
      if (vJumpTrig) vJumpTrig.setAttribute('aria-expanded', 'false');
    }
    const vEngWrap = document.getElementById('vehicle-engine-dropdown');
    const vEngTrig = document.getElementById('vehicle-engine-trigger');
    if (vEngWrap && !vEngWrap.contains(e.target)) {
      vEngWrap.classList.remove('open');
      if (vEngTrig) vEngTrig.setAttribute('aria-expanded', 'false');
    }
    const vGbWrap = document.getElementById('vehicle-gearbox-dropdown');
    const vGbTrig = document.getElementById('vehicle-gearbox-trigger');
    if (vGbWrap && !vGbWrap.contains(e.target)) {
      vGbWrap.classList.remove('open');
      if (vGbTrig) vGbTrig.setAttribute('aria-expanded', 'false');
    }
  });

  // Expand full car picture buttons & image wrappers
  document.querySelectorAll('.car-image-wrapper').forEach((wrapper) => {
    wrapper.addEventListener('click', (e) => {
      if (e.target.closest('.duel-indepth-pill')) return;
      const side = wrapper.getAttribute('data-side');
      openCarLightbox(side);
    });
  });

  // Compare-tab left/right In-Depth pills -> open active contender + engine in Vehicle Stage
  document.querySelectorAll('[data-indepth-side]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const side = btn.getAttribute('data-indepth-side');
      if (side === 'left' && selectedLeftId) {
        openVehicleView(selectedLeftId, selectedLeftEngineId, selectedLeftGearboxId);
      } else if (side === 'right' && selectedRightId) {
        openVehicleView(selectedRightId, selectedRightEngineId, selectedRightGearboxId);
      }
    });
  });

  document.getElementById('lightbox-close-btn').addEventListener('click', () => closeCarLightbox());
  document.getElementById('lightbox-backdrop').addEventListener('click', () => closeCarLightbox());
  document.getElementById('lightbox-prev-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    stepLightbox(-1);
  });
  document.getElementById('lightbox-next-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    stepLightbox(1);
  });

  // Engineering Stat Dossier Modal Close Handlers (Option 1)
  const dossierCloseBtn = document.getElementById('dossier-close-btn');
  const dossierBackdrop = document.getElementById('stat-dossier-backdrop');
  if (dossierCloseBtn) dossierCloseBtn.addEventListener('click', () => closeStatDossier());
  if (dossierBackdrop) dossierBackdrop.addEventListener('click', () => closeStatDossier());

  const engPickerCloseBtn = document.getElementById('engine-picker-close-btn');
  const engPickerBackdrop = document.getElementById('engine-picker-backdrop');
  if (engPickerCloseBtn) engPickerCloseBtn.addEventListener('click', () => closeEnginePickerModal());
  if (engPickerBackdrop) engPickerBackdrop.addEventListener('click', () => closeEnginePickerModal());

  const dossierPrevBtn = document.getElementById('dossier-nav-prev');
  const dossierNextBtn = document.getElementById('dossier-nav-next');
  if (dossierPrevBtn) {
    dossierPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stepStatDossier(-1);
    });
  }
  if (dossierNextBtn) {
    dossierNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stepStatDossier(1);
    });
  }

  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('car-lightbox');
    if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
        return;
      }
    }
    const dossierModal = document.getElementById('stat-dossier-modal');
    if (dossierModal && dossierModal.classList.contains('open') && !dossierModal.classList.contains('buyer-fit-mode')) {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        stepStatDossier(-1);
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        stepStatDossier(1);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (activeDossierSide !== 'vehicle' && activeDossierStatKey && activeDossierSide !== 'left') {
          openStatDossier(activeDossierStatKey, 'left');
        }
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (activeDossierSide !== 'vehicle' && activeDossierStatKey && activeDossierSide !== 'right') {
          openStatDossier(activeDossierStatKey, 'right');
        }
        return;
      }
    }
    const engPickerModal = document.getElementById('engine-picker-modal');
    const carReqModal = document.getElementById('car-request-modal');
    const isInput = e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName);
    if (
      isVehicleView &&
      !isInput &&
      (!dossierModal || !dossierModal.classList.contains('open')) &&
      (!engPickerModal || !engPickerModal.classList.contains('open')) &&
      (!carReqModal || !carReqModal.classList.contains('open'))
    ) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepVehicleAngle(-1);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepVehicleAngle(1);
        return;
      }
    }
    if (e.key === 'Escape') {
      closeAllMenusAndModals();
    }
  });

  window.addEventListener('resize', syncCarViewportAlignment);
  window.addEventListener('popstate', restoreHistoryState);

  initSpecHoverTooltip();
  initHomeDevBanner();
  initCarRequestModal();
  try {
    const modeParam = new URLSearchParams(window.location.search).get('mode');
    if (modeParam === 'enthusiast') {
      currentMode = 'enthusiast';
      restoreModeSnapshot('enthusiast');
      applyModeBodyClass();
      isHomeView = false;
      smashPickerForceOpen = true;
    }
  } catch {}
  updateArena();
}

// ============================================================================
// CAR REQUEST MODAL (DSGVO-Clean, Rate-Limited -> Cloudflare Worker)
// ============================================================================
// Paste your deployed Cloudflare Worker URL here after following worker/README.md:
const CAR_REQUEST_ENDPOINT = 'https://autoduel-car-request.dev-danieldinges.workers.dev/';
const CAR_REQUEST_RATE_KEY = 'autoduel_car_request_timestamps';
const CAR_REQUEST_MAX_PER_HOUR = 3;
const CAR_REQUEST_MIN_FILL_MS = 2500;
const CAR_REQUEST_MAX_VEHICLES = 3;

let carRequestOpenedAt = 0;

function syncCarRequestExtraUI() {
  const scrollWrap = document.getElementById('car-req-vehicles-scroll');
  const list = document.getElementById('car-req-extra-list');
  const addBtn = document.getElementById('car-req-add-btn');
  const countEl = document.getElementById('car-req-add-count');
  const v1Title = document.getElementById('car-req-vehicle1-title');
  const ui = t();
  if (v1Title) {
    v1Title.textContent = `${ui.carRequestVehicleLabel || 'VEHICLE'} #1`;
  }
  const cards = list ? Array.from(list.querySelectorAll('.car-request-extra-card')) : [];
  cards.forEach((card, idx) => {
    const slot = idx + 2;
    card.dataset.vehicleSlot = String(slot);
    const titleEl = card.querySelector('.car-request-extra-title');
    if (titleEl) {
      titleEl.textContent = `${ui.carRequestVehicleLabel || 'VEHICLE'} #${slot}`;
    }
  });
  if (scrollWrap) {
    scrollWrap.classList.toggle('has-extra', cards.length > 0);
  }
  const total = 1 + cards.length;
  if (countEl) countEl.textContent = `${total} / ${CAR_REQUEST_MAX_VEHICLES}`;
  if (addBtn) {
    const atMax = total >= CAR_REQUEST_MAX_VEHICLES;
    addBtn.hidden = atMax;
    addBtn.disabled = atMax;
  }
}

function createCarRequestExtraCard(ui) {
  const card = document.createElement('div');
  card.className = 'car-request-extra-card';
  card.innerHTML = `
    <div class="car-request-extra-header">
      <span class="car-request-extra-title"></span>
      <button type="button" class="car-request-remove-btn" data-req-role="remove"></button>
    </div>
    <div class="car-request-required-box">
      <span class="car-request-group-kicker" data-req-role="requiredKicker"></span>
      <div class="car-request-grid car-request-grid-3">
        <label class="car-request-field">
          <span class="car-request-label"><span data-req-role="labelBrand"></span> <em class="car-req-star" aria-hidden="true">*</em></span>
          <input type="text" data-req-field="brand" maxlength="60" required autocomplete="off" />
        </label>
        <label class="car-request-field">
          <span class="car-request-label"><span data-req-role="labelModel"></span> <em class="car-req-star" aria-hidden="true">*</em></span>
          <input type="text" data-req-field="model" maxlength="80" required autocomplete="off" />
        </label>
        <label class="car-request-field">
          <span class="car-request-label"><span data-req-role="labelYear"></span> <em class="car-req-star" aria-hidden="true">*</em></span>
          <input type="text" data-req-field="year" maxlength="30" required autocomplete="off" />
        </label>
      </div>
    </div>
    <div class="car-request-grid">
      <label class="car-request-field">
        <span class="car-request-label"><span data-req-role="labelCode"></span> <span class="car-req-opt" data-req-role="optCode"></span></span>
        <input type="text" data-req-field="code" maxlength="40" autocomplete="off" />
      </label>
      <label class="car-request-field">
        <span class="car-request-label"><span data-req-role="labelColor"></span> <span class="car-req-opt" data-req-role="optColor"></span></span>
        <input type="text" data-req-field="oemColor" maxlength="60" autocomplete="off" />
      </label>
    </div>
  `;
  applyCarRequestExtraCardTranslations(card, ui);
  const removeBtn = card.querySelector('[data-req-role="remove"]');
  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      card.remove();
      syncCarRequestExtraUI();
    });
  }
  return card;
}

function applyCarRequestColorLabel(el, ui) {
  if (!el) return;
  const label = ui.carRequestColor || 'Favourite OEM Color';
  const tip = ui.carRequestOemTip || '';
  if (!tip) {
    el.textContent = label;
    return;
  }
  const escapedTip = tip
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
  const match = label.match(/(OEM|заводской)/i);
  if (!match) {
    el.textContent = label;
    return;
  }
  const idx = match.index;
  const token = match[0];
  const before = label.slice(0, idx).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const after = label.slice(idx + token.length).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  el.innerHTML = `${before}<span class="car-req-oem-hint" tabindex="0" data-tip="${escapedTip}" aria-label="${escapedTip}">${token}</span>${after}`;
}

function applyCarRequestExtraCardTranslations(card, ui) {
  const setRoleText = (role, val) => {
    const el = card.querySelector(`[data-req-role="${role}"]`);
    if (el && val != null) el.textContent = val;
  };
  const setFieldPh = (field, val) => {
    const el = card.querySelector(`[data-req-field="${field}"]`);
    if (el && val != null) el.placeholder = val;
  };
  setRoleText('remove', ui.carRequestRemoveCar || 'Remove');
  setRoleText('requiredKicker', ui.carRequestRequiredGroup);
  setRoleText('labelBrand', ui.carRequestBrand);
  setRoleText('labelModel', ui.carRequestModel);
  setRoleText('labelYear', ui.carRequestYear);
  setRoleText('labelCode', ui.carRequestCode);
  applyCarRequestColorLabel(card.querySelector('[data-req-role="labelColor"]'), ui);
  setRoleText('optCode', ui.carRequestOptional);
  setRoleText('optColor', ui.carRequestOptional);
  setFieldPh('brand', ui.carRequestBrandPh);
  setFieldPh('model', ui.carRequestModelPh);
  setFieldPh('year', ui.carRequestYearPh);
  setFieldPh('code', ui.carRequestCodePh);
  setFieldPh('oemColor', ui.carRequestColorPh);
}

function applyCarRequestTranslations(ui) {
  const btn = document.getElementById('car-request-open-btn');
  const btnLbl = document.getElementById('car-request-btn-label');
  if (btn) btn.title = ui.carRequestBtnTitle;
  if (btnLbl) btnLbl.textContent = ui.carRequestBtn;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val != null) el.textContent = val;
  };
  const setPh = (id, val) => {
    const el = document.getElementById(id);
    if (el && val != null) el.placeholder = val;
  };

  setText('car-request-kicker', ui.carRequestKicker);
  setText('car-request-title', ui.carRequestTitle);
  setText('car-req-required-kicker', ui.carRequestRequiredGroup);
  setText('car-req-label-brand', ui.carRequestBrand);
  setText('car-req-label-model', ui.carRequestModel);
  setText('car-req-label-year', ui.carRequestYear);
  setText('car-req-label-code', ui.carRequestCode);
  applyCarRequestColorLabel(document.getElementById('car-req-label-color'), ui);
  setText('car-req-label-message', ui.carRequestMessage);
  setText('car-req-opt-code', ui.carRequestOptional);
  setText('car-req-opt-color', ui.carRequestOptional);
  setText('car-req-opt-message', ui.carRequestOptional);
  setText('car-req-privacy-text', ui.carRequestPrivacyText);
  setText('car-req-privacy-link', ui.carRequestPrivacyLink);
  setText('car-req-cancel-btn', ui.carRequestCancel);

  const submitBtn = document.getElementById('car-req-submit-btn');
  if (submitBtn && !submitBtn.disabled) {
    submitBtn.textContent = ui.carRequestSubmit;
  }

  setPh('car-req-brand', ui.carRequestBrandPh);
  setPh('car-req-model', ui.carRequestModelPh);
  setPh('car-req-year', ui.carRequestYearPh);
  setPh('car-req-code', ui.carRequestCodePh);
  setPh('car-req-color', ui.carRequestColorPh);
  setPh('car-req-message', ui.carRequestMessagePh);
  setText('car-req-add-btn', ui.carRequestAddCar || '+ Add Another Car');

  const extraList = document.getElementById('car-req-extra-list');
  if (extraList) {
    extraList.querySelectorAll('.car-request-extra-card').forEach((card) => {
      applyCarRequestExtraCardTranslations(card, ui);
    });
  }
  syncCarRequestExtraUI();
}

function getRecentCarRequestTimestamps() {
  const cutoff = Date.now() - 3600 * 1000;
  try {
    const raw = localStorage.getItem(CAR_REQUEST_RATE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((ts) => typeof ts === 'number' && ts > cutoff) : [];
  } catch {
    return [];
  }
}

function recordCarRequestTimestamp() {
  const recent = getRecentCarRequestTimestamps();
  recent.push(Date.now());
  try {
    localStorage.setItem(CAR_REQUEST_RATE_KEY, JSON.stringify(recent));
  } catch {}
}

function setCarRequestStatus(type, msg) {
  const box = document.getElementById('car-req-status');
  if (!box) return;
  if (!msg) {
    box.hidden = true;
    box.textContent = '';
    box.className = 'car-request-status';
    return;
  }
  box.hidden = false;
  box.textContent = msg;
  box.className = `car-request-status ${type === 'success' ? 'is-success' : 'is-error'}`;
}

function openCarRequestModal() {
  closeAllMenusAndModals(true);
  const modal = document.getElementById('car-request-modal');
  if (!modal) return;
  carRequestOpenedAt = Date.now();
  setCarRequestStatus(null, '');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  pushModalHistory('car-request');
  const brandInput = document.getElementById('car-req-brand');
  if (brandInput) setTimeout(() => brandInput.focus(), 40);
}

function closeCarRequestModal(skipHistory = false) {
  const modal = document.getElementById('car-request-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  popModalHistory('car-request', skipHistory);
}

function initCarRequestModal() {
  const openBtn = document.getElementById('car-request-open-btn');
  const closeBtn = document.getElementById('car-request-close-btn');
  const backdrop = document.getElementById('car-request-backdrop');
  const cancelBtn = document.getElementById('car-req-cancel-btn');
  const form = document.getElementById('car-request-form');
  const msgInput = document.getElementById('car-req-message');
  const counterEl = document.getElementById('car-req-counter');
  const addBtn = document.getElementById('car-req-add-btn');
  const extraList = document.getElementById('car-req-extra-list');

  if (openBtn) openBtn.addEventListener('click', () => openCarRequestModal());
  if (closeBtn) closeBtn.addEventListener('click', () => closeCarRequestModal());
  if (backdrop) backdrop.addEventListener('click', () => closeCarRequestModal());
  if (cancelBtn) cancelBtn.addEventListener('click', () => closeCarRequestModal());

  if (addBtn && extraList) {
    addBtn.addEventListener('click', () => {
      const currentCount = 1 + extraList.querySelectorAll('.car-request-extra-card').length;
      if (currentCount >= CAR_REQUEST_MAX_VEHICLES) return;
      const card = createCarRequestExtraCard(t());
      extraList.appendChild(card);
      syncCarRequestExtraUI();
      const scrollWrap = document.getElementById('car-req-vehicles-scroll');
      if (scrollWrap) {
        scrollWrap.scrollTo({ top: scrollWrap.scrollHeight, behavior: 'smooth' });
      }
      const brandInput = card.querySelector('[data-req-field="brand"]');
      if (brandInput) brandInput.focus();
    });
  }
  syncCarRequestExtraUI();

  if (msgInput && counterEl) {
    const syncCounter = () => {
      counterEl.textContent = `${msgInput.value.length} / 500`;
    };
    msgInput.addEventListener('input', syncCounter);
    syncCounter();
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ui = t();
      setCarRequestStatus(null, '');

      const brand = (document.getElementById('car-req-brand')?.value || '').trim();
      const model = (document.getElementById('car-req-model')?.value || '').trim();
      const year = (document.getElementById('car-req-year')?.value || '').trim();
      const code = (document.getElementById('car-req-code')?.value || '').trim();
      const oemColor = (document.getElementById('car-req-color')?.value || '').trim();
      const message = (document.getElementById('car-req-message')?.value || '').trim();
      const website = (document.getElementById('car-req-website')?.value || '').trim();

      const extraVehicles = extraList
        ? Array.from(extraList.querySelectorAll('.car-request-extra-card')).map((card) => ({
            brand: (card.querySelector('[data-req-field="brand"]')?.value || '').trim(),
            model: (card.querySelector('[data-req-field="model"]')?.value || '').trim(),
            year: (card.querySelector('[data-req-field="year"]')?.value || '').trim(),
            code: (card.querySelector('[data-req-field="code"]')?.value || '').trim(),
            oemColor: (card.querySelector('[data-req-field="oemColor"]')?.value || '').trim()
          }))
        : [];

      if (website) {
        form.reset();
        if (extraList) extraList.innerHTML = '';
        syncCarRequestExtraUI();
        if (counterEl) counterEl.textContent = '0 / 500';
        setCarRequestStatus('success', ui.carRequestSuccess);
        return;
      }

      if (!brand || !model || !year) {
        setCarRequestStatus('error', ui.carRequestErrRequired);
        return;
      }

      if (extraVehicles.some((v) => !v.brand || !v.model || !v.year)) {
        setCarRequestStatus('error', ui.carRequestErrExtraRequired || ui.carRequestErrRequired);
        return;
      }

      const packedMessage = extraVehicles.length
        ? (
            extraVehicles
              .map((v, idx) => {
                let line = `[+Car ${idx + 2}] ${v.brand} ${v.model} (${v.year})`;
                if (v.code) line += ` | Code: ${v.code}`;
                if (v.oemColor) line += ` | Color: ${v.oemColor}`;
                return line;
              })
              .join('\n') + (message ? `\n\n${message}` : '')
          ).slice(0, 500)
        : message;

      const elapsedMs = Date.now() - carRequestOpenedAt;
      if (elapsedMs < CAR_REQUEST_MIN_FILL_MS) {
        setCarRequestStatus('error', ui.carRequestErrTooFast);
        return;
      }

      if (getRecentCarRequestTimestamps().length >= CAR_REQUEST_MAX_PER_HOUR) {
        setCarRequestStatus('error', ui.carRequestErrRateLimit);
        return;
      }

      if (!CAR_REQUEST_ENDPOINT) {
        setCarRequestStatus('error', ui.carRequestErrNotConfigured);
        return;
      }

      const submitBtn = document.getElementById('car-req-submit-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = ui.carRequestSending;
      }

      try {
        const res = await fetch(CAR_REQUEST_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            brand,
            model,
            year,
            code,
            oemColor,
            message: packedMessage,
            website,
            lang: currentLang,
            elapsedMs
          })
        });

        if (res.status === 429) {
          setCarRequestStatus('error', ui.carRequestErrRateLimit);
          return;
        }
        if (!res.ok) {
          setCarRequestStatus('error', ui.carRequestErrNetwork);
          return;
        }

        recordCarRequestTimestamp();
        form.reset();
        if (extraList) extraList.innerHTML = '';
        syncCarRequestExtraUI();
        if (counterEl) counterEl.textContent = '0 / 500';
        setCarRequestStatus('success', ui.carRequestSuccess);
      } catch {
        setCarRequestStatus('error', ui.carRequestErrNetwork);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t().carRequestSubmit;
        }
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', initAutoDuel);
