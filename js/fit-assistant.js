/* ============================================================
   ÉLAN — "FIND YOUR PERFECT FIT" Smart Measurement Assistant
   Multi-step wizard backed by REAL structured ELAN_SIZE_CHARTS.
   Privacy-first: local only, no photo uploads, no external calls.
   ============================================================ */

(function () {
  const FIT_KEY = 'elan_saved_fit_v1';

  const CATEGORY_MAP = {
    Women: [
      { id: 'women_tops', label: 'Tops, Shirts, Dresses & Kurtis', chartKey: 'women_tops', fields: ['bust', 'waist', 'hip', 'shoulder'] },
      { id: 'women_bottoms', label: 'Trousers & Skirts', chartKey: 'women_bottoms', fields: ['waist', 'hip', 'inseam'] },
      { id: 'denim_waist', label: 'Jeans & Denim', chartKey: 'denim_waist', fields: ['waist', 'hip', 'inseam'] },
      { id: 'footwear_adult', label: 'Footwear', chartKey: 'footwear_adult', fields: ['foot'] },
      { id: 'belts', label: 'Belts', chartKey: 'belts', fields: ['waist'] },
    ],
    Men: [
      { id: 'men_tops', label: 'Shirts, T-Shirts, Jackets & Suits', chartKey: 'men_tops', fields: ['chest', 'waist', 'shoulder'] },
      { id: 'men_bottoms', label: 'Trousers & Shorts', chartKey: 'men_bottoms', fields: ['waist', 'hip', 'inseam'] },
      { id: 'denim_waist', label: 'Jeans & Denim', chartKey: 'denim_waist', fields: ['waist', 'hip', 'inseam'] },
      { id: 'footwear_adult', label: 'Footwear', chartKey: 'footwear_adult', fields: ['foot'] },
      { id: 'belts', label: 'Belts', chartKey: 'belts', fields: ['waist'] },
    ],
    Kids: [
      { id: 'kids_apparel', label: 'Baby, Toddler & Kids Clothing', chartKey: 'kids_apparel', fields: ['height', 'chest', 'waist'] },
      { id: 'footwear_kids', label: 'Kids Footwear', chartKey: 'footwear_kids', fields: ['foot'] },
    ],
  };

  const FIELD_META = {
    bust: { label: 'Bust', tip: 'Measure around the fullest part of your bust, keeping the tape level.', minIn: 24, maxIn: 56 },
    chest: { label: 'Chest', tip: 'Measure across the fullest part of the chest under arms.', minIn: 14, maxIn: 56 },
    waist: { label: 'Natural Waist', tip: 'Measure around your narrowest torso point (or waistband height for trousers).', minIn: 14, maxIn: 52 },
    hip: { label: 'Hips', tip: 'Stand with feet together and measure around the fullest hip line.', minIn: 20, maxIn: 60 },
    shoulder: { label: 'Shoulder Width', tip: 'Measure straight across the upper back between shoulder bone tips.', minIn: 12, maxIn: 24 },
    inseam: { label: 'Inseam (Optional)', tip: 'Measure inner leg from crotch seam down to ankle bone.', minIn: 20, maxIn: 38 },
    height: { label: 'Child Height', tip: 'Parent/guardian tip: measure gently from crown to heel against a wall.', minIn: 18, maxIn: 68 },
    foot: { label: 'Foot Length', tip: 'Trace heel to longest toe standing lightly on paper and measure straight.', minIn: 4.5, maxIn: 13 },
  };

  function toInches(val, unit) {
    const n = Number(val);
    if (!n || isNaN(n)) return null;
    return unit === 'cm' ? n / 2.54 : n;
  }

  function formatVal(valIn, unit) {
    if (valIn == null) return '—';
    return unit === 'cm' ? `${(valIn * 2.54).toFixed(1)} cm` : `${valIn.toFixed(1)} in`;
  }

  function formatRange(rangeIn, unit) {
    if (!rangeIn) return '—';
    if (unit === 'cm') {
      return `${(rangeIn[0] * 2.54).toFixed(0)}–${(rangeIn[1] * 2.54).toFixed(0)} cm`;
    }
    return `${rangeIn[0]}–${rangeIn[1]} in`;
  }

  function computeRecommendation(chartKey, measurementsIn) {
    const chart = window.ELAN_DATA.getSizeChart(chartKey);
    const enteredFields = (chart.fields || []).filter((f) => measurementsIn[f] != null);

    if (enteredFields.length === 0) {
      return { error: 'Please enter at least one relevant measurement so we can compare against the size chart.' };
    }

    const primaryField = chart.fields[0];
    const scoredRows = chart.rows.map((row) => {
      let penalty = 0;
      const details = [];
      let betweenCount = 0;

      for (const field of enteredFields) {
        const range = row[field];
        const v = measurementsIn[field];
        if (!range) continue;
        const [min, max] = range;
        let diff = 0;
        let status = 'match';
        if (v < min) {
          diff = min - v;
          status = 'roomy';
        } else if (v > max) {
          diff = v - max;
          status = 'snug';
        } else {
          betweenCount++;
        }
        const weight = field === primaryField ? 1.8 : field === 'inseam' ? 0.5 : 1.0;
        penalty += diff * weight;
        details.push({ field, value: v, range, status, diff });
      }

      return { row, penalty, betweenCount, details };
    });

    scoredRows.sort((a, b) => a.penalty - b.penalty);
    const best = scoredRows[0];
    const alt = scoredRows[1] || null;
    const confidence =
      enteredFields.length >= 2 && best.penalty <= 0.6
        ? 'High Match'
        : best.penalty <= 1.8
          ? 'Close Match'
          : 'Between / Out of Standard Range';

    let explanation = '';
    if (best.penalty <= 0.2) {
      explanation = `Your measurements fall squarely inside size ${best.row.size} on the ${chart.title}.`;
    } else {
      const snug = best.details.filter((d) => d.status === 'snug').map((d) => FIELD_META[d.field].label.toLowerCase());
      const roomy = best.details.filter((d) => d.status === 'roomy').map((d) => FIELD_META[d.field].label.toLowerCase());
      const parts = [];
      if (snug.length) parts.push(`slightly snug around ${snug.join(' & ')}`);
      if (roomy.length) parts.push(`slightly relaxed around ${roomy.join(' & ')}`);
      explanation = `Size ${best.row.size} is the closest match${parts.length ? ' — it may feel ' + parts.join(', ') : ''}.`;
      if (alt && snug.length) {
        explanation += ` Consider size ${alt.row.size} if you prefer a more relaxed drape.`;
      }
    }

    if (enteredFields.length === 1 && chart.fields.length > 1) {
      explanation += ` Note: only ${FIELD_META[enteredFields[0]].label.toLowerCase()} was provided — adding more measurements improves accuracy.`;
    }

    return {
      chart,
      best,
      alt,
      confidence,
      explanation,
      enteredFields,
      allRows: scoredRows,
    };
  }

  function saveFit(data) {
    try { localStorage.setItem(FIT_KEY, JSON.stringify(data)); } catch {}
  }
  function loadFit() {
    try { return JSON.parse(localStorage.getItem(FIT_KEY) || 'null'); } catch { return null; }
  }
  function clearFit() {
    try { localStorage.removeItem(FIT_KEY); } catch {}
  }

  function mountWizard(container, options = {}) {
    if (!container || !window.ELAN_DATA) return;

    const saved = loadFit();
    const state = {
      step: options.startStep || 1,
      gender: options.gender || (saved && saved.gender) || 'Women',
      categoryId: options.chartKey || (saved && saved.categoryId) || 'women_tops',
      unit: (saved && saved.unit) || 'in',
      values: (saved && saved.values) || {},
      overrideSize: null,
      result: null,
    };

    // Ensure valid category for chosen gender
    function ensureCategory() {
      const list = CATEGORY_MAP[state.gender] || CATEGORY_MAP.Women;
      if (!list.some((c) => c.id === state.categoryId)) {
        state.categoryId = list[0].id;
      }
      return list.find((c) => c.id === state.categoryId);
    }

    function render() {
      const catDef = ensureCategory();
      const chart = window.ELAN_DATA.getSizeChart(catDef.chartKey);
      const isKids = state.gender === 'Kids';

      const steps = ['Segment', 'Garment', 'Unit', 'Measure', 'Compare', 'Result'];

      let bodyHtml = '';
      if (state.step === 1) {
        bodyHtml = `
          <div class="fit-step-panel">
            <h2 class="section-heading" style="font-size:1.95rem;">Who are we <em>fitting today?</em></h2>
            <p class="body-lead" style="font-size:0.9rem;">Select a department to load accurate, real sizing tables. Measurements stay 100% private in your browser.</p>
            <div class="fit-option-grid">
              ${['Women', 'Men', 'Kids'].map((g) => `
                <button type="button" class="fit-option-card ${state.gender === g ? 'is-selected' : ''}" data-fit-gender="${g}">
                  <span class="fit-option-card__title">${g}</span>
                  <span class="fit-option-card__sub">${g === 'Kids' ? 'Parent / guardian guided (0–12 yrs)' : g === 'Women' ? 'Dresses, tailoring, denim & footwear' : 'Shirts, suits, denim & footwear'}</span>
                </button>
              `).join('')}
            </div>
            <div class="fit-actions">
              <span></span>
              <button type="button" class="btn btn--primary" data-fit-next>Continue <i data-lucide="arrow-right"></i></button>
            </div>
          </div>
        `;
      } else if (state.step === 2) {
        const list = CATEGORY_MAP[state.gender];
        bodyHtml = `
          <div class="fit-step-panel">
            <h2 class="section-heading" style="font-size:1.95rem;">Choose product <em>category.</em></h2>
            <p class="body-lead" style="font-size:0.9rem;">We only request the measurements that genuinely matter for this garment.</p>
            <div class="fit-option-grid">
              ${list.map((c) => `
                <button type="button" class="fit-option-card ${state.categoryId === c.id ? 'is-selected' : ''}" data-fit-cat="${c.id}">
                  <span class="fit-option-card__title">${c.label}</span>
                  <span class="fit-option-card__sub">Uses: ${c.fields.map((f) => FIELD_META[f].label.replace(' (Optional)', '')).join(', ')}</span>
                </button>
              `).join('')}
            </div>
            <div class="fit-actions">
              <button type="button" class="btn btn--outline" data-fit-prev>Back</button>
              <button type="button" class="btn btn--primary" data-fit-next>Continue <i data-lucide="arrow-right"></i></button>
            </div>
          </div>
        `;
      } else if (state.step === 3) {
        bodyHtml = `
          <div class="fit-step-panel">
            <h2 class="section-heading" style="font-size:1.95rem;">Preferred <em>unit.</em></h2>
            <p class="body-lead" style="font-size:0.9rem;">Switch anytime — entered measurements convert automatically.</p>
            <div class="fit-option-grid fit-option-grid--2">
              <button type="button" class="fit-option-card ${state.unit === 'in' ? 'is-selected' : ''}" data-fit-unit="in">
                <span class="fit-option-card__title">Inches (in)</span>
                <span class="fit-option-card__sub">Common on standard tailoring tapes in India</span>
              </button>
              <button type="button" class="fit-option-card ${state.unit === 'cm' ? 'is-selected' : ''}" data-fit-unit="cm">
                <span class="fit-option-card__title">Centimetres (cm)</span>
                <span class="fit-option-card__sub">Higher precision for footwear &amp; kids sizing</span>
              </button>
            </div>
            <div class="fit-actions">
              <button type="button" class="btn btn--outline" data-fit-prev>Back</button>
              <button type="button" class="btn btn--primary" data-fit-next>Enter Measurements <i data-lucide="arrow-right"></i></button>
            </div>
          </div>
        `;
      } else if (state.step === 4) {
        bodyHtml = `
          <div class="fit-step-panel">
            <h2 class="section-heading" style="font-size:1.95rem;">${isKids ? "Enter child's" : 'Enter your'} <em>measurements.</em></h2>
            <p class="body-lead" style="font-size:0.9rem;">
              ${isKids ? '<strong>Parent / Guardian Flow:</strong> Measure loosely over light cotton clothing with no tight pull. Kids grow quickly—when between sizes, size up for comfort.' : `Measuring for <strong>${catDef.label}</strong> in <strong>${state.unit === 'cm' ? 'centimetres' : 'inches'}</strong>.`}
            </p>
            <div class="form-grid mt-md">
              ${catDef.fields.map((f) => {
                const meta = FIELD_META[f];
                const rawVal = state.values[f] != null
                  ? (state.unit === 'cm' ? (state.values[f] * 2.54).toFixed(1) : Number(state.values[f]).toFixed(1))
                  : '';
                const phMin = state.unit === 'cm' ? (meta.minIn * 2.54).toFixed(0) : meta.minIn;
                const phMax = state.unit === 'cm' ? (meta.maxIn * 2.54).toFixed(0) : meta.maxIn;
                return `
                  <div class="form-field">
                    <label for="fit-${f}">${meta.label} (${state.unit})</label>
                    <input type="number" step="0.1" id="fit-${f}" class="form-input" data-fit-input="${f}" value="${rawVal}" placeholder="e.g. ${phMin}–${phMax}">
                    <span style="font-size:0.72rem; color:var(--text-muted);">${meta.tip}</span>
                  </div>
                `;
              }).join('')}
            </div>
            <p class="field-error" id="fitError" style="margin-top:0.75rem;"></p>
            <div class="fit-actions">
              <button type="button" class="btn btn--outline" data-fit-prev>Back</button>
              <button type="button" class="btn btn--primary" id="fitCompareBtn">Compare Size Chart <i data-lucide="arrow-right"></i></button>
            </div>
          </div>
        `;
      } else if (state.step === 5) {
        const res = state.result || computeRecommendation(catDef.chartKey, state.values);
        bodyHtml = `
          <div class="fit-step-panel">
            <h2 class="section-heading" style="font-size:1.95rem;">Comparing with <em>size chart.</em></h2>
            <p class="body-lead" style="font-size:0.9rem;">${chart.title} — highlighted row shows your closest statistical match.</p>
            <div style="overflow-x:auto; margin-top:1rem;">
              <table class="size-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Equiv.</th>
                    ${chart.fields.map((f) => `<th>${FIELD_META[f].label.replace(' (Optional)', '')}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${chart.rows.map((r) => `
                    <tr class="${res.best && res.best.row.size === r.size ? 'is-recommended-row' : ''}">
                      <td><strong>${r.size}</strong> ${res.best && res.best.row.size === r.size ? '<span class="badge badge--accent" style="margin-left:0.35rem;">Best</span>' : ''}</td>
                      <td>${r.label}</td>
                      ${chart.fields.map((f) => `<td>${formatRange(r[f], state.unit)}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <div class="fit-actions">
              <button type="button" class="btn btn--outline" data-fit-prev>Edit Measurements</button>
              <button type="button" class="btn btn--primary" data-fit-next>View Recommendation <i data-lucide="arrow-right"></i></button>
            </div>
          </div>
        `;
      } else if (state.step === 6) {
        const res = state.result || computeRecommendation(catDef.chartKey, state.values);
        const activeSize = state.overrideSize || res.best.row.size;
        bodyHtml = `
          <div class="fit-step-panel">
            <div class="fit-result-card">
              <span class="eyebrow eyebrow--plain">${res.confidence} · ${state.gender}</span>
              <div class="fit-result-size">${activeSize}</div>
              <p style="font-size:0.94rem; max-width:52ch; margin-inline:auto; color:var(--text-primary);">${res.explanation}</p>
              <p style="font-size:0.74rem; color:var(--text-muted); margin-top:0.5rem;">
                This estimate compares your entries against our published chart and does not guarantee a perfect fit across every fabric drape.
              </p>

              <div class="fit-compare-chips">
                ${res.best.details.map((d) => `
                  <div class="fit-compare-chip">
                    <span class="fit-compare-chip__lbl">${FIELD_META[d.field].label.replace(' (Optional)', '')}</span>
                    <strong>${formatVal(d.value, state.unit)}</strong>
                    <span class="fit-compare-chip__rng">Chart: ${formatRange(d.range, state.unit)} (${d.status === 'match' ? 'Within range' : d.status})</span>
                  </div>
                `).join('')}
              </div>

              <div style="margin-top:1.5rem;">
                <p style="font-size:0.65rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--text-muted); margin-bottom:0.6rem;">Prefer a different size? Override below:</p>
                <div class="filter-sizes" style="justify-content:center;">
                  ${chart.rows.map((r) => `
                    <button type="button" class="size-chip ${activeSize === r.size ? 'is-active' : ''}" data-fit-override="${r.size}">${r.size}</button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="fit-actions" style="flex-wrap:wrap; gap:0.75rem;">
              <button type="button" class="btn btn--outline" id="fitClearBtn">Clear Saved Measurements</button>
              <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
                <button type="button" class="btn btn--outline" data-fit-step="4">Adjust Measurements</button>
                <a href="shop.html?gender=${encodeURIComponent(state.gender)}" class="btn btn--primary">Shop ${state.gender} (${activeSize})</a>
              </div>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="fit-wizard">
          <div class="fit-stepper" aria-label="Fit assistant steps">
            ${steps.map((lbl, idx) => `
              <button type="button" class="fit-step ${state.step === idx + 1 ? 'is-active' : ''} ${state.step > idx + 1 ? 'is-done' : ''}" data-fit-jump="${idx + 1}" ${idx + 1 > state.step && !state.result ? 'disabled' : ''}>
                <span class="fit-step__num">${idx + 1}</span>
                <span class="fit-step__label">${lbl}</span>
              </button>
            `).join('')}
          </div>
          ${bodyHtml}
          <div class="fit-privacy-note">
            <i data-lucide="shield-check" style="width:15px;height:15px;color:var(--accent);flex-shrink:0;"></i>
            <span>Privacy first: Measurements are never required to browse, no photos are requested, and entries remain strictly inside your browser's local storage.</span>
          </div>
        </div>
      `;

      if (window.lucide) lucide.createIcons({ nodes: [container] });
      bindEvents();
    }

    function bindEvents() {
      container.querySelectorAll('[data-fit-gender]').forEach((b) =>
        b.addEventListener('click', () => { state.gender = b.dataset.fitGender; ensureCategory(); render(); })
      );
      container.querySelectorAll('[data-fit-cat]').forEach((b) =>
        b.addEventListener('click', () => { state.categoryId = b.dataset.fitCat; render(); })
      );
      container.querySelectorAll('[data-fit-unit]').forEach((b) =>
        b.addEventListener('click', () => { state.unit = b.dataset.fitUnit; render(); })
      );
      container.querySelectorAll('[data-fit-next]').forEach((b) =>
        b.addEventListener('click', () => { state.step = Math.min(6, state.step + 1); render(); })
      );
      container.querySelectorAll('[data-fit-prev]').forEach((b) =>
        b.addEventListener('click', () => { state.step = Math.max(1, state.step - 1); render(); })
      );
      container.querySelectorAll('[data-fit-step]').forEach((b) =>
        b.addEventListener('click', () => { state.step = Number(b.dataset.fitStep); render(); })
      );
      container.querySelectorAll('[data-fit-jump]').forEach((b) =>
        b.addEventListener('click', () => {
          const target = Number(b.dataset.fitJump);
          if (target <= state.step || state.result) { state.step = target; render(); }
        })
      );
      container.querySelectorAll('[data-fit-input]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const valIn = toInches(inp.value, state.unit);
          if (valIn) state.values[inp.dataset.fitInput] = valIn;
          else delete state.values[inp.dataset.fitInput];
        });
      });

      const cmpBtn = container.querySelector('#fitCompareBtn');
      if (cmpBtn) {
        cmpBtn.addEventListener('click', () => {
          const catDef = ensureCategory();
          const res = computeRecommendation(catDef.chartKey, state.values);
          if (res.error) {
            const errEl = container.querySelector('#fitError');
            if (errEl) errEl.textContent = res.error;
            return;
          }
          state.result = res;
          state.overrideSize = null;
          saveFit({ gender: state.gender, categoryId: state.categoryId, unit: state.unit, values: state.values, recommendedSize: res.best.row.size });
          state.step = 5;
          render();
        });
      }

      container.querySelectorAll('[data-fit-override]').forEach((b) =>
        b.addEventListener('click', () => {
          state.overrideSize = b.dataset.fitOverride;
          if (options.onApplySize) options.onApplySize(state.overrideSize);
          render();
        })
      );

      const clearBtn = container.querySelector('#fitClearBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          clearFit();
          state.values = {};
          state.result = null;
          state.overrideSize = null;
          state.step = 1;
          if (window.ELAN) window.ELAN.showToast('Cleared saved fit measurements');
          render();
        });
      }
    }

    render();
  }

  window.ELAN_FIT = {
    CATEGORY_MAP,
    FIELD_META,
    computeRecommendation,
    loadFit,
    clearFit,
    mountWizard,
  };
})();
