// ============================================================================
// AUTO DUEL — Homepage Landing Stage & Smash Contender Catalog
// ============================================================================

const GITHUB_COMMIT_API_URL = 'https://api.github.com/repos/DevDinges/AutoDuel/commits/main';
const GITHUB_COMMITS_WEB_URL = 'https://github.com/DevDinges/AutoDuel/commits/main/';
const HOME_DEV_COMMIT_CACHE_KEY = 'autoduel_latest_commit_v2';
const HOME_DEV_COMMIT_CACHE_TTL_MS = 15 * 60 * 1000;
const HOME_DEV_DISMISSED_KEY = 'autoduel_home_dev_banner_dismissed';
const HOME_DEV_FALLBACK_DATE_ISO = '2026-11-26T12:00:00Z';

let latestRepoCommit = null;

function formatHomeDevCommitDate(dateIso) {
  if (!dateIso) return '';
  const dt = new Date(dateIso);
  if (Number.isNaN(dt.getTime())) return '';
  const locale = currentLang === 'de' ? 'de-DE' : currentLang === 'ru' ? 'ru-RU' : 'en-US';
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(dt);
  } catch {
    return dt.toISOString().slice(0, 10);
  }
}

function renderHomeDevBanner() {
  const ui = t();
  const tooltipEl = document.getElementById('home-version-tooltip');
  if (!tooltipEl) return;

  if (latestRepoCommit && latestRepoCommit.title) {
    const formattedDate = formatHomeDevCommitDate(latestRepoCommit.dateIso || HOME_DEV_FALLBACK_DATE_ISO);
    const metaLabel = formattedDate
      ? `${ui.homeDevLatestLabel} (${formattedDate}):`
      : `${ui.homeDevLatestLabel}:`;
    const safeTitle = escapeHtmlAttr(latestRepoCommit.title);
    tooltipEl.innerHTML = `
      <span class="home-dev-commit-meta">${escapeHtmlAttr(metaLabel)}</span>
      <span class="home-dev-commit-title">&ldquo;${safeTitle}&rdquo;</span>
    `;
  } else {
    const fallbackDate = formatHomeDevCommitDate(HOME_DEV_FALLBACK_DATE_ISO);
    const fallbackMeta = fallbackDate
      ? `${ui.homeDevLatestLabel} (${fallbackDate}):`
      : `${ui.homeDevLatestLabel}:`;
    tooltipEl.innerHTML = `
      <span class="home-dev-commit-meta">${escapeHtmlAttr(fallbackMeta)}</span>
      <span class="home-dev-commit-title">${escapeHtmlAttr(ui.homeDevChangelog)}</span>
    `;
  }
}

async function initHomeDevBanner() {
  const tooltipEl = document.getElementById('home-version-tooltip');
  if (!tooltipEl) return;

  let cacheFresh = false;
  try {
    const rawCache = localStorage.getItem(HOME_DEV_COMMIT_CACHE_KEY);
    if (rawCache) {
      const parsed = JSON.parse(rawCache);
      if (parsed && parsed.title) {
        latestRepoCommit = {
          title: String(parsed.title),
          dateIso: parsed.dateIso ? String(parsed.dateIso) : '',
          commitUrl: parsed.commitUrl ? String(parsed.commitUrl) : ''
        };
        if (typeof parsed.fetchedAt === 'number' && Date.now() - parsed.fetchedAt < HOME_DEV_COMMIT_CACHE_TTL_MS) {
          cacheFresh = true;
        }
      }
    }
  } catch {}

  renderHomeDevBanner();
  if (cacheFresh) return;

  try {
    const res = await fetch(GITHUB_COMMIT_API_URL, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return;
    const data = await res.json();
    const rawMsg = data && data.commit && data.commit.message ? String(data.commit.message) : '';
    const title = rawMsg.split(/\r?\n/)[0].trim();
    const dateIso =
      (data && data.commit && data.commit.committer && data.commit.committer.date) ||
      (data && data.commit && data.commit.author && data.commit.author.date) ||
      '';
    const commitUrl = data && data.html_url ? String(data.html_url) : GITHUB_COMMITS_WEB_URL;
    if (!title) return;

    latestRepoCommit = { title, dateIso, commitUrl };
    try {
      localStorage.setItem(
        HOME_DEV_COMMIT_CACHE_KEY,
        JSON.stringify({ title, dateIso, commitUrl, fetchedAt: Date.now() })
      );
    } catch {}
    renderHomeDevBanner();
  } catch {}
}

// Render Homepage Hero Content & Marquee Wings
function renderHomeLanding() {
  const ui = t();
  renderHomeDevBanner();
  const kickerEl = document.getElementById('home-kicker');
  const introEl = document.getElementById('home-intro');
  const startTextEl = document.getElementById('home-start-btn-text');
  const metaEl = document.getElementById('home-roster-meta');
  const upcomingLabelEl = document.getElementById('home-upcoming-label');
  const upcomingEnthusiastEl = document.getElementById('home-upcoming-enthusiast');
  const upcomingEnthusiastSubEl = document.getElementById('home-upcoming-enthusiast-sub');
  const upcomingRankingEl = document.getElementById('home-upcoming-ranking');
  const upcomingRankingSubEl = document.getElementById('home-upcoming-ranking-sub');
  const upcomingMysteryEl = document.getElementById('home-upcoming-mystery');
  const upcomingMysterySubEl = document.getElementById('home-upcoming-mystery-sub');
  const upcomingSuggestionEl = document.getElementById('home-upcoming-suggestion');
  const upcomingSuggestionSubEl = document.getElementById('home-upcoming-suggestion-sub');
  const pillarsStrip = document.getElementById('home-pillars-strip');
  const brandHomeBtn = document.getElementById('hud-brand-home-btn');

  const carCount = Array.isArray(CAR_ROSTER) ? CAR_ROSTER.length : 0;
  const engineCount = Array.isArray(CAR_ROSTER)
    ? CAR_ROSTER.reduce((sum, c) => sum + (Array.isArray(c.engines) ? c.engines.length : 0), 0)
    : 0;
  const pillarCount = Array.isArray(STAT_PILLARS) ? STAT_PILLARS.length : 0;
  const ratingCount = Array.isArray(STAT_PILLARS)
    ? STAT_PILLARS.reduce((sum, p) => sum + (Array.isArray(p.subRatings) ? p.subRatings.length : 0), 0)
    : 0;

  const formatCounts = (str) =>
    String(str || '')
      .replace(/\{cars\}/g, carCount)
      .replace(/\{engines\}/g, engineCount)
      .replace(/\{pillars\}/g, pillarCount)
      .replace(/\{ratings\}/g, ratingCount);

  if (kickerEl) kickerEl.textContent = formatCounts(ui.homeKicker);
  if (introEl) introEl.textContent = formatCounts(ui.homeIntro);
  if (startTextEl) startTextEl.textContent = ui.homeStartBtn;
  if (metaEl) metaEl.textContent = formatCounts(ui.homeRosterMeta);
  if (upcomingLabelEl) upcomingLabelEl.textContent = ui.homeUpcomingLabel;
  if (upcomingEnthusiastEl) upcomingEnthusiastEl.textContent = ui.homeEnthusiastTitle || ui.homeUpcomingEnthusiast;
  if (upcomingEnthusiastSubEl) {
    upcomingEnthusiastSubEl.textContent = ui.homeEnthusiastSub || ui.homeUpcomingEnthusiastSub;
  }
  if (upcomingRankingEl) upcomingRankingEl.textContent = ui.homeUpcomingRanking;
  if (upcomingRankingSubEl) upcomingRankingSubEl.textContent = ui.homeUpcomingRankingSub;
  if (upcomingMysteryEl) upcomingMysteryEl.textContent = ui.homeUpcomingMystery;
  if (upcomingMysterySubEl) upcomingMysterySubEl.textContent = ui.homeUpcomingMysterySub;
  if (upcomingSuggestionEl) upcomingSuggestionEl.textContent = ui.homeUpcomingSuggestion;
  if (upcomingSuggestionSubEl) upcomingSuggestionSubEl.textContent = ui.homeUpcomingSuggestionSub;
  if (brandHomeBtn) brandHomeBtn.title = ui.homeBrandTooltip;

  if (pillarsStrip) {
    pillarsStrip.innerHTML = STAT_PILLARS.map((p) => {
      const label = p.label[currentLang] || p.label.en;
      const iconSvg = PILLAR_ICONS[p.id] || '';
      return `
        <div class="home-pillar-chip">
          <span class="home-pillar-chip-icon">${iconSvg}</span>
          <span class="home-pillar-chip-label">${p.number}. ${label}</span>
        </div>
      `;
    }).join('');
  }

  const populateMarqueeWing = (marqueeEl, cars, faceLeft) => {
    if (!marqueeEl || marqueeEl.dataset.populated) return;
    const buildMarqueeTile = (baseCar, isPriority = false) => {
      const isLeftAsset = (baseCar.imageFacing || 'right') === 'left';
      const shouldMirror = faceLeft ? !isLeftAsset : isLeftAsset;
      const mirrorClass = shouldMirror ? 'mirrored-car' : '';
      const label = getSmashGridLabel(baseCar);
      const priorityAttr = isPriority ? ' fetchpriority="high"' : '';
      const thumbSrc = getCarThumbSrc(baseCar.image);
      return `
        <div class="home-marquee-tile">
          <div class="home-marquee-thumb-wrap">
            <img class="home-marquee-thumb ${mirrorClass}" src="${thumbSrc}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${baseCar.image}';}" alt="" decoding="async"${priorityAttr} draggable="false" />
          </div>
          <div class="home-marquee-nameplate">
            <span class="home-marquee-name">${label}</span>
          </div>
        </div>
      `;
    };
    const firstSetHtml = cars.map((car, idx) => buildMarqueeTile(car, idx < 5)).join('');
    const repeatSetHtml = cars.map((car) => buildMarqueeTile(car, false)).join('');
    marqueeEl.innerHTML = `
      <div class="home-marquee-track is-loading">
        <div class="home-marquee-set">${firstSetHtml}</div>
        <div class="home-marquee-set">${repeatSetHtml}</div>
      </div>
    `;
    const trackEl = marqueeEl.querySelector('.home-marquee-track');
    if (trackEl) {
      trackEl.style.animationDuration = `${Math.max(22, Math.round(cars.length * 2.6))}s`;
    }
    const imgs = Array.from(marqueeEl.querySelectorAll('.home-marquee-thumb'));
    let settledCount = 0;
    const targetInitial = Math.min(5, cars.length);
    const unlockTrack = () => {
      if (trackEl) trackEl.classList.remove('is-loading');
    };
    const safetyTimer = setTimeout(unlockTrack, 900);

    imgs.forEach((img, idx) => {
      const markLoaded = () => {
        img.classList.add('is-loaded');
        if (idx < targetInitial) {
          settledCount += 1;
          if (settledCount >= targetInitial) {
            clearTimeout(safetyTimer);
            unlockTrack();
          }
        }
      };
      if (img.complete && img.naturalWidth > 0) {
        markLoaded();
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markLoaded, { once: true });
      }
    });
    marqueeEl.dataset.populated = 'true';
  };

  const orderedCars = [...CAR_ROSTER].sort(
    (a, b) => (a.popularity ?? a.gridOrder ?? Number(a.number)) - (b.popularity ?? b.gridOrder ?? Number(b.number))
  );
  const leftCars = orderedCars.filter((_, idx) => idx % 2 === 0);
  const rightCars = orderedCars.filter((_, idx) => idx % 2 === 1);
  populateMarqueeWing(document.getElementById('home-marquee-left'), leftCars, false);
  populateMarqueeWing(document.getElementById('home-marquee-right'), rightCars, true);
}

// Update Static HUD Text for Current Language

function getSmashGridLabel(baseCar) {
  return baseCar.gridLabel || baseCar.shortTitle || baseCar.fullName;
}

function getCarAlphabeticalSortKey(baseCar) {
  const brand = getCarBrand(baseCar);
  const label = getSmashGridLabel(baseCar);
  if (!brand) return label;
  if (label.toLowerCase().startsWith(brand.toLowerCase())) return label;
  const cleaned = label.replace(/^(?:VW|Mercedes)\s+/i, '');
  return `${brand} ${cleaned}`.trim();
}

function getCarThumbSrc(imagePath) {
  return imagePath ? imagePath.replace(/^assets\/([^/]+)\.(png|jpe?g|webp)$/i, 'assets/thumbs/$1.webp') : '';
}

function getCarTypeLabel(typeKey) {
  const ui = t();
  const map = {
    subcompact: ui.carTypeSubcompact,
    hatchback: ui.carTypeHatchback,
    'hot-hatch': ui.carTypeHotHatch,
    sedan: ui.carTypeSedan,
    suv: ui.carTypeSuv,
    roadster: ui.carTypeRoadster || 'Roadster',
    coupe: ui.carTypeCoupe || 'Coupé',
    'sports-sedan': ui.carTypeSportsSedan || 'Sports Sedan'
  };
  return map[typeKey] || typeKey;
}

function formatEngineCount(count) {
  const ui = t();
  if (currentLang === 'ru') {
    const mod100 = count % 100;
    const mod10 = count % 10;
    if (mod10 === 1 && mod100 !== 11) return `${count} ${ui.engineSingular}`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} ${ui.engineFew}`;
    return `${count} ${ui.enginesCount}`;
  }
  return `${count} ${count === 1 ? ui.engineSingular : ui.enginesCount}`;
}

function getCarPowerRange(baseCar) {
  const hps = (baseCar.engines || []).map((e) => getEngineHp(e)).filter((n) => n > 0);
  if (!hps.length) return '';
  const min = Math.min(...hps);
  const max = Math.max(...hps);
  const unit = currentLang === 'de' ? 'PS' : currentLang === 'ru' ? 'л.с.' : 'HP';
  return min === max ? `${min} ${unit}` : `${min}–${max} ${unit}`;
}


const BRAND_UPPERCASE_ACRONYMS = new Set(['BMW', 'VW', 'MG', 'BYD', 'GWM', 'GMC']);

function getCarBrand(car) {
  const raw = String((car && car.yearMake) || '')
    .replace(/^\d{4}(?:\s*[-–—]\s*\d{4})?\s+/, '')
    .trim();
  if (!raw) return '';
  return raw
    .split(/\s+/)
    .map((word) =>
      word
        .split('-')
        .map((part) => {
          const upper = part.toUpperCase();
          if (BRAND_UPPERCASE_ACRONYMS.has(upper)) return upper;
          return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
        })
        .join('-')
    )
    .join(' ');
}

function getCatalogBrands() {
  const counts = new Map();
  getActiveRoster().forEach((car) => {
    const label = getCarBrand(car);
    if (!label) return;
    const key = label.toLowerCase();
    const existing = counts.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(key, { key, label, count: 1 });
    }
  });
  return Array.from(counts.values()).sort((a, b) => a.label.localeCompare(b.label));
}

function renderBrandDropdown() {
  const ui = t();
  const brands = getCatalogBrands();
  const active = brands.find((b) => b.key === catalogBrand) || null;
  if (catalogBrand !== 'all' && !active) {
    catalogBrand = 'all';
  }
  const curEl = document.getElementById('catalog-brand-current');
  const menuEl = document.getElementById('catalog-brand-menu');
  if (curEl) curEl.textContent = active ? active.label : ui.brandAll;
  if (!menuEl) return;

  const totalCount = getActiveRoster().length;
  const options = [{ key: 'all', label: ui.brandAll, count: totalCount }].concat(brands);

  menuEl.innerHTML = options
    .map(
      (b) => `
        <button type="button" class="sort-custom-option brand-custom-option ${catalogBrand === b.key ? 'selected' : ''}" data-brand-val="${escapeHtmlAttr(b.key)}">
          <span>${escapeHtmlAttr(b.label)}</span>
          <span class="brand-option-count">${b.count}</span>
        </button>
      `
    )
    .join('');

  menuEl.querySelectorAll('[data-brand-val]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      catalogBrand = btn.getAttribute('data-brand-val') || 'all';
      const wrap = document.getElementById('catalog-brand-dropdown');
      const trig = document.getElementById('catalog-brand-trigger');
      if (wrap) wrap.classList.remove('open');
      if (trig) trig.setAttribute('aria-expanded', 'false');
      renderBrandDropdown();
      renderSmashPicker();
    });
  });
}

function syncFilterPillsScrollFades() {
  const wrap = document.getElementById('catalog-filter-pills-wrap');
  const scroller = document.getElementById('catalog-filter-pills');
  if (!wrap || !scroller) return;
  const maxScroll = scroller.scrollWidth - scroller.clientWidth;
  const hasOverflow = maxScroll > 2;
  wrap.classList.toggle('has-scroll-left', hasOverflow && scroller.scrollLeft > 2);
  wrap.classList.toggle('has-scroll-right', hasOverflow && scroller.scrollLeft < maxScroll - 2);
}

function renderCatalogFilters() {
  const ui = t();
  const container = document.getElementById('catalog-filter-pills');
  if (!container) return;

  const types = [{ key: 'all', label: ui.filterAll }].concat(
    getActiveCarTypeOrder().map((k) => ({ key: k, label: getCarTypeLabel(k) }))
  );

  container.innerHTML = types
    .map(
      (item) =>
        `<button type="button" class="filter-pill-btn ${catalogFilter === item.key ? 'active' : ''}" data-filter="${item.key}">${item.label}</button>`
    )
    .join('');

  container.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      catalogFilter = btn.getAttribute('data-filter') || 'all';
      renderCatalogFilters();
      renderSmashPicker();
    });
  });

  requestAnimationFrame(syncFilterPillsScrollFades);
}

function renderSortDropdown() {
  const ui = t();
  const options = [
    { val: 'popularity', label: ui.sortPopularity },
    { val: 'curated', label: ui.sortCurated },
    { val: 'score-desc', label: ui.sortScore },
    { val: 'price-asc', label: ui.sortPrice },
    { val: 'power-desc', label: ui.sortPower },
    { val: 'name-asc', label: ui.sortName }
  ];
  const active = options.find((o) => o.val === catalogSort) || options[0];
  const curEl = document.getElementById('catalog-sort-current');
  const menuEl = document.getElementById('catalog-sort-menu');
  if (curEl) curEl.textContent = active.label;
  if (!menuEl) return;

  menuEl.innerHTML = options
    .map(
      (o) =>
        `<button type="button" class="sort-custom-option ${o.val === catalogSort ? 'selected' : ''}" data-sort-val="${o.val}">${o.label}</button>`
    )
    .join('');

  menuEl.querySelectorAll('[data-sort-val]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      catalogSort = btn.getAttribute('data-sort-val') || 'popularity';
      const wrap = document.getElementById('catalog-sort-dropdown');
      const trig = document.getElementById('catalog-sort-trigger');
      if (wrap) wrap.classList.remove('open');
      if (trig) trig.setAttribute('aria-expanded', 'false');
      renderSortDropdown();
      renderSmashPicker();
    });
  });
}

let searchHelpPinned = false;
let searchHelpLeaveTimer = null;

function setSearchHelpOpen(isOpen) {
  const btn = document.getElementById('catalog-search-help-btn');
  const popover = document.getElementById('catalog-search-help-popover');
  if (!btn || !popover) return;
  btn.classList.toggle('is-open', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
  popover.classList.toggle('open', isOpen);
  popover.setAttribute('aria-hidden', String(!isOpen));
}

function closeSearchHelpPopover() {
  clearTimeout(searchHelpLeaveTimer);
  searchHelpLeaveTimer = null;
  searchHelpPinned = false;
  setSearchHelpOpen(false);
}

function renderSearchHelpPopover() {
  const ui = t();
  const btn = document.getElementById('catalog-search-help-btn');
  const popover = document.getElementById('catalog-search-help-popover');
  if (btn) {
    btn.removeAttribute('title');
    btn.setAttribute('aria-label', ui.searchHelpTooltip);
  }
  if (!popover) return;

  const rows = [
    { method: ui.searchMethodBrand, examples: ['Toyota', 'Honda'] },
    { method: ui.searchMethodModel, examples: ['Auris', 'Civic'] },
    { method: ui.searchMethodEngine, examples: ['1.8', 'K20'] },
    { method: ui.searchMethodYear, examples: ['2010', '2010-2014'] },
    { method: ui.searchMethodPower, examples: [ui.searchExPower1, ui.searchExPower2] },
    { method: ui.searchMethodPrice, examples: ['<8000€', '6000-9000€'] },
    { method: ui.searchMethodFuel, examples: [ui.searchExFuel1, ui.searchExFuel2] },
    { method: ui.searchMethodDrive, examples: ['AWD', 'SUV'] },
    { method: ui.searchMethodTier, examples: [ui.searchExTier, ui.searchExCombo] }
  ];

  const rowsHtml = rows
    .map(
      (r) => `
        <div class="search-help-row">
          <span class="search-help-method">${r.method}</span>
          <div class="search-help-chips">
            ${r.examples
              .map(
                (ex) =>
                  `<button type="button" class="search-help-chip" data-search-example="${escapeHtmlAttr(ex)}">${escapeHtmlAttr(ex)}</button>`
              )
              .join('')}
          </div>
        </div>
      `
    )
    .join('');

  popover.innerHTML = `
    <div class="search-help-header">
      <span class="search-help-title">${ui.searchHelpTitle}</span>
      <span class="search-help-sub">${ui.searchHelpHint}</span>
    </div>
    <div class="search-help-list">${rowsHtml}</div>
    <div class="search-help-footer">${ui.searchHelpFooter}</div>
  `;

  popover.querySelectorAll('.search-help-chip[data-search-example]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const ex = chip.getAttribute('data-search-example') || '';
      const searchInput = document.getElementById('catalog-search');
      catalogQuery = ex;
      if (searchInput) {
        searchInput.value = ex;
        searchInput.focus();
      }
      closeSearchHelpPopover();
      renderSmashPicker();
    });
  });
}

const ENGINE_BRAND_STRIP_RE = /\b(?:bmw|volvo|psa|renault|mercedes(?:-benz)?|audi|toyota|honda|ford|peugeot|citro[eë]n|mazda|kia|hyundai|vw|volkswagen|skoda|škoda|seat|opel|vauxhall|nissan|subaru|suzuki|fiat|alfa(?:\s+romeo)?|porsche|lexus|mini|mitsubishi|chrysler|chevrolet|jaguar|land\s+rover|saab|dacia)\b/gi;

function escapeSearchRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesSearchWordStart(hay, tok) {
  const escaped = escapeSearchRegex(tok);
  if (/^\d+\.\d+$/.test(tok)) {
    return new RegExp(`(?:^|[^a-z0-9.])${escaped}(?![0-9])`, 'i').test(hay);
  }
  return new RegExp(`(?:^|[^a-z0-9])${escaped}`, 'i').test(hay);
}

function matchesCatalogQuery(item, rawQuery) {
  const normalized = String(rawQuery || '')
    .trim()
    .toLowerCase()
    .replace(/(\d)[,.](\d{3})(?!\d)/g, '$1$2')
    .replace(/€\s*(\d)/g, '€$1')
    .replace(/(\d)\s*[–—-]\s*(€?\d)/g, '$1-$2')
    .replace(/([<>]=?)\s*(€?\d)/g, '$1$2')
    .replace(/(\d+(?:-\d+)?\+?)\s*(hp|ps|л\.с\.|лс|€|eur)(?=\s|$)/gi, '$1$2');

  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;

  const ui = t();
  const { baseCar, idx, medianUsedNum } = item;
  const fuelLabels = {
    petrol: ui.engineCategoryPetrol,
    diesel: ui.engineCategoryDiesel,
    hybrid: ui.engineCategoryHybrid
  };

  const years = String(baseCar.yearMake || '').match(/\d{4}/g) || [];
  const startY = years.length ? Number(years[0]) : 0;
  const endY = years.length > 1 ? Number(years[years.length - 1]) : startY;

  const typeLabel = getCarTypeLabel(getCarType(baseCar));
  const carHay = `${baseCar.fullName} ${getSmashGridLabel(baseCar)} ${baseCar.yearMake} ${baseCar.drivetrain} ${baseCar.carType} ${typeLabel}`.toLowerCase();

  const engineEntries = (baseCar.engines || []).map((e) => {
    const cat = getEngineCategory(e);
    const subEn = e.engineSubLabel && e.engineSubLabel.en
      ? e.engineSubLabel.en.replace(ENGINE_BRAND_STRIP_RE, ' ')
      : '';
    const subCur = e.engineSubLabel && e.engineSubLabel[currentLang]
      ? e.engineSubLabel[currentLang].replace(ENGINE_BRAND_STRIP_RE, ' ')
      : '';
    const gbSearch = Array.isArray(e.gearboxes) && baseCar.sharedGearboxes
      ? e.gearboxes
          .map((g) => {
            const sg = baseCar.sharedGearboxes[g.id] || {};
            const lbl = g.label || sg.label;
            const slbl = g.shortLabel || sg.shortLabel;
            const subl = g.subLabel || sg.subLabel;
            const pickTxt = (v) => (!v ? '' : typeof v === 'string' ? v : `${v.en || ''} ${v[currentLang] || ''}`);
            return `${g.category || sg.category || ''} ${g.id || ''} ${pickTxt(lbl)} ${pickTxt(slbl)} ${pickTxt(subl)}`;
          })
          .join(' ')
      : (e.gearboxSearch || '');
    return {
      hp: getEngineHp(e),
      hay: `${e.engineBadge || ''} ${e.fullName || ''} ${e.fuelType || ''} ${fuelLabels[cat] || ''} ${e.drivetrain || ''} ${subEn} ${subCur} ${gbSearch}`.toLowerCase()
    };
  });

  const testCmp = (actual, op, val) => {
    if (op === '>') return actual > val;
    if (op === '>=') return actual >= val;
    if (op === '<') return actual < val;
    if (op === '<=') return actual <= val;
    return actual === val;
  };

  const tierMap = { а: 'a', в: 'b', с: 'c' };
  const engineMatchers = [];

  const carTokensOk = tokens.every((tok) => {
    const powerMatch = tok.match(/^(>=|<=|>|<)?(\d{2,4})(?:-(\d{2,4}))?(\+)?(?:hp|ps|л\.с\.|лс)$/);
    if (powerMatch) {
      const [, op, v1Str, v2Str, plus] = powerMatch;
      const v1 = Number(v1Str);
      if (v2Str) {
        const v2 = Number(v2Str);
        const lo = Math.min(v1, v2);
        const hi = Math.max(v1, v2);
        engineMatchers.push((eng) => eng.hp > 0 && eng.hp >= lo && eng.hp <= hi);
        return true;
      }
      if (plus) {
        engineMatchers.push((eng) => eng.hp > 0 && eng.hp >= v1);
        return true;
      }
      engineMatchers.push((eng) => eng.hp > 0 && testCmp(eng.hp, op || '=', v1));
      return true;
    }

    const yearRangeMatch = tok.match(/^(19\d{2}|20\d{2})-(19\d{2}|20\d{2})$/);
    if (yearRangeMatch) {
      if (!startY) return false;
      const y1 = Number(yearRangeMatch[1]);
      const y2 = Number(yearRangeMatch[2]);
      const lo = Math.min(y1, y2);
      const hi = Math.max(y1, y2);
      return startY <= hi && endY >= lo;
    }

    const yearSingleMatch = tok.match(/^(19\d{2}|20\d{2})$/);
    if (yearSingleMatch) {
      const y = Number(yearSingleMatch[1]);
      return (startY && startY <= y && y <= endY) || matchesSearchWordStart(carHay, tok);
    }

    const yearCmpMatch = tok.match(/^(>=|<=|>|<)(19\d{2}|20\d{2})$/);
    if (yearCmpMatch) {
      if (!startY) return false;
      const [, op, yStr] = yearCmpMatch;
      const y = Number(yStr);
      return op === '>' || op === '>=' ? testCmp(endY, op, y) : testCmp(startY, op, y);
    }

    const priceMatch = tok.match(/^(>=|<=|>|<)?€?(\d{3,6})(?:-€?(\d{3,6}))?(?:€|eur)$|^(>=|<=|>|<)€(\d{3,6})$|^(>=|<=|>|<)(\d{4,6})$/);
    if (priceMatch) {
      const op = priceMatch[1] || priceMatch[4] || priceMatch[6] || '';
      const v1 = Number(priceMatch[2] || priceMatch[5] || priceMatch[7]);
      const v2 = priceMatch[3] ? Number(priceMatch[3]) : null;
      if (v2 !== null) {
        const lo = Math.min(v1, v2);
        const hi = Math.max(v1, v2);
        return medianUsedNum >= lo && medianUsedNum <= hi;
      }
      if (op) return testCmp(medianUsedNum, op, v1);
      return Math.abs(medianUsedNum - v1) <= 500 || matchesSearchWordStart(carHay, tok);
    }

    const barePowerMatch = tok.match(/^(>=|<=|>|<)(\d{2,3})$|^(\d{2,3})\+$/);
    if (barePowerMatch) {
      if (barePowerMatch[3]) {
        const v = Number(barePowerMatch[3]);
        engineMatchers.push((eng) => eng.hp > 0 && eng.hp >= v);
        return true;
      }
      const op = barePowerMatch[1];
      const v = Number(barePowerMatch[2]);
      engineMatchers.push((eng) => eng.hp > 0 && testCmp(eng.hp, op, v));
      return true;
    }

    const tierMatch = tok.match(/^(s\+|s|a|b|c|d|f|а|в|с)-(?:class|klasse|класс)$/);
    if (tierMatch) {
      const wanted = tierMap[tierMatch[1]] || tierMatch[1];
      return idx.piClass.toLowerCase() === wanted;
    }

    if (/^(automatic|auto|automatik|автомат|акпп)$/.test(tok)) {
      engineMatchers.push((eng) => /(e-?cvt|\bcvt\b|\bdsg\b|s-?tronic|\bdct\b|powershift|multidrive|[4-9]g-?tronic|\b[4-9]-?at\b|automatik|automatic|акпп|вариатор)/i.test(eng.hay));
      return true;
    }

    if (/^(manual|schalter|schaltgetriebe|механика|мкпп)$/.test(tok)) {
      engineMatchers.push((eng) => /(\b[5-6]-?mt\b|manual|schaltgetriebe|schalter|мкпп)/i.test(eng.hay));
      return true;
    }

    if (matchesSearchWordStart(carHay, tok)) {
      return true;
    }

    engineMatchers.push((eng) => matchesSearchWordStart(eng.hay, tok));
    return true;
  });

  if (!carTokensOk) return false;
  if (!engineMatchers.length) return true;
  return engineEntries.some((eng) => engineMatchers.every((fn) => fn(eng)));
}

function initCatalogControls() {
  const searchInput = document.getElementById('catalog-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      catalogQuery = e.target.value || '';
      renderSmashPicker();
    });
  }

  const searchWrap = document.getElementById('catalog-search-wrap');
  const helpBtn = document.getElementById('catalog-search-help-btn');
  const helpPopover = document.getElementById('catalog-search-help-popover');
  const brandWrap = document.getElementById('catalog-brand-dropdown');
  const brandTrigger = document.getElementById('catalog-brand-trigger');
  const sortWrap = document.getElementById('catalog-sort-dropdown');
  const sortTrigger = document.getElementById('catalog-sort-trigger');
  const filterPills = document.getElementById('catalog-filter-pills');

  const closeBrandMenu = () => {
    if (brandWrap) brandWrap.classList.remove('open');
    if (brandTrigger) brandTrigger.setAttribute('aria-expanded', 'false');
  };

  const closeSortMenu = () => {
    if (sortWrap) sortWrap.classList.remove('open');
    if (sortTrigger) sortTrigger.setAttribute('aria-expanded', 'false');
  };

  if (searchWrap && helpBtn && helpPopover) {
    const cancelLeave = () => {
      clearTimeout(searchHelpLeaveTimer);
      searchHelpLeaveTimer = null;
    };

    const scheduleLeave = () => {
      if (searchHelpPinned) return;
      cancelLeave();
      searchHelpLeaveTimer = setTimeout(() => {
        if (!searchHelpPinned) setSearchHelpOpen(false);
      }, 150);
    };

    const openFromHover = () => {
      cancelLeave();
      closeBrandMenu();
      closeSortMenu();
      setSearchHelpOpen(true);
    };

    helpBtn.addEventListener('mouseenter', openFromHover);
    helpPopover.addEventListener('mouseenter', openFromHover);
    helpBtn.addEventListener('mouseleave', scheduleLeave);
    helpPopover.addEventListener('mouseleave', scheduleLeave);

    helpBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      cancelLeave();
      searchHelpPinned = !searchHelpPinned;
      if (searchHelpPinned) {
        closeBrandMenu();
        closeSortMenu();
        setSearchHelpOpen(true);
      } else {
        setSearchHelpOpen(false);
      }
    });

    document.addEventListener('click', (e) => {
      if (!searchWrap.contains(e.target)) {
        closeSearchHelpPopover();
      }
    });
  }

  if (brandWrap && brandTrigger) {
    brandTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      closeSearchHelpPopover();
      closeSortMenu();
      const willOpen = !brandWrap.classList.contains('open');
      brandWrap.classList.toggle('open', willOpen);
      brandTrigger.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (e) => {
      if (!brandWrap.contains(e.target)) {
        closeBrandMenu();
      }
    });
  }

  if (sortWrap && sortTrigger) {
    sortTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      closeSearchHelpPopover();
      closeBrandMenu();
      const willOpen = !sortWrap.classList.contains('open');
      sortWrap.classList.toggle('open', willOpen);
      sortTrigger.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (e) => {
      if (!sortWrap.contains(e.target)) {
        closeSortMenu();
      }
    });
  }

  if (filterPills) {
    filterPills.addEventListener('scroll', syncFilterPillsScrollFades, { passive: true });
    filterPills.addEventListener(
      'wheel',
      (e) => {
        if (filterPills.scrollWidth <= filterPills.clientWidth) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          filterPills.scrollBy({ left: e.deltaY, behavior: 'auto' });
        }
      },
      { passive: false }
    );
    window.addEventListener('resize', syncFilterPillsScrollFades);
  }
}

function renderSmashPicker() {
  const ui = t();
  const titleEl = document.getElementById('smash-title');
  const hintEl = document.getElementById('smash-hint');
  const slotsBar = document.getElementById('smash-slots-bar');
  const gridEl = document.getElementById('smash-car-grid');
  if (!slotsBar || !gridEl) return;

  if (activeRosterTarget !== 'p1' && activeRosterTarget !== 'p2') {
    activeRosterTarget = 'p1';
  }
  gridEl.classList.toggle('target-p2', activeRosterTarget === 'p2');

  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  if (titleEl) titleEl.textContent = ui.smashTitle;
  if (hintEl) hintEl.textContent = bothSelected ? ui.smashReadyHint : ui.smashPickingHint;

  const smashWeightsBtn = document.getElementById('smash-weights-cta-btn');
  const smashWeightsTitle = document.getElementById('smash-weights-cta-title');
  const smashWeightsSub = document.getElementById('smash-weights-cta-sub');
  const isCustomW = typeof hasCustomPillarWeights === 'function' && hasCustomPillarWeights();
  if (smashWeightsBtn) smashWeightsBtn.classList.toggle('has-custom-weights', isCustomW);
  if (smashWeightsTitle) smashWeightsTitle.textContent = ui.stageWeightsTitle || 'PRIORITY WEIGHTS';
  if (smashWeightsSub) {
    smashWeightsSub.textContent = isCustomW
      ? (ui.stageWeightsSubActive || 'Custom active ✓')
      : (ui.stageWeightsSubDefault || 'Tailor scores to you');
  }

  const leftBase = selectedLeftId ? getBaseCarById(selectedLeftId) : null;
  const rightBase = selectedRightId ? getBaseCarById(selectedRightId) : null;

  slotsBar.innerHTML = `
    <div class="smash-slot-pill slot-p1 ${activeRosterTarget === 'p1' ? 'is-target' : ''}" data-slot="p1" role="button" tabindex="0">
      <span class="smash-slot-tag p1">C1</span>
      <span>${leftBase ? getSmashGridLabel(leftBase) : ui.chooseCarPlaceholder}</span>
      ${leftBase ? `<button type="button" class="smash-slot-clear" data-clear-slot="p1" title="${ui.smashClearSlot}">✕</button>` : ''}
    </div>
    <div class="smash-slot-pill slot-p2 ${activeRosterTarget === 'p2' ? 'is-target' : ''}" data-slot="p2" role="button" tabindex="0">
      <span class="smash-slot-tag p2">C2</span>
      <span>${rightBase ? getSmashGridLabel(rightBase) : ui.chooseCarPlaceholder}</span>
      ${rightBase ? `<button type="button" class="smash-slot-clear" data-clear-slot="p2" title="${ui.smashClearSlot}">✕</button>` : ''}
    </div>
  `;

  slotsBar.querySelectorAll('.smash-slot-pill').forEach((pill) => {
    pill.addEventListener('click', (e) => {
      if (e.target.closest('[data-clear-slot]')) return;
      activeRosterTarget = pill.getAttribute('data-slot') || 'p1';
      renderSmashPicker();
    });
    pill.addEventListener('keydown', (e) => {
      if (e.target.closest('[data-clear-slot]')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activeRosterTarget = pill.getAttribute('data-slot') || 'p1';
        renderSmashPicker();
      }
    });
  });

  const clearSlotSelection = (slot) => {
    cancelDuelTransition();
    const prevLeftId = selectedLeftId;
    const prevRightId = selectedRightId;
    if (slot === 'p1') {
      selectedLeftId = null;
      selectedLeftEngineId = null;
      selectedLeftGearboxId = null;
      activeRosterTarget = 'p1';
    } else if (slot === 'p2') {
      selectedRightId = null;
      selectedRightEngineId = null;
      selectedRightGearboxId = null;
      activeRosterTarget = 'p2';
    } else if (slot === 'both') {
      selectedLeftId = null;
      selectedLeftEngineId = null;
      selectedLeftGearboxId = null;
      selectedRightId = null;
      selectedRightEngineId = null;
      selectedRightGearboxId = null;
      activeRosterTarget = 'p1';
    }
    if (
      slot === 'both' ||
      (slot === 'p1' && vehicleViewCarId === prevLeftId) ||
      (slot === 'p2' && vehicleViewCarId === prevRightId)
    ) {
      vehicleViewCarId = selectedLeftId || selectedRightId || null;
      vehicleViewEngineId = selectedLeftId
        ? selectedLeftEngineId
        : (selectedRightId ? selectedRightEngineId : null);
      vehicleViewGearboxId = selectedLeftId
        ? selectedLeftGearboxId
        : (selectedRightId ? selectedRightGearboxId : null);
    }
    smashPickerForceOpen = false;
    updateArena();
  };

  slotsBar.querySelectorAll('[data-clear-slot]').forEach((clearBtn) => {
    clearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      clearSlotSelection(clearBtn.getAttribute('data-clear-slot'));
    });
  });

  let items = getActiveRoster().map((baseCar) => {
    const idx = calculateLineupAverageIndex(baseCar);
    const medianUsedNum = calculateMedianUsedPrice(baseCar);
    const usedPriceRange = getUsedPriceRange(baseCar);
    const maxHp = Math.max(...(baseCar.engines || []).map((e) => getEngineHp(e)), 0);
    return { baseCar, idx, medianUsedNum, usedPriceRange, maxHp };
  });

  if (catalogFilter !== 'all') {
    items = items.filter((item) => getCarType(item.baseCar) === catalogFilter);
  }

  if (catalogBrand !== 'all') {
    items = items.filter((item) => getCarBrand(item.baseCar).toLowerCase() === catalogBrand);
  }

  if (catalogQuery.trim()) {
    items = items.filter((item) => matchesCatalogQuery(item, catalogQuery));
  }

  if (catalogSort === 'popularity') {
    items.sort((a, b) => (a.baseCar.popularity ?? a.baseCar.gridOrder ?? Number(a.baseCar.number)) - (b.baseCar.popularity ?? b.baseCar.gridOrder ?? Number(b.baseCar.number)));
  } else if (catalogSort === 'curated') {
    items.sort((a, b) => (a.baseCar.gridOrder ?? Number(a.baseCar.number)) - (b.baseCar.gridOrder ?? Number(b.baseCar.number)));
  } else if (catalogSort === 'score-desc') {
    items.sort((a, b) => b.idx.piNum - a.idx.piNum);
  } else if (catalogSort === 'price-asc') {
    items.sort(
      (a, b) =>
        (a.usedPriceRange.min - b.usedPriceRange.min) ||
        (a.usedPriceRange.max - b.usedPriceRange.max)
    );
  } else if (catalogSort === 'power-desc') {
    items.sort((a, b) => b.maxHp - a.maxHp);
  } else if (catalogSort === 'name-asc') {
    items.sort((a, b) => getCarAlphabeticalSortKey(a.baseCar).localeCompare(getCarAlphabeticalSortKey(b.baseCar)));
  }

  if (!items.length) {
    gridEl.innerHTML = `<div class="catalog-empty-state">${ui.noResults}</div>`;
    return;
  }

  gridEl.innerHTML = items.map(({ baseCar, idx, medianUsedNum, usedPriceRange }) => {
    const isP1 = baseCar.id === selectedLeftId;
    const isP2 = baseCar.id === selectedRightId;
    let stateClass = '';
    if (isP1 && isP2) stateClass = 'selected-both';
    else if (isP1) stateClass = 'selected-p1';
    else if (isP2) stateClass = 'selected-p2';

    const clearTarget = isP1 && isP2 ? 'both' : isP1 ? 'p1' : isP2 ? 'p2' : '';
    const mirrorClass = (baseCar.imageFacing || 'right') === 'left' ? 'mirrored-car' : '';
    const thumbSrc = getCarThumbSrc(baseCar.image);
    const usedPriceStr =
      usedPriceRange.min > 0 && usedPriceRange.max > usedPriceRange.min
        ? `${formatEuroAmount(usedPriceRange.min)} – ${formatEuroAmount(usedPriceRange.max)}`
        : formatEuroAmount(usedPriceRange.min || medianUsedNum);
    const powerRange = getCarPowerRange(baseCar);
    const engineCountStr = formatEngineCount((baseCar.engines || []).length);
    const fuelOrder = ['petrol', 'diesel', 'hybrid'];
    const fuelLabels = {
      petrol: ui.rankingFuelPetrol || ui.engineCategoryPetrol || 'Petrol',
      diesel: ui.rankingFuelDiesel || ui.engineCategoryDiesel || 'Diesel',
      hybrid: ui.rankingFuelHybrid || ui.engineCategoryHybrid || 'Hybrid'
    };
    const availableFuels = fuelOrder.filter((ft) =>
      (baseCar.engines || []).some((e) => (e.fuelType || 'petrol') === ft)
    );
    const fuelDotsHtml = availableFuels.length
      ? `<div class="catalog-card-fuel-dots">${availableFuels
          .map((ft) => {
            const lbl = fuelLabels[ft] || ft;
            return `<span class="catalog-fuel-dot fuel-${ft}" title="${escapeHtmlAttr(lbl)}" aria-label="${escapeHtmlAttr(lbl)}"></span>`;
          })
          .join('')}</div>`
      : '';

    return `
      <div role="button" tabindex="0" class="smash-car-tile ${stateClass}" data-smash-car-id="${baseCar.id}">
        <div class="smash-car-thumb-wrap">
          <img class="smash-car-thumb ${mirrorClass}" src="${thumbSrc}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${baseCar.image}';}" alt="${getSmashGridLabel(baseCar)}" draggable="false" />
          <div class="catalog-card-badges">
            <span class="catalog-type-tag">${getCarTypeLabel(getCarType(baseCar))}</span>
            ${buildForzaIndexBlock(idx, true)}
          </div>
          ${(isP1 || isP2) ? `<div class="smash-car-badges">${isP1 ? '<span class="mini-p-badge p1-badge">C1</span>' : ''}${isP2 ? '<span class="mini-p-badge p2-badge">C2</span>' : ''}</div>` : ''}
          ${clearTarget ? `<button type="button" class="smash-tile-clear" data-clear-slot="${clearTarget}" title="${ui.smashClearSlot}" aria-label="${ui.smashClearSlot}">✕</button>` : ''}
          ${fuelDotsHtml}
          <button type="button" class="catalog-inspect-pill" data-inspect-car="${baseCar.id}" aria-label="${escapeHtmlAttr(`${ui.inspectCardBtn}: ${getSmashGridLabel(baseCar)}`)}"><span aria-hidden="true">⤢</span> ${ui.inspectCardBtn}</button>
        </div>
        <div class="catalog-card-body">
          <span class="card-watermark" aria-hidden="true">#${baseCar.number}</span>
          <div>
            <div class="catalog-card-kicker">${baseCar.yearMake} · ${baseCar.drivetrain}</div>
            <h3 class="catalog-card-title">${getSmashGridLabel(baseCar)}</h3>
          </div>
          <div class="catalog-card-meta">
            <span title="${ui.medianUsedPriceTitle}">${ui.estUsedMarket}: <strong class="catalog-price-val">${usedPriceStr}</strong></span>
            <span>${powerRange} · ${engineCountStr}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  gridEl.querySelectorAll('[data-clear-slot]').forEach((clearBtn) => {
    clearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      clearSlotSelection(clearBtn.getAttribute('data-clear-slot'));
    });
  });

  gridEl.querySelectorAll('[data-inspect-car]').forEach((inspectBtn) => {
    inspectBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openVehicleView(inspectBtn.getAttribute('data-inspect-car'));
    });
  });

  gridEl.querySelectorAll('.smash-car-tile').forEach((tile) => {
    const selectTileCar = () => {
      const wasBothSelected = Boolean(selectedLeftId && selectedRightId);
      const chosenId = tile.getAttribute('data-smash-car-id');
      const baseCar = getBaseCarById(chosenId);
      ensureVehiclesLoaded([chosenId]);

      if (activeRosterTarget === 'p1') {
        selectedLeftId = chosenId;
        selectedLeftEngineId = baseCar.defaultEngineId;
        selectedLeftGearboxId = null;
        vehicleViewCarId = chosenId;
        vehicleViewEngineId = baseCar.defaultEngineId;
        vehicleViewGearboxId = null;
        if (!selectedRightId) activeRosterTarget = 'p2';
      } else {
        selectedRightId = chosenId;
        selectedRightEngineId = baseCar.defaultEngineId;
        selectedRightGearboxId = null;
        if (!vehicleViewCarId) {
          vehicleViewCarId = chosenId;
          vehicleViewEngineId = baseCar.defaultEngineId;
          vehicleViewGearboxId = null;
        }
        if (!selectedLeftId) activeRosterTarget = 'p1';
      }

      cancelDuelTransition();

      if (selectedLeftId && selectedRightId) {
        if (!wasBothSelected) {
          runDuelEntranceSequence({ fromSmashPicker: true });
          return;
        }
        smashPickerForceOpen = false;
      }
      updateArena();
    };

    tile.addEventListener('click', (e) => {
      if (e.target.closest('[data-clear-slot]') || e.target.closest('[data-inspect-car]')) return;
      selectTileCar();
    });
    tile.addEventListener('keydown', (e) => {
      if (e.target.closest('[data-clear-slot]') || e.target.closest('[data-inspect-car]')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectTileCar();
      }
    });
  });

  maybeStartShowroomTour();
}

const PAGE_TOUR_DONE_KEYS = {
  showroom: 'autoduel_showroom_tour_done',
  ranking: 'autoduel_ranking_tour_done',
  duel: 'autoduel_duel_tour_done',
  vehicle: 'autoduel_vehicle_tour_done'
};
const TOUR_HELP_HINT_SEEN_KEY = 'autoduel_tour_help_hint_seen';

let activeTourPage = null;
let activeTourStep = 0;
let activeTourIncludeHelp = false;
let showroomTourActive = false;
let showroomTourWired = false;
let showroomTourTimer = null;

function getActiveTourPage() {
  if (isHomeView) return null;
  if (isVehicleView) return 'vehicle';
  if (isRankingView) return 'ranking';
  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  if (!bothSelected || smashPickerForceOpen) return 'showroom';
  return 'duel';
}

function getPageTourSteps(page = activeTourPage, includeHelp = activeTourIncludeHelp) {
  const ui = t();
  let steps = [];

  if (page === 'showroom') {
    const cards = Array.from(document.querySelectorAll('#smash-car-grid .smash-car-tile'));
    const firstCard = cards[0] || null;
    const secondCard = cards[1] || firstCard;
    const firstInspect = firstCard ? firstCard.querySelector('.catalog-inspect-pill') : null;
    if (!firstCard || cards.length < 2) return [];
    steps = [
      {
        el: firstCard,
        title: ui.tourStep1Title || 'Select a Car',
        body: ui.tourStep1Body || 'Click any vehicle card to lock in your first contender (C1).'
      },
      {
        el: secondCard,
        title: ui.tourStep2Title || 'Select a Contender',
        body: ui.tourStep2Body || 'Select a Contender. The duel will begin shortly.'
      },
      {
        el: firstInspect || firstCard,
        title: ui.tourStep3Title || 'Open In-Depth View',
        body: ui.tourStep3Body || 'You can also open the in-depth view here.'
      }
    ];
  } else if (page === 'ranking') {
    const boardsBar = document.querySelector('#ranking-stage .ranking-boards-bar');
    const filtersBar = document.querySelector('#ranking-stage .ranking-filters-bar');
    const weightsBtn = document.getElementById('ranking-weights-cta-btn');
    const firstEntry =
      document.querySelector('#ranking-stage .ranking-podium-card') ||
      document.querySelector('#ranking-stage .ranking-list-row');
    if (!boardsBar || !firstEntry) return [];
    steps = [
      {
        el: boardsBar,
        title: ui.tourRankingStep1Title || 'Ranking Boards & Budget',
        body: ui.tourRankingStep1Body || ''
      },
      {
        el: filtersBar || boardsBar,
        title: ui.tourRankingStep2Title || 'Filter Results',
        body: ui.tourRankingStep2Body || ''
      },
      {
        el: weightsBtn || boardsBar,
        extraEl: weightsBtn ? document.querySelector('#ranking-stage .ranking-overall-btn') : null,
        title: ui.tourRankingStep3Title || 'Priority Weights & Overall Score',
        body: ui.tourRankingStep3Body || ''
      },
      {
        el: firstEntry,
        title: ui.tourRankingStep4Title || 'Inspect or Launch a Duel',
        body: ui.tourRankingStep4Body || ''
      }
    ];
  } else if (page === 'duel') {
    const leftControls = document.querySelector('#viewport-left .viewport-caption');
    const pillarBlock =
      document.querySelector('#stats-center .fused-pillar-cluster') ||
      document.querySelector('#stats-center .fused-stats-list');
    const priceTrigger =
      document.querySelector('#stats-center .price-info-trigger') ||
      document.querySelector('#stats-center .price-info-anchor');
    if (!leftControls || !pillarBlock || !priceTrigger) return [];
    steps = [
      {
        el: leftControls,
        title: ui.tourDuelStep1Title || 'Engines, Gearboxes & Swap',
        body: ui.tourDuelStep1Body || ''
      },
      {
        el: pillarBlock,
        title: ui.tourDuelStep2Title || 'Score Pillars & Dossiers',
        body: ui.tourDuelStep2Body || ''
      },
      {
        el: priceTrigger,
        title: ui.tourDuelStep3Title || 'Market & Depreciation',
        body: ui.tourDuelStep3Body || ''
      }
    ];
  } else if (page === 'vehicle') {
    const turntableCard = document.querySelector('#vehicle-hero .vehicle-turntable-card');
    const powertrainGroup =
      document.getElementById('vehicle-powertrain-group') ||
      document.querySelector('#vehicle-hero .vehicle-engine-block');
    const ctaStack = document.querySelector('#vehicle-hero .vehicle-rail-cta-stack');
    const tabsBar = document.getElementById('vehicle-tabs-bar');
    const tabsTarget = tabsBar && !tabsBar.hidden ? tabsBar : null;
    if (!turntableCard || !powertrainGroup || !ctaStack) return [];
    steps = [
      {
        el: turntableCard,
        title: ui.tourVehicleStep1Title || '360° Turntable & Angles',
        body: ui.tourVehicleStep1Body || ''
      },
      {
        el: powertrainGroup,
        title: ui.tourVehicleStep2Title || 'Engine & Gearbox Configuration',
        body: ui.tourVehicleStep2Body || ''
      },
      {
        el: ctaStack,
        title: ui.tourVehicleStep3Title || 'Launch Duel or Compare Engines',
        body: ui.tourVehicleStep3Body || ''
      }
    ];
    if (tabsTarget) {
      steps.push({
        el: tabsTarget,
        title: ui.tourVehicleStep4Title || 'In-Depth Tabs',
        body: ui.tourVehicleStep4Body || ''
      });
    }
  }

  if (includeHelp && steps.length) {
    const helpBtn = document.getElementById('tour-help-btn');
    if (helpBtn) {
      steps.push({
        el: helpBtn,
        title: ui.tourHelpStepTitle || 'Reopen Tutorial Anytime',
        body: ui.tourHelpStepBody || ''
      });
    }
  }

  return steps;
}

function positionShowroomTour() {
  if (!showroomTourActive) return;
  const steps = getPageTourSteps();
  const current = steps[activeTourStep];
  const overlay = document.getElementById('showroom-tour-overlay');
  const spotlight = document.getElementById('showroom-tour-spotlight');
  const arrow = document.getElementById('showroom-tour-arrow');
  const card = document.getElementById('showroom-tour-card');
  if (!overlay || !spotlight || !arrow || !card || !current || !current.el) return;

  const rect = current.el.getBoundingClientRect();
  const pad = 6;
  const spotLeft = Math.max(8, rect.left - pad);
  const spotTop = Math.max(8, rect.top - pad);
  const spotWidth = Math.min(window.innerWidth - 16, rect.width + pad * 2);
  const spotHeight = Math.min(window.innerHeight - 16, rect.height + pad * 2);

  spotlight.style.left = `${Math.round(spotLeft)}px`;
  spotlight.style.top = `${Math.round(spotTop)}px`;
  spotlight.style.width = `${Math.round(spotWidth)}px`;
  spotlight.style.height = `${Math.round(spotHeight)}px`;

  const extraEl = current.extraEl || null;
  const secondarySpot = document.getElementById('showroom-tour-spotlight-secondary');
  const maskCut1 = document.getElementById('tour-mask-cut-1');
  const maskCut2 = document.getElementById('tour-mask-cut-2');
  if (extraEl && secondarySpot && maskCut1 && maskCut2) {
    const extraRect = extraEl.getBoundingClientRect();
    const extraLeft = Math.max(8, extraRect.left - pad);
    const extraTop = Math.max(8, extraRect.top - pad);
    const extraWidth = Math.min(window.innerWidth - 16, extraRect.width + pad * 2);
    const extraHeight = Math.min(window.innerHeight - 16, extraRect.height + pad * 2);
    overlay.classList.add('has-secondary');
    secondarySpot.style.left = `${Math.round(extraLeft)}px`;
    secondarySpot.style.top = `${Math.round(extraTop)}px`;
    secondarySpot.style.width = `${Math.round(extraWidth)}px`;
    secondarySpot.style.height = `${Math.round(extraHeight)}px`;

    maskCut1.setAttribute('x', String(Math.round(spotLeft)));
    maskCut1.setAttribute('y', String(Math.round(spotTop)));
    maskCut1.setAttribute('width', String(Math.round(spotWidth)));
    maskCut1.setAttribute('height', String(Math.round(spotHeight)));

    maskCut2.setAttribute('x', String(Math.round(extraLeft)));
    maskCut2.setAttribute('y', String(Math.round(extraTop)));
    maskCut2.setAttribute('width', String(Math.round(extraWidth)));
    maskCut2.setAttribute('height', String(Math.round(extraHeight)));
  } else {
    overlay.classList.remove('has-secondary');
  }

  const cardRect = card.getBoundingClientRect();
  const cardW = cardRect.width || 310;
  const cardH = cardRect.height || 165;
  const margin = 14;

  const placeAbove = spotTop > cardH + 46;
  const arrowTop = placeAbove ? spotTop - 28 : spotTop + spotHeight + 6;
  arrow.textContent = placeAbove ? '▼' : '▲';
  arrow.style.left = `${Math.round(spotLeft + spotWidth / 2)}px`;
  arrow.style.top = `${Math.round(arrowTop)}px`;

  let cardTop = placeAbove ? spotTop - cardH - 34 : spotTop + spotHeight + 34;
  cardTop = Math.max(margin, Math.min(window.innerHeight - cardH - margin, cardTop));
  let cardLeft = spotLeft + spotWidth / 2 - cardW / 2;
  cardLeft = Math.max(margin, Math.min(window.innerWidth - cardW - margin, cardLeft));

  card.style.left = `${Math.round(cardLeft)}px`;
  card.style.top = `${Math.round(cardTop)}px`;
}

function renderShowroomTourStep() {
  const ui = t();
  const steps = getPageTourSteps();
  const stepObj = steps[activeTourStep];
  if (!stepObj || !stepObj.el) {
    closeShowroomTour(false);
    return;
  }

  stepObj.el.scrollIntoView({ behavior: 'auto', block: 'nearest' });

  const stepLabel = document.getElementById('showroom-tour-step');
  const titleEl = document.getElementById('showroom-tour-title');
  const bodyEl = document.getElementById('showroom-tour-body');
  const backBtn = document.getElementById('showroom-tour-back');
  const nextBtn = document.getElementById('showroom-tour-next');
  const closeBtn = document.getElementById('showroom-tour-close');
  const dotsEl = document.getElementById('showroom-tour-dots');

  if (stepLabel) {
    stepLabel.textContent = (ui.tourStepLabel || 'STEP {n} OF {total}')
      .replace('{n}', String(activeTourStep + 1))
      .replace('{total}', String(steps.length));
  }
  if (titleEl) titleEl.textContent = stepObj.title;
  if (bodyEl) bodyEl.textContent = stepObj.body;
  if (backBtn) {
    backBtn.textContent = ui.tourBackBtn || '← Back';
    backBtn.hidden = activeTourStep === 0;
  }
  if (nextBtn) {
    nextBtn.textContent = activeTourStep >= steps.length - 1 ? (ui.tourDoneBtn || 'Got it') : (ui.tourNextBtn || 'Next →');
  }
  if (closeBtn) {
    const skipTxt = ui.tourSkipTitle || 'Skip tutorial';
    closeBtn.title = skipTxt;
    closeBtn.setAttribute('aria-label', skipTxt);
  }
  if (dotsEl) {
    dotsEl.innerHTML = steps
      .map((_, i) => `<span class="showroom-tour-dot ${i === activeTourStep ? 'active' : ''}"></span>`)
      .join('');
  }

  requestAnimationFrame(positionShowroomTour);
}

function closeShowroomTour(markDone = true) {
  clearTimeout(showroomTourTimer);
  const finishedPage = activeTourPage;
  const hadHelpStep = activeTourIncludeHelp;
  showroomTourActive = false;
  activeTourPage = null;
  activeTourIncludeHelp = false;
  const overlay = document.getElementById('showroom-tour-overlay');
  if (overlay) {
    overlay.classList.remove('is-open', 'has-secondary');
    overlay.setAttribute('aria-hidden', 'true');
  }
  if (markDone) {
    try {
      const doneKey = PAGE_TOUR_DONE_KEYS[finishedPage];
      if (doneKey) localStorage.setItem(doneKey, '1');
      if (hadHelpStep) localStorage.setItem(TOUR_HELP_HINT_SEEN_KEY, '1');
    } catch {}
  }
}

function syncTourHelpButton() {
  const btn = document.getElementById('tour-help-btn');
  const ui = t();
  const page = getActiveTourPage();
  const hasTour = Boolean(page);
  if (showroomTourActive && activeTourPage !== page) {
    closeShowroomTour(false);
  }
  if (!btn) return;
  btn.disabled = !hasTour;
  btn.setAttribute('aria-disabled', String(!hasTour));
  const tip = hasTour ? (ui.tourHelpOpen || 'Replay page tutorial') : (ui.tourHelpComingSoon || 'Tutorial coming soon for this view');
  btn.title = tip;
  btn.setAttribute('aria-label', tip);
}

function wireShowroomTourEvents(overlay) {
  if (showroomTourWired) return;
  showroomTourWired = true;
  const closeBtn = document.getElementById('showroom-tour-close');
  const backBtn = document.getElementById('showroom-tour-back');
  const nextBtn = document.getElementById('showroom-tour-next');

  const advanceStep = () => {
    const steps = getPageTourSteps();
    if (activeTourStep >= steps.length - 1) {
      closeShowroomTour(true);
    } else {
      activeTourStep += 1;
      renderShowroomTourStep();
    }
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeShowroomTour(true);
    });
  }
  if (backBtn) {
    backBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeTourStep > 0) {
        activeTourStep -= 1;
        renderShowroomTourStep();
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      advanceStep();
    });
  }
  overlay.addEventListener('click', (e) => {
    if (
      e.target.closest('#showroom-tour-close') ||
      e.target.closest('#showroom-tour-back') ||
      e.target.closest('#showroom-tour-next')
    ) {
      return;
    }
    advanceStep();
  });
  document.addEventListener('keydown', (e) => {
    if (showroomTourActive && e.key === 'Escape') {
      closeShowroomTour(true);
    }
  });
  window.addEventListener('resize', () => {
    if (showroomTourActive) positionShowroomTour();
  });
}

function openPageTour(page, force = false) {
  const currentPage = getActiveTourPage();
  if (!page || currentPage !== page) return;
  const doneKey = PAGE_TOUR_DONE_KEYS[page];
  if (!doneKey) return;

  if (!force) {
    try {
      if (localStorage.getItem(doneKey) === '1') return;
    } catch {}
  }

  let includeHelp = false;
  try {
    includeHelp = localStorage.getItem(TOUR_HELP_HINT_SEEN_KEY) !== '1';
  } catch {}

  const steps = getPageTourSteps(page, includeHelp);
  if (!steps.length) return;

  const overlay = document.getElementById('showroom-tour-overlay');
  if (!overlay) return;

  wireShowroomTourEvents(overlay);

  clearTimeout(showroomTourTimer);
  activeTourPage = page;
  activeTourStep = 0;
  activeTourIncludeHelp = includeHelp;
  showroomTourActive = true;
  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  renderShowroomTourStep();
}

function maybeStartPageTour(page) {
  const currentPage = getActiveTourPage();
  if (!page || currentPage !== page) return;
  const doneKey = PAGE_TOUR_DONE_KEYS[page];
  if (!doneKey) return;

  try {
    if (localStorage.getItem(doneKey) === '1') return;
  } catch {}

  let includeHelp = false;
  try {
    includeHelp = localStorage.getItem(TOUR_HELP_HINT_SEEN_KEY) !== '1';
  } catch {}

  const steps = getPageTourSteps(page, includeHelp);
  if (!steps.length) return;

  const overlay = document.getElementById('showroom-tour-overlay');
  if (!overlay) return;

  wireShowroomTourEvents(overlay);

  if (showroomTourActive && activeTourPage === page) {
    renderShowroomTourStep();
    return;
  }

  clearTimeout(showroomTourTimer);
  showroomTourTimer = setTimeout(() => {
    openPageTour(page, false);
  }, 440);
}

function openShowroomTour(force = false) {
  openPageTour('showroom', force);
}

function maybeStartShowroomTour() {
  maybeStartPageTour('showroom');
}

