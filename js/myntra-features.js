/* ============================================================
   ÉLAN — Myntra-Class Fashion Features Module
   • Multi-angle gallery metadata (Front, Fit Close-Up, Fabric & Detail,
     Silhouette View, Styled Look)
   • Fullscreen zoomable Gallery Lightbox (keyboard arrows + zoom)
   • Hover-zoom lens on PDP main image
   • Real Ratings, Fit Feedback & Verified Reviews (LocalStorage)
   • Best Offers & Coupon Engine (live discount in Bag/Cart/Checkout)
   • Indian Pincode Delivery & COD Estimator
   • Product Specifications Table & Model Stats
   • "View Similar" Slide-Over Drawer
   ============================================================ */

(function () {
  const COUPON_KEY = 'elan_applied_coupon_v1';
  const REVIEWS_KEY = 'elan_user_reviews_v1';
  const PIN_KEY = 'elan_saved_pincode_v1';

  /* ---------- Coupons & Offers ---------- */
  const COUPONS = [
    {
      code: 'FIRST200',
      title: 'Flat ₹200 Off',
      desc: 'Applicable on orders above ₹999. Ideal for first-time ÉLAN shoppers.',
      minOrder: 999,
      type: 'flat',
      value: 200,
    },
    {
      code: 'ELAN10',
      title: 'Extra 10% Off',
      desc: 'Save 10% (up to ₹600) on orders above ₹1,499 across all departments.',
      minOrder: 1499,
      type: 'percent',
      value: 10,
      maxDiscount: 600,
    },
    {
      code: 'BUNDLE15',
      title: 'Flat 15% Off Combos',
      desc: 'Unlock 15% off (up to ₹1,200) on orders above ₹2,999 — perfect for Complete The Look.',
      minOrder: 2999,
      type: 'percent',
      value: 15,
      maxDiscount: 1200,
    },
  ];

  function getAppliedCouponCode() {
    try { return localStorage.getItem(COUPON_KEY) || ''; } catch { return ''; }
  }

  function applyCoupon(rawCode, subtotal) {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) return { ok: false, message: 'Please enter a coupon code.' };
    const coupon = COUPONS.find((c) => c.code === code);
    if (!coupon) return { ok: false, message: `Coupon "${code}" is not valid. Try FIRST200, ELAN10 or BUNDLE15.` };
    if (subtotal < coupon.minOrder) {
      const need = coupon.minOrder - subtotal;
      return { ok: false, message: `Add ₹${need.toLocaleString('en-IN')} more to unlock ${coupon.code} (${coupon.title}).` };
    }
    try { localStorage.setItem(COUPON_KEY, coupon.code); } catch {}
    return { ok: true, coupon, message: `${coupon.code} applied — ${coupon.title}!` };
  }

  function removeCoupon() {
    try { localStorage.removeItem(COUPON_KEY); } catch {}
  }

  function calculateDiscount(subtotal) {
    const code = getAppliedCouponCode();
    if (!code || subtotal <= 0) return { code: '', discount: 0, coupon: null, valid: false };
    const coupon = COUPONS.find((c) => c.code === code);
    if (!coupon || subtotal < coupon.minOrder) {
      return { code, discount: 0, coupon, valid: false };
    }
    let disc = coupon.type === 'flat' ? coupon.value : Math.round((subtotal * coupon.value) / 100);
    if (coupon.maxDiscount) disc = Math.min(disc, coupon.maxDiscount);
    disc = Math.min(disc, subtotal);
    return { code: coupon.code, discount: disc, coupon, valid: true };
  }

  /* ---------- Multi-Angle Gallery Labels ---------- */
  function getProductAngles(product) {
    const labels = [
      { label: 'Front Look', icon: 'user', desc: 'Full frontal view' },
      { label: 'Fit Close-Up', icon: 'scan-eye', desc: 'Collar, shoulder & upper fit' },
      { label: 'Fabric & Detail', icon: 'zoom-in', desc: 'Weave texture & finishing' },
      { label: 'Silhouette View', icon: 'flip-horizontal-2', desc: 'Drape, cut & alternate perspective' },
      { label: 'Styled Look', icon: 'sparkles', desc: 'How it styles in context' },
    ];
    const imgs = (product.images || []).filter(Boolean);
    return imgs.map((src, idx) => ({
      src,
      label: (labels[idx] && labels[idx].label) || `Angle ${idx + 1}`,
      desc: (labels[idx] && labels[idx].desc) || 'Product view',
      index: idx,
    }));
  }

  /* ---------- Deterministic Ratings, Fit Feedback & Reviews ---------- */
  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function loadUserReviews(productId) {
    try {
      const all = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
      return Array.isArray(all[productId]) ? all[productId] : [];
    } catch { return []; }
  }

  function saveUserReview(productId, review) {
    try {
      const all = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
      if (!Array.isArray(all[productId])) all[productId] = [];
      all[productId].unshift(review);
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(all));
    } catch {}
  }

  function getProductReviewData(product) {
    const h = hashStr(product.id);
    const baseRating = Number((4.1 + (h % 8) * 0.1).toFixed(1));
    const baseCount = 85 + (h % 940);
    const userReviews = loadUserReviews(product.id);

    const sampleNames = ['Aisha R.', 'Rhea M.', 'Karan S.', 'Priya K.', 'Neha D.', 'Arjun V.', 'Meera P.', 'Ananya G.'];
    const sampleCities = ['Mumbai', 'Bengaluru', 'New Delhi', 'Pune', 'Hyderabad', 'Jaipur', 'Chennai', 'Kolkata'];
    const fitLabels = ['True to size', 'True to size', 'True to size', 'Slightly relaxed'];

    const sampleReviews = [
      {
        author: sampleNames[h % sampleNames.length],
        city: sampleCities[h % sampleCities.length],
        rating: 5,
        fit: fitLabels[h % fitLabels.length],
        sizeBought: product.sizes[Math.min(1, product.sizes.length - 1)],
        date: 'Verified Demo Review · Nov 2026',
        title: `Elevated ${product.material.toLowerCase()} quality`,
        comment: `Looks just like the close-up detail photos. The drape feels polished and breathable for Indian weather — definitely true to the ÉLAN size chart.`,
      },
      {
        author: sampleNames[(h + 3) % sampleNames.length],
        city: sampleCities[(h + 2) % sampleCities.length],
        rating: 4,
        fit: fitLabels[(h + 1) % fitLabels.length],
        sizeBought: product.sizes[Math.min(2, product.sizes.length - 1)],
        date: 'Verified Demo Review · Oct 2026',
        title: 'Clean finishing & great fit',
        comment: `Finishing around the seams is neat and it pairs effortlessly with neutrals. Checked the Fit Assistant before ordering and it matched well.`,
      },
    ];

    const allReviews = [...userReviews, ...sampleReviews];
    const totalCount = baseCount + userReviews.length;

    // Breakdown bars (sums to ~100%)
    const p5 = 56 + (h % 14);
    const p4 = 22 + (h % 6);
    const p3 = 8;
    const p2 = 3;
    const p1 = Math.max(1, 100 - (p5 + p4 + p3 + p2));

    // Fit meter
    const trueFit = 74 + (h % 12);
    const runsSmall = Math.floor((100 - trueFit) * 0.45);
    const runsLarge = 100 - trueFit - runsSmall;

    return {
      rating: baseRating,
      count: totalCount,
      breakdown: [
        { stars: 5, pct: p5 },
        { stars: 4, pct: p4 },
        { stars: 3, pct: p3 },
        { stars: 2, pct: p2 },
        { stars: 1, pct: p1 },
      ],
      fit: { trueFit, runsSmall, runsLarge },
      reviews: allReviews,
    };
  }

  /* ---------- Indian Pincode Delivery Estimator ---------- */
  function getSavedPincode() {
    try { return localStorage.getItem(PIN_KEY) || ''; } catch { return ''; }
  }

  function checkPincode(rawPin) {
    const pin = (rawPin || '').trim();
    if (!/^[1-9]\d{5}$/.test(pin)) {
      return { ok: false, message: 'Please enter a valid 6-digit Indian PIN code (e.g. 400050).' };
    }
    try { localStorage.setItem(PIN_KEY, pin); } catch {}

    const zone = Number(pin[0]);
    const zoneNames = {
      1: 'Delhi NCR / North India',
      2: 'North India',
      3: 'West India (Gujarat / Rajasthan)',
      4: 'Mumbai / Maharashtra Hub',
      5: 'South India (Bengaluru / Hyderabad)',
      6: 'South India (Chennai / Kerala)',
      7: 'East India (Kolkata)',
      8: 'East India',
      9: 'Armed Forces / Special Zone',
    };
    const daysMin = zone === 4 ? 2 : zone <= 6 ? 3 : 4;
    const daysMax = daysMin + 2;
    const d1 = new Date();
    d1.setDate(d1.getDate() + daysMin);
    const d2 = new Date();
    d2.setDate(d2.getDate() + daysMax);
    const fmtDate = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

    return {
      ok: true,
      pin,
      zoneLabel: zoneNames[zone] || 'India',
      etaText: `Get it between ${fmtDate(d1)} – ${fmtDate(d2)}`,
      express: zone === 4 || zone === 5 || zone === 1,
      cod: true,
    };
  }

  /* ---------- Structured Product Specifications ---------- */
  function getProductSpecs(product) {
    const isFoot = product.category.toLowerCase().includes('footwear');
    const isBag = product.category === 'Handbags' || product.category === 'Bags';
    const isAcc = ['Watches', 'Jewellery', 'Accessories', 'Sunglasses', 'Belts', 'Beauty & Lifestyle'].includes(product.category);

    const specs = [
      { label: 'Brand', value: product.brand },
      { label: 'Department', value: product.gender },
      { label: 'Category', value: `${product.category} / ${product.subcategory}` },
      { label: 'Material / Fabric', value: product.material },
      { label: 'Occasion', value: product.occasion },
      { label: 'Age Group', value: (product.ageGroups || []).slice(0, 4).join(', ') },
    ];

    if (isFoot) {
      specs.push({ label: 'Insole', value: 'Memory-cushioned breathable footbed' });
      specs.push({ label: 'Sole Material', value: 'Anti-skid flexible rubber / resin' });
      specs.push({ label: 'Toe Shape', value: 'Rounded comfort profile' });
      specs.push({ label: 'Care', value: 'Wipe gently with dry soft cloth' });
    } else if (isBag) {
      specs.push({ label: 'Closure', value: 'Concealed magnetic snap / zip' });
      specs.push({ label: 'Compartments', value: 'Main compartment + interior zip pocket' });
      specs.push({ label: 'Strap', value: 'Reinforced everyday carry strap' });
      specs.push({ label: 'Care', value: 'Store in dust bag; wipe dry' });
    } else if (isAcc) {
      specs.push({ label: 'Finish', value: 'Refined anti-tarnish / matte studio finish' });
      specs.push({ label: 'Sizing', value: product.sizes.join(', ') });
      specs.push({ label: 'Gifting', value: 'Delivered in ÉLAN protective pouch / box' });
      specs.push({ label: 'Origin', value: 'Designed in Mumbai, India' });
    } else {
      specs.push({ label: 'Fit Profile', value: product.description.toLowerCase().includes('oversized') ? 'Relaxed / Oversized Fit' : product.description.toLowerCase().includes('slim') ? 'Modern Slim Fit' : 'Regular Tailored Fit' });
      specs.push({ label: 'Pattern', value: product.description.toLowerCase().includes('floral') || product.description.toLowerCase().includes('print') ? 'Artisanal Print' : product.description.toLowerCase().includes('check') ? 'Windowpane Check' : 'Solid Minimalist' });
      specs.push({ label: 'Wash Care', value: product.material.toLowerCase().includes('silk') || product.material.toLowerCase().includes('wool') ? 'Dry clean / Gentle hand wash' : 'Cold machine wash inside out' });
      specs.push({ label: 'Origin', value: 'Crafted in India' });
    }

    return specs;
  }

  function getModelStats(product) {
    if (product.gender === 'Kids') return 'Kids size reference: measured over light cotton wear — size up when between sizes.';
    if (product.gender === 'Men') return "Model is 6'0\" (183 cm) · Chest 39\" · Wearing size M";
    if (['Handbags', 'Bags', 'Watches', 'Jewellery', 'Accessories', 'Sunglasses', 'Beauty & Lifestyle'].includes(product.category)) {
      return 'Standard studio scale preview · Check details for exact dimensions';
    }
    return "Model is 5'8\" (173 cm) · Bust 34\" · Waist 27\" · Wearing size S";
  }

  /* ---------- Fullscreen Zoomable Gallery Lightbox ---------- */
  let lbState = { angles: [], index: 0, zoomed: false };

  function ensureLightbox() {
    if (document.getElementById('galleryLightbox')) return;
    const el = document.createElement('div');
    el.id = 'galleryLightbox';
    el.className = 'lightbox';
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Product image gallery');
    el.innerHTML = `
      <div class="lightbox__backdrop" data-lb-close></div>
      <div class="lightbox__shell">
        <div class="lightbox__topbar">
          <div>
            <span class="lightbox__angle" id="lbAngleLabel">Front Look</span>
            <span class="lightbox__counter" id="lbCounter">1 / 4</span>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="lightbox__icon-btn" id="lbZoomToggle" aria-label="Toggle zoom"><i data-lucide="zoom-in"></i></button>
            <button type="button" class="lightbox__icon-btn" data-lb-close aria-label="Close gallery"><i data-lucide="x"></i></button>
          </div>
        </div>
        <div class="lightbox__stage" id="lbStage">
          <button type="button" class="lightbox__nav lightbox__nav--prev" id="lbPrev" aria-label="Previous angle"><i data-lucide="chevron-left"></i></button>
          <div class="lightbox__img-wrap" id="lbImgWrap">
            <img id="lbImage" src="" alt="Product angle view">
          </div>
          <button type="button" class="lightbox__nav lightbox__nav--next" id="lbNext" aria-label="Next angle"><i data-lucide="chevron-right"></i></button>
        </div>
        <div class="lightbox__thumbs" id="lbThumbs"></div>
      </div>
    `;
    document.body.appendChild(el);
    if (window.lucide) lucide.createIcons({ nodes: [el] });

    el.querySelectorAll('[data-lb-close]').forEach((b) => b.addEventListener('click', closeLightbox));
    el.querySelector('#lbPrev').addEventListener('click', () => stepLightbox(-1));
    el.querySelector('#lbNext').addEventListener('click', () => stepLightbox(1));
    el.querySelector('#lbZoomToggle').addEventListener('click', () => {
      lbState.zoomed = !lbState.zoomed;
      el.querySelector('#lbImgWrap').classList.toggle('is-zoomed', lbState.zoomed);
    });
    el.querySelector('#lbImage').addEventListener('click', () => {
      lbState.zoomed = !lbState.zoomed;
      el.querySelector('#lbImgWrap').classList.toggle('is-zoomed', lbState.zoomed);
    });

    document.addEventListener('keydown', (e) => {
      if (!el.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function openLightbox(angles, startIndex = 0, productName = '') {
    ensureLightbox();
    lbState = { angles, index: startIndex, zoomed: false, productName };
    const el = document.getElementById('galleryLightbox');
    renderLightbox();
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    const el = document.getElementById('galleryLightbox');
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (window.ELAN && window.ELAN.syncBodyLock) window.ELAN.syncBodyLock();
  }

  function stepLightbox(delta) {
    if (!lbState.angles.length) return;
    lbState.index = (lbState.index + delta + lbState.angles.length) % lbState.angles.length;
    lbState.zoomed = false;
    renderLightbox();
  }

  function renderLightbox() {
    const el = document.getElementById('galleryLightbox');
    if (!el) return;
    const cur = lbState.angles[lbState.index];
    el.querySelector('#lbImage').src = cur.src;
    el.querySelector('#lbImage').alt = `${lbState.productName} — ${cur.label}`;
    el.querySelector('#lbAngleLabel').textContent = `${cur.label} — ${cur.desc}`;
    el.querySelector('#lbCounter').textContent = `${lbState.index + 1} / ${lbState.angles.length}`;
    el.querySelector('#lbImgWrap').classList.remove('is-zoomed');

    const thumbs = el.querySelector('#lbThumbs');
    thumbs.innerHTML = lbState.angles
      .map(
        (a, i) => `
        <button type="button" class="lightbox__thumb ${i === lbState.index ? 'is-active' : ''}" data-lb-idx="${i}">
          <img src="${a.src}" alt="${a.label}">
          <span>${a.label}</span>
        </button>`
      )
      .join('');
    thumbs.querySelectorAll('[data-lb-idx]').forEach((btn) =>
      btn.addEventListener('click', () => {
        lbState.index = Number(btn.dataset.lbIdx);
        lbState.zoomed = false;
        renderLightbox();
      })
    );
  }

  /* ---------- Myntra-Style "View Similar" Slide-Over Drawer ---------- */
  function ensureSimilarDrawer() {
    if (document.getElementById('similarDrawer')) return;
    const el = document.createElement('aside');
    el.id = 'similarDrawer';
    el.className = 'drawer';
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('aria-label', 'Similar products');
    el.innerHTML = `
      <div class="drawer__backdrop" data-close-similar></div>
      <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="View Similar">
        <div class="drawer__header">
          <h2 class="drawer__title">Similar <em>Styles</em></h2>
          <button type="button" class="icon-btn" data-close-similar aria-label="Close similar products"><i data-lucide="x"></i></button>
        </div>
        <div class="drawer__body" id="similarDrawerBody"></div>
        <div class="drawer__footer" id="similarDrawerFooter"></div>
      </div>
    `;
    document.body.appendChild(el);
    if (window.lucide) lucide.createIcons({ nodes: [el] });
    el.querySelectorAll('[data-close-similar]').forEach((b) => b.addEventListener('click', closeSimilarDrawer));
  }

  function openSimilarDrawer(productId) {
    ensureSimilarDrawer();
    const p = window.ELAN_DATA.getProductById(productId);
    if (!p) return;
    const body = document.getElementById('similarDrawerBody');
    const footer = document.getElementById('similarDrawerFooter');
    const similar = window.ELAN_RECO ? window.ELAN_RECO.getSimilarProducts(p, 6) : [];
    const fmt = window.ELAN_DATA.formatINR;

    body.innerHTML = `
      <div style="padding-bottom:0.85rem; border-bottom:1px solid var(--border); display:flex; gap:0.85rem; align-items:center;">
        <img src="${p.images[0]}" alt="${p.name}" style="width:52px; aspect-ratio:3/4; object-fit:cover; background:var(--bg-card);">
        <div>
          <p style="font-size:0.62rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--accent);">Matching Similar Pieces For</p>
          <p style="font-size:0.88rem; font-weight:500;">${p.name}</p>
        </div>
      </div>
      <div class="similar-drawer-grid">
        ${similar
          .map(
            (s) => `
          <div class="sim-mini-card">
            <a href="product.html?id=${encodeURIComponent(s.id)}">
              <img src="${s.images[0]}" alt="${s.name}" loading="lazy">
            </a>
            <div style="display:flex; flex-direction:column; gap:0.2rem; padding-top:0.45rem;">
              <span style="font-size:0.58rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--text-muted);">${s.category}</span>
              <a href="product.html?id=${encodeURIComponent(s.id)}" style="font-size:0.78rem; font-weight:500; line-height:1.25;">${s.name}</a>
              <span style="font-size:0.78rem;">${fmt(s.price)} ${s.discount ? `<span style="color:var(--accent-dark); font-size:0.68rem;">(${s.discount}% off)</span>` : ''}</span>
              <button type="button" class="btn btn--outline btn--sm" data-sim-add="${s.id}" style="margin-top:0.35rem; padding:0.4rem 0.6rem; font-size:0.58rem;">Add to Bag</button>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;

    footer.innerHTML = `<a href="shop.html?category=${encodeURIComponent(p.category)}&gender=${encodeURIComponent(p.gender)}" class="btn btn--primary btn--full btn--sm">View All ${p.category}</a>`;

    body.querySelectorAll('[data-sim-add]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const item = window.ELAN_DATA.getProductById(btn.dataset.simAdd);
        if (item) {
          closeSimilarDrawer();
          window.ELAN_CART.addItem(item.id, item.sizes[0], item.colors[0].name, 1, true);
        }
      })
    );

    const el = document.getElementById('similarDrawer');
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    document.body.classList.add('drawer-open');
  }

  function closeSimilarDrawer() {
    const el = document.getElementById('similarDrawer');
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (window.ELAN && window.ELAN.syncBodyLock) window.ELAN.syncBodyLock();
  }

  window.ELAN_MYNTRA = {
    COUPONS,
    getAppliedCouponCode,
    applyCoupon,
    removeCoupon,
    calculateDiscount,
    getProductAngles,
    getProductReviewData,
    saveUserReview,
    getSavedPincode,
    checkPincode,
    getProductSpecs,
    getModelStats,
    openLightbox,
    closeLightbox,
    openSimilarDrawer,
    closeSimilarDrawer,
  };
})();
