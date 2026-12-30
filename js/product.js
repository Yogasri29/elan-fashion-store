/* ============================================================
   ÉLAN — Myntra-Grade Multi-Angle Product Detail Page
   • Multi-angle labeled gallery (Front, Fit Close-Up, Detail, Silhouette, Look)
   • Desktop hover-zoom lens + Click-to-open Fullscreen Zoom Lightbox
   • Ratings pill, Model stats, Colour preview & Live Size Measurement Hint
   • Indian Pincode Delivery Estimator & COD check
   • Best Offers / Coupons with 1-click Copy & Apply
   • Structured 2-column Specifications Grid
   • Customer Ratings Breakdown, Fit Meter & Write-a-Review (LocalStorage)
   • Complete The Look bundle + Budget Swap + View Similar + Sticky Mobile Bar
   ============================================================ */

(function () {
  function initPDP() {
    const root = document.getElementById('pdpRoot');
    if (!root || !window.ELAN_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = window.ELAN_DATA.getProductById(id) || window.ELAN_DATA.PRODUCTS[0];
    const fmt = window.ELAN_DATA.formatINR;
    const chart = window.ELAN_DATA.getSizeChart(product.sizeChartKey);
    const M = window.ELAN_MYNTRA;

    document.title = `${product.name} — ÉLAN`;

    const crumbCat = document.getElementById('pdpCrumbCat');
    const crumbName = document.getElementById('pdpCrumbName');
    if (crumbCat) {
      crumbCat.textContent = `${product.gender} · ${product.category}`;
      crumbCat.href = `shop.html?gender=${encodeURIComponent(product.gender)}&category=${encodeURIComponent(product.category)}`;
    }
    if (crumbName) crumbName.textContent = product.name;

    if (window.ELAN_WISHLIST) window.ELAN_WISHLIST.trackRecent(product.id);

    const angles = M ? M.getProductAngles(product) : product.images.map((src, i) => ({ src, label: `View ${i + 1}`, desc: '', index: i }));
    const reviewData = M ? M.getProductReviewData(product) : null;
    const specs = M ? M.getProductSpecs(product) : [];
    const modelStats = M ? M.getModelStats(product) : '';
    const savedPin = M ? M.getSavedPincode() : '';

    let selectedColor = product.colors[0].name;
    let selectedSize = product.sizes.length === 1 ? product.sizes[0] : '';
    let activeAngleIdx = 0;
    let qty = 1;
    const wished = window.ELAN_WISHLIST ? window.ELAN_WISHLIST.has(product.id) : false;

    const getSizeTip = (sz) => {
      if (!sz || !chart || !chart.rows) return '';
      const row = chart.rows.find((r) => r.size === sz);
      if (!row || !chart.fields || !chart.fields.length) return row ? `${row.label}` : '';
      return chart.fields
        .map((f) => (row[f] ? `${f.charAt(0).toUpperCase() + f.slice(1)}: <strong>${row[f][0]}–${row[f][1]} in</strong>` : ''))
        .filter(Boolean)
        .join(' · ');
    };

    const chartTableHtml = chart.fields && chart.fields.length
      ? `<div style="overflow-x:auto;"><table class="size-table" style="margin-top:0.5rem;">
          <thead><tr><th>Size</th><th>Equiv.</th>${chart.fields.map((f) => `<th>${f.toUpperCase()} (in)</th>`).join('')}</tr></thead>
          <tbody>
            ${chart.rows.map((r) => `<tr><td><strong>${r.size}</strong></td><td>${r.label}</td>${chart.fields.map((f) => `<td>${r[f] ? `${r[f][0]}–${r[f][1]}` : '—'}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table></div>`
      : `<p>${chart.rows[0].label}</p>`;

    root.innerHTML = `
      <div class="pdp-grid pdp-grid--myntra">
        <!-- LEFT: MULTI-ANGLE MYNTRA-GRADE GALLERY -->
        <div class="pdp-visuals">
          <!-- Main Interactive Stage with Hover-Zoom & Angle Switcher -->
          <div class="pdp-stage-wrap">
            <div class="pdp-main-img pdp-zoom-box" id="pdpZoomBox" title="Hover to zoom · Click for fullscreen gallery">
              <img src="${angles[0].src}" alt="${product.name} — ${angles[0].label}" id="pdpMainImage">
              <span class="pdp-angle-badge" id="pdpAngleBadge">01 · ${angles[0].label}</span>
              <button type="button" class="pdp-expand-btn" id="pdpExpandBtn" aria-label="Open fullscreen gallery">
                <i data-lucide="maximize-2"></i> Full Gallery
              </button>
              <button type="button" class="pdp-stage-nav pdp-stage-nav--prev" id="pdpPrevAngle" aria-label="Previous angle"><i data-lucide="chevron-left"></i></button>
              <button type="button" class="pdp-stage-nav pdp-stage-nav--next" id="pdpNextAngle" aria-label="Next angle"><i data-lucide="chevron-right"></i></button>
            </div>
            ${modelStats ? `<div class="pdp-model-bar"><i data-lucide="info"></i><span>${modelStats}</span></div>` : ''}
          </div>

          <!-- Labeled Multi-Angle Grid (See how it looks from every angle at once!) -->
          <div class="pdp-angles-grid" aria-label="All product angles">
            ${angles.map((a, i) => `
              <button type="button" class="pdp-angle-tile ${i === 0 ? 'is-active' : ''}" data-pdp-angle="${i}">
                <div class="pdp-angle-tile__media">
                  <img src="${a.src}" alt="${product.name} — ${a.label}" loading="lazy">
                </div>
                <div class="pdp-angle-tile__meta">
                  <strong>0${i + 1} · ${a.label}</strong>
                  <span>${a.desc}</span>
                </div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- RIGHT: PRODUCT DETAILS, OFFERS, PINCODE & SPECS -->
        <div class="pdp-info">
          <div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
              <span class="eyebrow">${product.brand} · ${product.gender} · ${product.category}</span>
              <div style="display:flex; gap:0.4rem;">
                <button type="button" class="pdp-mini-action" id="pdpShareBtn" aria-label="Share product"><i data-lucide="share-2"></i></button>
                <button type="button" class="pdp-mini-action" id="pdpViewSimilarBtn" aria-label="View similar styles"><i data-lucide="layers"></i> Similar</button>
              </div>
            </div>
            <h1 class="pdp-title" style="margin-top:0.6rem;">${product.name}</h1>

            ${reviewData ? `
              <button type="button" class="pdp-rating-pill" id="jumpToReviews">
                <span class="pdp-rating-pill__score">${reviewData.rating} <i data-lucide="star"></i></span>
                <span class="pdp-rating-pill__sep">|</span>
                <span>${reviewData.count} Verified Demo Ratings</span>
              </button>
            ` : ''}
          </div>

          <div class="pdp-price">
            <span style="font-size:1.5rem;">${fmt(product.price)}</span>
            ${product.compareAt ? `<span class="product-card__compare" style="font-size:1.05rem;">MRP ${fmt(product.compareAt)}</span><span class="badge badge--accent">${product.discount}% OFF</span>` : ''}
            <span class="pdp-price__tax">Inclusive of all taxes</span>
          </div>

          <p class="pdp-desc">${product.description}</p>

          <!-- Colour Selection with live label -->
          <div>
            <div class="pdp-label-row">
              <strong>Select Colour</strong>
              <span id="pdpColorName">${selectedColor}</span>
            </div>
            <div class="filter-colors">
              ${product.colors.map((c, i) => `
                <button type="button" class="color-chip color-chip--lg ${i === 0 ? 'is-active' : ''}" style="background-color:${c.hex};" data-pdp-color="${c.name}" title="${c.name}" aria-label="Select colour ${c.name}"></button>
              `).join('')}
            </div>
          </div>

          <!-- Size Selector + Live Measurement Tooltip -->
          <div>
            <div class="pdp-label-row">
              <strong>Select Size</strong>
              <a href="fit-finder.html?gender=${encodeURIComponent(product.gender === 'Unisex' ? 'Women' : product.gender)}&chart=${encodeURIComponent(product.sizeChartKey)}" style="text-decoration:underline; font-size:0.65rem; letter-spacing:0.12em; display:inline-flex; align-items:center; gap:0.3rem;">
                <i data-lucide="ruler" style="width:12px;height:12px;"></i> Find Your Perfect Fit
              </a>
            </div>
            <div class="filter-sizes">
              ${product.sizes.map((s) => `
                <button type="button" class="size-chip size-chip--pdp ${selectedSize === s ? 'is-active' : ''}" data-pdp-size="${s}">${s}</button>
              `).join('')}
            </div>
            <p class="pdp-size-measure-hint" id="pdpSizeMeasureHint">${selectedSize ? `Size <strong>${selectedSize}</strong> · ${getSizeTip(selectedSize)}` : 'Select a size to view actual garment measurements.'}</p>
            <p class="pdp-size-error" id="pdpSizeError">Please select your size before adding to bag.</p>
          </div>

          <!-- Actions -->
          <div class="pdp-actions">
            <div class="qty-control" aria-label="Quantity selector">
              <button type="button" id="pdpQtyDec" aria-label="Decrease quantity">−</button>
              <span id="pdpQtyVal">1</span>
              <button type="button" id="pdpQtyInc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn--primary" id="pdpAddBtn"><i data-lucide="shopping-bag"></i> Add to Bag</button>
            <button type="button" class="pdp-wish-btn ${wished ? 'is-active' : ''}" data-wishlist-toggle="${product.id}" aria-pressed="${wished}" aria-label="Save to wishlist">
              <i data-lucide="heart"></i>
            </button>
          </div>

          <!-- Delivery Pincode Checker (Myntra Signature Feature) -->
          <div class="pdp-pincode-box">
            <div class="pdp-label-row" style="margin-bottom:0.5rem;">
              <strong style="display:inline-flex; align-items:center; gap:0.4rem;"><i data-lucide="truck" style="width:14px;height:14px;color:var(--accent);"></i> Delivery Options</strong>
              <span style="color:${product.stockStatus === 'In Stock' ? 'var(--success)' : 'var(--accent-dark)'};">${product.stockStatus}</span>
            </div>
            <form class="pdp-pincode-form" id="pdpPincodeForm" novalidate>
              <input type="text" id="pdpPincodeInput" maxlength="6" inputmode="numeric" placeholder="Enter 6-digit PIN code" value="${savedPin}" aria-label="Delivery PIN code">
              <button type="submit">Check</button>
            </form>
            <div id="pdpPincodeResult" class="pdp-pincode-result"></div>
          </div>

          <!-- Best Offers & Coupons (Myntra Signature Feature) -->
          ${M ? `
            <div class="pdp-offers-box">
              <div class="pdp-label-row" style="margin-bottom:0.65rem;">
                <strong style="display:inline-flex; align-items:center; gap:0.4rem;"><i data-lucide="tag" style="width:14px;height:14px;color:var(--accent);"></i> Best Offers For You</strong>
                <span>Apply in bag or below</span>
              </div>
              <div class="pdp-offers-list">
                ${M.COUPONS.map((c) => `
                  <div class="pdp-offer-item">
                    <div>
                      <p class="pdp-offer-title">${c.title} · <span class="pdp-coupon-code">${c.code}</span></p>
                      <p class="pdp-offer-desc">${c.desc}</p>
                    </div>
                    <div style="display:flex; gap:0.4rem;">
                      <button type="button" class="btn btn--outline btn--sm" data-copy-coupon="${c.code}" style="padding:0.35rem 0.65rem; font-size:0.58rem;">Copy</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Structured Specifications Table -->
          <div class="pdp-specs-box">
            <h2 class="pdp-specs-title">Product Specifications</h2>
            <div class="pdp-specs-grid">
              ${specs.map((sp) => `
                <div class="pdp-spec-row">
                  <span class="pdp-spec-label">${sp.label}</span>
                  <span class="pdp-spec-value">${sp.value}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Accordions -->
          <div class="accordion">
            <div class="accordion__item is-open">
              <button type="button" class="accordion__trigger" aria-expanded="true"><span>Highlights &amp; Construction</span><i data-lucide="plus"></i></button>
              <div class="accordion__panel"><div class="accordion__content"><div class="accordion__content-inner"><ul>${product.details.map((d) => `<li>${d}</li>`).join('')}</ul></div></div></div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false"><span>Actual Size Chart (Inches)</span><i data-lucide="plus"></i></button>
              <div class="accordion__panel"><div class="accordion__content"><div class="accordion__content-inner">${chartTableHtml}</div></div></div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false"><span>Shipping, Exchange &amp; Return Policy</span><i data-lucide="plus"></i></button>
              <div class="accordion__panel"><div class="accordion__content"><div class="accordion__content-inner"><p>Dispatched within 24 hours from our Mumbai atelier. Enjoy complimentary express shipping on orders above ₹1,999 (₹149 standard below). Unworn items with original tags qualify for hassle-free 14-day exchanges &amp; doorstep returns.</p></div></div></div>
            </div>
          </div>
        </div>
      </div>

      <!-- RATINGS, FIT FEEDBACK & VERIFIED REVIEWS SECTION -->
      ${reviewData ? `
        <section class="pdp-reviews-section" id="pdpReviewsSection">
          <div class="section-header" style="margin-bottom:2rem;">
            <div class="section-header__left">
              <span class="eyebrow">Community Voice</span>
              <h2 class="section-heading" style="font-size:clamp(1.85rem,3vw,2.5rem);">RATINGS &amp; <em>REVIEWS.</em></h2>
            </div>
            <button type="button" class="btn btn--outline btn--sm" id="toggleReviewFormBtn">Write a Review</button>
          </div>

          <div class="reviews-overview">
            <div class="reviews-score-card">
              <div class="reviews-big-score">${reviewData.rating} <span>★</span></div>
              <p class="reviews-sub">${reviewData.count} demo verified buyers</p>
              <div class="reviews-bars">
                ${reviewData.breakdown.map((b) => `
                  <div class="rev-bar-row">
                    <span>${b.stars}★</span>
                    <div class="rev-bar-track"><div class="rev-bar-fill" style="width:${b.pct}%;"></div></div>
                    <span>${b.pct}%</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="reviews-fit-card">
              <h3 class="pdp-specs-title" style="margin-bottom:0.85rem;">What Customers Say About Fit</h3>
              <div class="fit-meter-row">
                <span>Runs Small</span>
                <div class="rev-bar-track"><div class="rev-bar-fill" style="width:${reviewData.fit.runsSmall}%;"></div></div>
                <strong>${reviewData.fit.runsSmall}%</strong>
              </div>
              <div class="fit-meter-row is-primary">
                <span>True to Size</span>
                <div class="rev-bar-track"><div class="rev-bar-fill" style="width:${reviewData.fit.trueFit}%;"></div></div>
                <strong>${reviewData.fit.trueFit}%</strong>
              </div>
              <div class="fit-meter-row">
                <span>Runs Large</span>
                <div class="rev-bar-track"><div class="rev-bar-fill" style="width:${reviewData.fit.runsLarge}%;"></div></div>
                <strong>${reviewData.fit.runsLarge}%</strong>
              </div>
              <p style="font-size:0.74rem; color:var(--text-muted); margin-top:1rem;">Demo ratings displayed for portfolio showcase. Your submitted reviews persist locally in this browser.</p>
            </div>
          </div>

          <form id="writeReviewForm" class="write-review-form" style="display:none;">
            <h3 style="font-family:var(--font-serif); font-size:1.45rem; font-weight:400;">Share your experience</h3>
            <div class="form-grid mt-sm">
              <div class="form-field">
                <label for="revName">Your Name *</label>
                <input id="revName" type="text" class="form-input" placeholder="e.g. Riya S." required>
              </div>
              <div class="form-field">
                <label for="revRating">Rating</label>
                <select id="revRating" class="form-select">
                  <option value="5">5 ★ — Loved it</option>
                  <option value="4">4 ★ — Very good</option>
                  <option value="3">3 ★ — Decent</option>
                  <option value="2">2 ★ — Needs improvement</option>
                  <option value="1">1 ★ — Poor</option>
                </select>
              </div>
              <div class="form-field">
                <label for="revFit">How did it fit?</label>
                <select id="revFit" class="form-select">
                  <option value="True to size">True to size</option>
                  <option value="Runs small">Runs slightly small</option>
                  <option value="Runs large">Runs slightly relaxed</option>
                </select>
              </div>
              <div class="form-field">
                <label for="revSize">Size Purchased</label>
                <select id="revSize" class="form-select">${product.sizes.map((s) => `<option value="${s}">${s}</option>`).join('')}</select>
              </div>
              <div class="form-field form-field--full">
                <label for="revTitle">Headline *</label>
                <input id="revTitle" type="text" class="form-input" placeholder="e.g. Gorgeous drape and fabric feel" required>
              </div>
              <div class="form-field form-field--full">
                <label for="revComment">Your Review *</label>
                <textarea id="revComment" rows="3" class="form-textarea" placeholder="Tell others about the fit, fabric & finish..." required></textarea>
              </div>
            </div>
            <button type="submit" class="btn btn--primary btn--sm mt-sm">Submit Review</button>
          </form>

          <div class="reviews-list" id="reviewsList">
            ${renderReviewCards(reviewData.reviews)}
          </div>
        </section>
      ` : ''}

      <!-- Sticky Mobile Bottom Buy Bar -->
      <div class="pdp-sticky-bar" aria-label="Quick purchase bar">
        <button type="button" class="pdp-wish-btn ${wished ? 'is-active' : ''}" data-wishlist-toggle="${product.id}" aria-label="Save to wishlist"><i data-lucide="heart"></i></button>
        <button type="button" class="btn btn--primary" id="pdpStickyAddBtn" style="flex:1;">Add to Bag — ${fmt(product.price)}</button>
      </div>
    `;

    function renderReviewCards(list) {
      return list.map((r) => `
        <article class="review-card">
          <div class="review-card__top">
            <span class="review-stars">${r.rating} ★</span>
            <strong>${r.title}</strong>
          </div>
          <p class="review-card__body">${r.comment}</p>
          <p class="review-card__meta">
            <span>${r.author}${r.city ? ' · ' + r.city : ''}</span>
            <span>Size: ${r.sizeBought || '—'} · Fit: ${r.fit}</span>
            <span>${r.date}</span>
          </p>
        </article>
      `).join('');
    }

    if (window.lucide) lucide.createIcons({ nodes: [root] });

    /* ---------- Multi-Angle Switching + Hover Zoom + Lightbox ---------- */
    const mainImg = document.getElementById('pdpMainImage');
    const zoomBox = document.getElementById('pdpZoomBox');
    const badgeEl = document.getElementById('pdpAngleBadge');

    function setAngle(idx) {
      activeAngleIdx = (idx + angles.length) % angles.length;
      const cur = angles[activeAngleIdx];
      if (mainImg) {
        mainImg.style.opacity = '0.25';
        setTimeout(() => {
          mainImg.src = cur.src;
          mainImg.alt = `${product.name} — ${cur.label}`;
          mainImg.style.opacity = '1';
        }, 110);
      }
      if (badgeEl) badgeEl.textContent = `0${activeAngleIdx + 1} · ${cur.label}`;
      root.querySelectorAll('[data-pdp-angle]').forEach((t) => {
        t.classList.toggle('is-active', Number(t.dataset.pdpAngle) === activeAngleIdx);
      });
    }

    root.querySelectorAll('[data-pdp-angle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setAngle(Number(btn.dataset.pdpAngle));
        if (window.innerWidth > 768) {
          zoomBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    document.getElementById('pdpPrevAngle').addEventListener('click', (e) => { e.stopPropagation(); setAngle(activeAngleIdx - 1); });
    document.getElementById('pdpNextAngle').addEventListener('click', (e) => { e.stopPropagation(); setAngle(activeAngleIdx + 1); });
    document.getElementById('pdpExpandBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      if (M) M.openLightbox(angles, activeAngleIdx, product.name);
    });
    mainImg.addEventListener('click', () => {
      if (M) M.openLightbox(angles, activeAngleIdx, product.name);
    });

    // Smooth cursor-tracking magnification on desktop hover
    if (zoomBox && mainImg && window.matchMedia('(hover: hover)').matches) {
      zoomBox.addEventListener('mousemove', (e) => {
        const rect = zoomBox.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImg.style.transformOrigin = `${x}% ${y}%`;
        zoomBox.classList.add('is-zooming');
      });
      zoomBox.addEventListener('mouseleave', () => {
        zoomBox.classList.remove('is-zooming');
        mainImg.style.transformOrigin = 'center center';
      });
    }

    // Colorway switch
    root.querySelectorAll('[data-pdp-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('[data-pdp-color]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedColor = btn.dataset.pdpColor;
        document.getElementById('pdpColorName').textContent = selectedColor;
        if (window.ELAN) window.ELAN.showToast(`Selected colour: ${selectedColor}`);
      });
    });

    // Size selection + live garment measurements hint
    const hintEl = document.getElementById('pdpSizeMeasureHint');
    root.querySelectorAll('[data-pdp-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('[data-pdp-size]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedSize = btn.dataset.pdpSize;
        document.getElementById('pdpSizeError').classList.remove('is-visible');
        if (hintEl) hintEl.innerHTML = `Size <strong>${selectedSize}</strong> · ${getSizeTip(selectedSize)}`;
      });
    });

    // Quantity
    const qtyVal = document.getElementById('pdpQtyVal');
    document.getElementById('pdpQtyDec').addEventListener('click', () => { qty = Math.max(1, qty - 1); qtyVal.textContent = qty; });
    document.getElementById('pdpQtyInc').addEventListener('click', () => { qty = Math.min(10, qty + 1); qtyVal.textContent = qty; });

    function handleAdd() {
      if (!selectedSize) {
        document.getElementById('pdpSizeError').classList.add('is-visible');
        window.ELAN.showToast('Please select a size first', 'warn');
        document.querySelector('[data-pdp-size]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      window.ELAN_CART.addItem(product.id, selectedSize, selectedColor, qty, true);
    }
    document.getElementById('pdpAddBtn').addEventListener('click', handleAdd);
    const stickyAdd = document.getElementById('pdpStickyAddBtn');
    if (stickyAdd) stickyAdd.addEventListener('click', handleAdd);

    // Share & View Similar
    document.getElementById('pdpViewSimilarBtn').addEventListener('click', () => M && M.openSimilarDrawer(product.id));
    document.getElementById('pdpShareBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        window.ELAN.showToast('Product link copied to clipboard');
      } catch {
        window.ELAN.showToast('Copy the URL from your address bar to share');
      }
    });

    const jumpRev = document.getElementById('jumpToReviews');
    if (jumpRev) jumpRev.addEventListener('click', () => document.getElementById('pdpReviewsSection')?.scrollIntoView({ behavior: 'smooth' }));

    // Pincode Checker
    const pinForm = document.getElementById('pdpPincodeForm');
    const pinInput = document.getElementById('pdpPincodeInput');
    const pinResult = document.getElementById('pdpPincodeResult');
    function runPinCheck(val) {
      if (!M || !pinResult) return;
      const res = M.checkPincode(val);
      if (!res.ok) {
        pinResult.innerHTML = `<p style="color:var(--danger); font-size:0.78rem;">${res.message}</p>`;
        return;
      }
      pinResult.innerHTML = `
        <div class="pin-ok">
          <p><strong>${res.etaText}</strong> ${res.express ? '<span class="badge badge--accent" style="margin-left:0.35rem;">Express</span>' : ''}</p>
          <p>Delivering to <strong>${res.pin}</strong> (${res.zoneLabel})</p>
          <p>Pay on delivery available · Easy 14-day return &amp; exchange</p>
        </div>
      `;
    }
    if (pinForm) {
      pinForm.addEventListener('submit', (e) => { e.preventDefault(); runPinCheck(pinInput.value); });
      if (savedPin) runPinCheck(savedPin);
    }

    // Copy coupon buttons
    root.querySelectorAll('[data-copy-coupon]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.copyCoupon;
        try { await navigator.clipboard.writeText(code); } catch {}
        window.ELAN.showToast(`Coupon "${code}" copied — apply it in your bag!`);
      });
    });

    // Write a Review
    const toggleRevBtn = document.getElementById('toggleReviewFormBtn');
    const revForm = document.getElementById('writeReviewForm');
    if (toggleRevBtn && revForm) {
      toggleRevBtn.addEventListener('click', () => {
        const open = revForm.style.display === 'none';
        revForm.style.display = open ? 'block' : 'none';
        toggleRevBtn.textContent = open ? 'Cancel' : 'Write a Review';
      });
      revForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('revName').value.trim();
        const title = document.getElementById('revTitle').value.trim();
        const comment = document.getElementById('revComment').value.trim();
        if (!name || !title || !comment) {
          window.ELAN.showToast('Please complete all review fields', 'warn');
          return;
        }
        const newRev = {
          author: name,
          city: 'India',
          rating: Number(document.getElementById('revRating').value),
          fit: document.getElementById('revFit').value,
          sizeBought: document.getElementById('revSize').value,
          date: 'Just now (Local Demo)',
          title,
          comment,
        };
        if (M) M.saveUserReview(product.id, newRev);
        const updated = M.getProductReviewData(product);
        document.getElementById('reviewsList').innerHTML = renderReviewCards(updated.reviews);
        revForm.reset();
        revForm.style.display = 'none';
        toggleRevBtn.textContent = 'Write a Review';
        window.ELAN.showToast('Thank you! Your review has been added.');
      });
    }

    window.ELAN.bindProductCardEvents(root);
    root.querySelectorAll('.accordion__trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion__item');
        const open = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(open));
      });
    });

    // Complete Your Look Bundle
    const completeEl = document.getElementById('completeLookGrid');
    const bundleWrap = document.getElementById('completeLookBundleBar');
    const swapBtn = document.getElementById('toggleBudgetLookBtn');
    if (completeEl && window.ELAN_RECO) {
      const { primary, budgetSwap } = window.ELAN_RECO.getCompleteLookWithAlternatives(product);
      let useBudget = false;
      let checked = new Set(primary.map((p) => p.id));

      function renderLook() {
        const list = useBudget ? budgetSwap : primary;
        checked = new Set(list.map((p) => p.id));
        window.ELAN.renderProductCards(completeEl, list);
        completeEl.classList.add('is-visible');

        completeEl.querySelectorAll('.product-card').forEach((card) => {
          const pid = card.dataset.productId;
          const lbl = document.createElement('label');
          lbl.className = 'look-bundle-check';
          lbl.innerHTML = `<input type="checkbox" data-bundle-check="${pid}" checked> Include in look`;
          card.querySelector('.product-card__info').appendChild(lbl);
        });

        function updateTotal() {
          const selected = list.filter((p) => checked.has(p.id));
          const sum = selected.reduce((s, x) => s + x.price, 0);
          if (bundleWrap) {
            bundleWrap.innerHTML = `
              <div>
                <p style="font-size:0.65rem; letter-spacing:0.18em; text-transform:uppercase; color:var(--text-muted);">${useBudget ? 'Budget-Friendly Combination' : 'Curated Look Combination'}</p>
                <p style="font-family:var(--font-serif); font-size:1.7rem; line-height:1.1; margin-top:0.2rem;">${selected.length} ${selected.length === 1 ? 'piece' : 'pieces'} · <strong>${fmt(sum)}</strong></p>
              </div>
              <button type="button" class="btn btn--primary" id="addSelectedLookBtn" ${selected.length === 0 ? 'disabled' : ''}>Add Selected to Bag</button>
            `;
            const addBtn = bundleWrap.querySelector('#addSelectedLookBtn');
            if (addBtn) {
              addBtn.addEventListener('click', () => {
                selected.forEach((p, idx) => window.ELAN_CART.addItem(p.id, p.sizes[0], p.colors[0].name, 1, idx === selected.length - 1));
              });
            }
          }
        }

        completeEl.querySelectorAll('[data-bundle-check]').forEach((cb) => {
          cb.addEventListener('change', () => {
            if (cb.checked) checked.add(cb.dataset.bundleCheck);
            else checked.delete(cb.dataset.bundleCheck);
            updateTotal();
          });
        });

        updateTotal();
        if (swapBtn) swapBtn.textContent = useBudget ? 'Show Original Curated Look' : 'Show Budget-Friendly Alternatives';
      }

      if (swapBtn) swapBtn.addEventListener('click', () => { useBudget = !useBudget; renderLook(); });
      renderLook();
    }

    // Similar Products
    const simEl = document.getElementById('similarProductsGrid');
    if (simEl && window.ELAN_RECO) {
      window.ELAN.renderProductCards(simEl, window.ELAN_RECO.getSimilarProducts(product, 4));
      simEl.classList.add('is-visible');
    }

    // Affordable Alternatives
    const affSec = document.getElementById('affordableAltSection');
    const affEl = document.getElementById('affordableAltGrid');
    if (affSec && affEl && window.ELAN_RECO) {
      const alts = window.ELAN_RECO.getAffordableAlternatives(product, 4);
      if (alts.length > 0) {
        affSec.style.display = 'block';
        window.ELAN.renderProductCards(affEl, alts);
      } else {
        affSec.style.display = 'none';
      }
    }

    // Recently Viewed
    const recentSection = document.getElementById('recentlyViewedSection');
    const recentGrid = document.getElementById('recentlyViewedGrid');
    if (recentSection && recentGrid && window.ELAN_WISHLIST) {
      const recents = window.ELAN_WISHLIST.getRecentProducts(product.id);
      if (recents.length > 0) {
        recentSection.style.display = 'block';
        window.ELAN.renderProductCards(recentGrid, recents);
      } else {
        recentSection.style.display = 'none';
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPDP);
  } else {
    initPDP();
  }
})();
