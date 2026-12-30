/* ============================================================
   ÉLAN — Shared UI Chrome, Product Card Renderer & Interactions
   Universal Search Overlay, Drawers, Quick View, Shop the Look,
   Fit Assistant Trigger, Homepage Showcase Tabs, Toasts & Reveals
   ============================================================ */

(function () {
  function showToast(message, type = 'success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const icon = type === 'warn' ? 'alert-circle' : 'check';
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'warn' ? 'toast--warn' : ''}`;
    toast.innerHTML = `<i data-lucide="${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    if (window.lucide) lucide.createIcons({ nodes: [toast] });

    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 320);
    }, 3200);
  }

  function syncBodyLock() {
    const anyDrawer = document.querySelector('.drawer.is-open');
    const anyOpen = document.querySelector(
      '.drawer.is-open, .modal.is-open, .search-overlay.is-open, .mobile-menu.is-open, .filters-sidebar.is-open'
    );
    document.body.classList.toggle('no-scroll', Boolean(anyOpen));
    document.body.classList.toggle('drawer-open', Boolean(anyDrawer));
  }

  /* ---------- Build Reusable Global Shell ---------- */
  function injectGlobalOverlays() {
    if (document.getElementById('elanGlobalOverlays')) return;

    const popular = window.ELAN_SEARCH ? window.ELAN_SEARCH.POPULAR_SEARCHES : [];
    const wrap = document.createElement('div');
    wrap.id = 'elanGlobalOverlays';
    wrap.innerHTML = `
      <!-- Mobile Navigation Menu -->
      <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
        <div class="mobile-menu__backdrop" data-close-mobile-menu></div>
        <div class="mobile-menu__panel" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div class="mobile-menu__head">
            <a href="index.html" class="brand-logo">ÉLAN<span class="brand-logo__dot"></span></a>
            <button type="button" class="icon-btn" data-close-mobile-menu aria-label="Close menu">
              <i data-lucide="x"></i>
            </button>
          </div>
          <nav class="mobile-menu__links" aria-label="Mobile navigation">
            <a href="shop.html?sort=newest" class="mobile-menu__link">New Arrivals <i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i></a>
            <a href="shop.html?gender=Women" class="mobile-menu__link">Women <i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i></a>
            <a href="shop.html?gender=Men" class="mobile-menu__link">Men <i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i></a>
            <a href="shop.html?gender=Kids" class="mobile-menu__link">Kids &amp; Baby <i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i></a>
            <a href="shop.html" class="mobile-menu__link">All Collections <i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i></a>
            <a href="fit-finder.html" class="mobile-menu__link">Find Your Fit <i data-lucide="ruler" style="width:18px;height:18px;"></i></a>
            <a href="style-discovery.html" class="mobile-menu__link">Style Discovery <i data-lucide="sparkles" style="width:18px;height:18px;"></i></a>
            <a href="index.html#lookbook" class="mobile-menu__link">Lookbook <i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i></a>
          </nav>
          <div class="mobile-menu__footer">
            <button type="button" class="btn btn--outline btn--full btn--sm" data-open-wishlist>
              <i data-lucide="heart"></i> Saved Wishlist
            </button>
            <button type="button" class="btn btn--primary btn--full btn--sm" data-open-cart>
              <i data-lucide="shopping-bag"></i> View Shopping Bag
            </button>
            <div class="mobile-menu__sublinks">
              <a href="about.html">Our Story</a>
              <a href="contact.html">Contact</a>
              <a href="cart.html">Bag Page</a>
              <a href="checkout.html">Checkout</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Shopping Bag Drawer -->
      <aside class="drawer" id="cartDrawer" aria-hidden="true" aria-label="Shopping Bag">
        <div class="drawer__backdrop" data-close-cart></div>
        <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          <div class="drawer__header">
            <h2 class="drawer__title">Your Bag <span data-drawer-cart-count>(0)</span></h2>
            <button type="button" class="icon-btn" data-close-cart aria-label="Close shopping bag">
              <i data-lucide="x"></i>
            </button>
          </div>
          <div class="shipping-bar" id="cartDrawerShipping"></div>
          <div class="drawer__body" id="cartDrawerBody"></div>
          <div class="drawer__footer" id="cartDrawerFooter"></div>
        </div>
      </aside>

      <!-- Wishlist Drawer -->
      <aside class="drawer" id="wishlistDrawer" aria-hidden="true" aria-label="Saved Wishlist">
        <div class="drawer__backdrop" data-close-wishlist></div>
        <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Saved Wishlist">
          <div class="drawer__header">
            <h2 class="drawer__title">Wishlist <span data-drawer-wishlist-count>(0)</span></h2>
            <button type="button" class="icon-btn" data-close-wishlist aria-label="Close wishlist">
              <i data-lucide="x"></i>
            </button>
          </div>
          <div class="drawer__body" id="wishlistDrawerBody"></div>
          <div class="drawer__footer" id="wishlistDrawerFooter"></div>
        </div>
      </aside>

      <!-- Full-Screen Universal Search Overlay -->
      <div class="search-overlay" id="searchOverlay" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Universal Search">
        <div class="search-overlay__inner">
          <div class="search-overlay__top">
            <span class="eyebrow">Universal Search · All Ages &amp; Budgets</span>
            <button type="button" class="icon-btn" data-close-search aria-label="Close search">
              <i data-lucide="x"></i>
            </button>
          </div>
          <form class="search-overlay__field" id="searchOverlayForm" role="search">
            <i data-lucide="search"></i>
            <input type="search" id="searchOverlayInput" class="search-overlay__input" placeholder="Try: Black shirt under ₹500, Baby clothes, Cotton sarees..." autocomplete="off" aria-label="Search all products">
            <button type="button" class="icon-btn" id="searchClearBtn" aria-label="Clear search" style="display:none;"><i data-lucide="x-circle"></i></button>
            <button type="submit" class="btn btn--primary btn--sm">Search</button>
          </form>
          <div class="search-autocomplete" id="searchAutocomplete"></div>
          <div id="searchRecentWrap"></div>
          <div style="margin-bottom:2rem;">
            <p class="eyebrow eyebrow--plain" style="margin-bottom:0.75rem;">Popular Queries</p>
            <div class="search-suggestions" style="margin-bottom:0;">
              ${popular.map((term) => `<button type="button" class="pill" data-search-term="${term}">${term}</button>`).join('')}
            </div>
          </div>
          <div id="searchResultsContainer"></div>
        </div>
      </div>

      <!-- Quick View Modal -->
      <div class="modal" id="quickViewModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Product quick view">
        <div class="modal__backdrop" data-close-modal="quickViewModal"></div>
        <div class="modal__dialog">
          <button type="button" class="modal__close" data-close-modal="quickViewModal" aria-label="Close quick view">
            <i data-lucide="x"></i>
          </button>
          <div id="quickViewContent"></div>
        </div>
      </div>

      <!-- Shop The Look Modal -->
      <div class="modal" id="shopLookModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Shop the look">
        <div class="modal__backdrop" data-close-modal="shopLookModal"></div>
        <div class="modal__dialog">
          <button type="button" class="modal__close" data-close-modal="shopLookModal" aria-label="Close lookbook modal">
            <i data-lucide="x"></i>
          </button>
          <div id="shopLookContent"></div>
        </div>
      </div>

      <!-- Size Guide / Fit Assistant Modal -->
      <div class="modal" id="sizeGuideModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Size guide">
        <div class="modal__backdrop" data-close-modal="sizeGuideModal"></div>
        <div class="modal__dialog modal__dialog--narrow">
          <button type="button" class="modal__close" data-close-modal="sizeGuideModal" aria-label="Close size guide">
            <i data-lucide="x"></i>
          </button>
          <div class="size-guide-body" id="sizeGuideBody">
            <span class="eyebrow">Atelier Fit Guide</span>
            <h2 class="section-heading" style="margin-top:0.65rem; font-size:2.1rem;">Size <em>Measurements</em></h2>
            <p style="font-size:0.86rem; color:var(--text-muted); margin-top:0.5rem;">
              Real body measurements in inches. Launch our interactive wizard for Women, Men, Kids &amp; Footwear recommendations.
            </p>
            <table class="size-table">
              <thead><tr><th>Size</th><th>IN / UK</th><th>Bust</th><th>Waist</th><th>Hip</th></tr></thead>
              <tbody>
                <tr><td><strong>XS</strong></td><td>6</td><td>31.5–33</td><td>24.5–26</td><td>34.5–36</td></tr>
                <tr><td><strong>S</strong></td><td>8</td><td>33.5–35</td><td>26.5–28</td><td>36.5–38</td></tr>
                <tr><td><strong>M</strong></td><td>10</td><td>35.5–37.5</td><td>28.5–30.5</td><td>38.5–40.5</td></tr>
                <tr><td><strong>L</strong></td><td>12–14</td><td>38–40.5</td><td>31–33.5</td><td>41–43.5</td></tr>
                <tr><td><strong>XL</strong></td><td>16</td><td>41–43.5</td><td>34–36.5</td><td>44–46.5</td></tr>
                <tr><td><strong>XXL</strong></td><td>18</td><td>44–46.5</td><td>37–39.5</td><td>47–49.5</td></tr>
              </tbody>
            </table>
            <div style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-top:1.5rem;">
              <a href="fit-finder.html" class="btn btn--primary btn--sm"><i data-lucide="ruler"></i> Launch Find Your Perfect Fit</a>
              <a href="style-discovery.html" class="btn btn--outline btn--sm"><i data-lucide="sparkles"></i> Style Discovery</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Account Info Modal -->
      <div class="modal" id="accountModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Account preview">
        <div class="modal__backdrop" data-close-modal="accountModal"></div>
        <div class="modal__dialog modal__dialog--narrow">
          <button type="button" class="modal__close" data-close-modal="accountModal" aria-label="Close account modal">
            <i data-lucide="x"></i>
          </button>
          <div class="size-guide-body" style="text-align:center;">
            <span class="eyebrow eyebrow--plain">ÉLAN Universal Atelier</span>
            <h2 class="section-heading" style="margin-top:0.65rem; font-size:2.1rem;">Your <em>Space</em></h2>
            <p style="font-size:0.88rem; color:var(--text-muted); margin:0.75rem auto 1.5rem; max-width:42ch;">
              Your shopping bag, wishlist, style preferences and fit measurements are saved privately in your browser's LocalStorage.
            </p>
            <div style="display:flex; flex-direction:column; gap:0.65rem; max-width:300px; margin-inline:auto;">
              <a href="style-discovery.html" class="btn btn--primary btn--full btn--sm">ÉLAN Style Discovery</a>
              <a href="fit-finder.html" class="btn btn--outline btn--full btn--sm">Find Your Perfect Fit</a>
              <button type="button" class="btn btn--outline btn--full btn--sm" data-open-wishlist data-close-modal="accountModal">Saved Wishlist</button>
              <button type="button" class="btn btn--outline btn--full btn--sm" data-open-cart data-close-modal="accountModal">Shopping Bag</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Back to Top -->
      <button type="button" class="back-to-top" id="backToTop" aria-label="Back to top">
        <i data-lucide="arrow-up"></i>
      </button>

      <!-- Subtle Desktop Custom Cursor -->
      <div class="custom-cursor" id="customCursor" aria-hidden="true"></div>
    `;
    document.body.appendChild(wrap);
  }

  /* ---------- Product Card HTML Builder (Myntra Multi-Angle + Rating + View Similar) ---------- */
  function createProductCardHTML(product, extraReasons = null) {
    const fmt = window.ELAN_DATA.formatINR;
    const M = window.ELAN_MYNTRA;
    const angles = M ? M.getProductAngles(product) : (product.images || []).map((src, i) => ({ src, label: `View ${i + 1}`, index: i }));
    const hasAngles = angles.length > 1;
    const wished = window.ELAN_WISHLIST ? window.ELAN_WISHLIST.has(product.id) : false;
    const rev = M ? M.getProductReviewData(product) : null;

    const badges = [];
    if (product.discount && product.discount > 0) {
      badges.push(`<span class="badge badge--accent">${product.discount}% Off</span>`);
    } else if (product.isNew) {
      badges.push('<span class="badge">New</span>');
    } else if (product.bestseller) {
      badges.push('<span class="badge badge--dark">Bestseller</span>');
    }
    if (product.stockStatus === 'Low Stock') {
      badges.push('<span class="badge badge--dark">Low Stock</span>');
    }

    const reasonsHtml = extraReasons && extraReasons.length
      ? `<div class="reco-reason-list">${extraReasons.map((r) => `<span class="reco-reason">${r}</span>`).join('')}</div>`
      : '';

    const dotsHtml = hasAngles
      ? `<div class="card-slide-dots" aria-hidden="true">${angles.slice(0, 5).map((_, i) => `<span class="card-slide-dot ${i === 0 ? 'is-active' : ''}"></span>`).join('')}</div>`
      : '';

    return `
      <article class="product-card ${hasAngles ? 'has-secondary' : ''}" data-product-id="${product.id}">
        <div class="product-card__media">
          <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-card__link" aria-label="View ${product.name}">
            <img src="${angles[0].src}" alt="${product.name}" class="product-card__img product-card__img--primary" loading="lazy">
            ${hasAngles ? `<span class="card-angle-tag" data-angle-tag>${angles[0].label}</span>` : ''}
          </a>
          ${badges.length ? `<div class="product-card__badges">${badges.join('')}</div>` : ''}
          <button type="button" class="product-card__wishlist ${wished ? 'is-active' : ''}" data-wishlist-toggle="${product.id}" aria-pressed="${wished}" aria-label="${wished ? 'Remove from wishlist' : 'Add to wishlist'}">
            <i data-lucide="heart"></i>
          </button>
          ${hasAngles ? `<button type="button" class="product-card__similar-btn" data-view-similar="${product.id}" title="View similar styles" aria-label="View similar to ${product.name}"><i data-lucide="layers"></i></button>` : ''}
          ${rev ? `<span class="card-rating-pill" aria-label="Rated ${rev.rating} out of 5">${rev.rating} <i data-lucide="star"></i><span class="card-rating-sep">|</span>${rev.count}</span>` : ''}
          ${dotsHtml}
          <div class="product-card__overlay">
            <button type="button" class="product-card__quick-add" data-card-quick-add="${product.id}">Quick Add</button>
            <button type="button" class="product-card__quick-view" data-quick-view="${product.id}" aria-label="Quick view ${product.name}">
              <i data-lucide="eye"></i>
            </button>
          </div>
        </div>
        <div class="product-card__info">
          <div class="product-card__meta-top">
            <p class="product-card__category">${product.brand || product.category}</p>
            <span class="product-card__gender-tag">${product.gender}</span>
          </div>
          <div class="product-card__row">
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-card__title">${product.name}</a>
            <span class="product-card__price">${fmt(product.price)}${product.compareAt ? `<span class="product-card__compare">${fmt(product.compareAt)}</span>` : ''}</span>
          </div>
          <div class="swatches" aria-label="Available colours">
            ${product.colors.map((c, i) => `<span class="swatch ${i === 0 ? 'is-active' : ''}" style="background-color:${c.hex};" title="${c.name}"></span>`).join('')}
          </div>
          ${reasonsHtml}
        </div>
      </article>
    `;
  }

  function renderProductCards(container, products, reasonMap = null) {
    if (!container) return;
    container.innerHTML = products
      .map((p) => createProductCardHTML(p, reasonMap ? reasonMap[p.id] : null))
      .join('');
    if (window.lucide) lucide.createIcons({ nodes: [container] });
    bindProductCardEvents(container);
    if (window.ELAN_WISHLIST) window.ELAN_WISHLIST.syncWishlistButtons();
  }

  function bindProductCardEvents(scope = document) {
    scope.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      if (btn.dataset.boundWish) return;
      btn.dataset.boundWish = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.ELAN_WISHLIST.toggle(btn.dataset.wishlistToggle);
      });
    });

    scope.querySelectorAll('[data-card-quick-add]').forEach((btn) => {
      if (btn.dataset.boundQa) return;
      btn.dataset.boundQa = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const p = window.ELAN_DATA.getProductById(btn.dataset.cardQuickAdd);
        if (p) window.ELAN_CART.addItem(p.id, p.sizes[0], p.colors[0].name, 1, true);
      });
    });

    scope.querySelectorAll('[data-quick-view]').forEach((btn) => {
      if (btn.dataset.boundQv) return;
      btn.dataset.boundQv = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openQuickView(btn.dataset.quickView);
      });
    });

    scope.querySelectorAll('[data-view-similar]').forEach((btn) => {
      if (btn.dataset.boundSim) return;
      btn.dataset.boundSim = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (window.ELAN_MYNTRA) window.ELAN_MYNTRA.openSimilarDrawer(btn.dataset.viewSimilar);
      });
    });

    // Myntra-style Hover Auto-Slide Multi-Angle Carousel on desktop product cards
    if (window.matchMedia('(hover: hover)').matches) {
      scope.querySelectorAll('.product-card[data-product-id]').forEach((card) => {
        if (card.dataset.boundSlide) return;
        card.dataset.boundSlide = '1';
        const p = window.ELAN_DATA.getProductById(card.dataset.productId);
        if (!p || !p.images || p.images.length < 2) return;
        const angles = window.ELAN_MYNTRA ? window.ELAN_MYNTRA.getProductAngles(p) : p.images.map((s, i) => ({ src: s, label: `View ${i + 1}` }));
        const img = card.querySelector('.product-card__img--primary');
        const tag = card.querySelector('[data-angle-tag]');
        const dots = card.querySelectorAll('.card-slide-dot');
        let timer = null;
        let idx = 0;

        function showSlide(i) {
          idx = i % angles.length;
          if (img) img.src = angles[idx].src;
          if (tag) tag.textContent = angles[idx].label;
          dots.forEach((d, di) => d.classList.toggle('is-active', di === idx));
        }

        card.addEventListener('mouseenter', () => {
          showSlide(1); // Immediate alternate angle on hover
          clearInterval(timer);
          timer = setInterval(() => showSlide(idx + 1), 1250);
        });
        card.addEventListener('mouseleave', () => {
          clearInterval(timer);
          timer = null;
          showSlide(0);
        });
      });
    }
  }

  /* ---------- Modals ---------- */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    syncBodyLock();
  }

  function openQuickView(productId) {
    const p = window.ELAN_DATA.getProductById(productId);
    const content = document.getElementById('quickViewContent');
    if (!p || !content) return;

    const fmt = window.ELAN_DATA.formatINR;
    const M = window.ELAN_MYNTRA;
    const angles = M ? M.getProductAngles(p) : p.images.map((src, i) => ({ src, label: `View ${i + 1}`, index: i }));
    const rev = M ? M.getProductReviewData(p) : null;
    let selectedSize = p.sizes.length === 1 ? p.sizes[0] : '';
    let selectedColor = p.colors[0].name;

    content.innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-media quickview-media--angles">
          <div class="qv-main-wrap">
            <img src="${angles[0].src}" alt="${p.name}" id="qvMainImg">
            <span class="pdp-angle-badge" id="qvAngleLabel">01 · ${angles[0].label}</span>
          </div>
          <div class="qv-thumbs">
            ${angles.map((a, i) => `
              <button type="button" class="qv-thumb ${i === 0 ? 'is-active' : ''}" data-qv-angle="${i}" title="${a.label}">
                <img src="${a.src}" alt="${a.label}">
              </button>
            `).join('')}
          </div>
        </div>
        <div class="quickview-body">
          <span class="eyebrow">${p.brand} · ${p.gender} · ${p.category}</span>
          <h2 class="pdp-title" style="font-size:1.85rem;">${p.name}</h2>
          ${rev ? `<span class="pdp-rating-pill" style="align-self:flex-start; margin-top:-0.35rem;"><span class="pdp-rating-pill__score">${rev.rating} ★</span><span class="pdp-rating-pill__sep">|</span><span>${rev.count} Ratings</span></span>` : ''}
          <p class="pdp-price">
            ${fmt(p.price)}
            ${p.compareAt ? `<span class="product-card__compare" style="font-size:0.95rem;">${fmt(p.compareAt)}</span><span class="badge badge--accent">${p.discount}% Off</span>` : ''}
          </p>
          <p style="font-size:0.75rem; color:var(--text-muted);">${p.material} · ${p.occasion}</p>
          <p class="pdp-desc" style="font-size:0.85rem;">${p.description}</p>
          <div>
            <div class="pdp-label-row"><strong>Colour</strong><span id="qvColorName">${selectedColor}</span></div>
            <div class="filter-colors">
              ${p.colors.map((c, i) => `<button type="button" class="color-chip ${i === 0 ? 'is-active' : ''}" style="background-color:${c.hex};" data-qv-color="${c.name}" aria-label="Colour ${c.name}"></button>`).join('')}
            </div>
          </div>
          <div>
            <div class="pdp-label-row">
              <strong>Size</strong>
              <a href="fit-finder.html?gender=${encodeURIComponent(p.gender === 'Unisex' ? 'Women' : p.gender)}&chart=${encodeURIComponent(p.sizeChartKey)}" style="text-decoration:underline; font-size:0.65rem; letter-spacing:0.12em;">Find Your Fit</a>
            </div>
            <div class="filter-sizes">
              ${p.sizes.map((s) => `<button type="button" class="size-chip ${selectedSize === s ? 'is-active' : ''}" data-qv-size="${s}">${s}</button>`).join('')}
            </div>
            <p class="pdp-size-error" id="qvSizeError">Please select a size before adding to bag.</p>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.6rem; margin-top:0.35rem;">
            <button type="button" class="btn btn--primary btn--full" id="qvAddBtn">Add to Bag — ${fmt(p.price)}</button>
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn--outline btn--full btn--sm">View All Angles, Specs &amp; Reviews</a>
          </div>
        </div>
      </div>
    `;

    content.querySelectorAll('[data-qv-angle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.qvAngle);
        content.querySelectorAll('[data-qv-angle]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        content.querySelector('#qvMainImg').src = angles[i].src;
        content.querySelector('#qvAngleLabel').textContent = `0${i + 1} · ${angles[i].label}`;
      });
    });

    content.querySelectorAll('[data-qv-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('[data-qv-color]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedColor = btn.dataset.qvColor;
        content.querySelector('#qvColorName').textContent = selectedColor;
      });
    });

    content.querySelectorAll('[data-qv-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('[data-qv-size]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedSize = btn.dataset.qvSize;
        content.querySelector('#qvSizeError').classList.remove('is-visible');
      });
    });

    content.querySelector('#qvAddBtn').addEventListener('click', () => {
      if (!selectedSize) {
        content.querySelector('#qvSizeError').classList.add('is-visible');
        return;
      }
      closeModal('quickViewModal');
      window.ELAN_CART.addItem(p.id, selectedSize, selectedColor, 1, true);
    });

    openModal('quickViewModal');
  }

  function openShopLook(lookId) {
    const look = window.ELAN_DATA.getLookById(lookId);
    const content = document.getElementById('shopLookContent');
    if (!look || !content) return;
    const fmt = window.ELAN_DATA.formatINR;
    const lookProducts = look.products.map(window.ELAN_DATA.getProductById).filter(Boolean);
    const combinedTotal = lookProducts.reduce((s, x) => s + x.price, 0);

    content.innerHTML = `
      <div class="look-modal-grid">
        <div class="look-modal-media">
          <img src="${look.image}" alt="${look.title}">
        </div>
        <div class="look-modal-list">
          <div style="padding-right:2rem;">
            <span class="eyebrow">${look.label}</span>
            <h2 class="section-heading" style="font-size:2rem; margin-top:0.5rem;">${look.title}</h2>
            <p style="font-size:0.84rem; color:var(--text-muted); margin-top:0.45rem;">${look.description}</p>
          </div>
          <div>
            ${lookProducts.map((p) => `
              <div class="look-item-card">
                <a href="product.html?id=${encodeURIComponent(p.id)}">
                  <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
                </a>
                <div style="display:flex; flex-direction:column; gap:0.35rem; min-width:0;">
                  <div style="display:flex; justify-content:space-between; gap:0.5rem; align-items:baseline;">
                    <a href="product.html?id=${encodeURIComponent(p.id)}" style="font-size:0.88rem; font-weight:500;">${p.name}</a>
                    <span style="font-size:0.84rem; white-space:nowrap;">${fmt(p.price)}</span>
                  </div>
                  <p style="font-size:0.72rem; color:var(--text-muted);">${p.category} · ${p.colors[0].name}</p>
                  <div style="display:flex; gap:0.45rem; flex-wrap:wrap; margin-top:0.2rem;">
                    <button type="button" class="btn btn--primary btn--sm" data-look-add="${p.id}">Add to Bag</button>
                    <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn--outline btn--sm">Details</a>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn btn--accent btn--full" id="addAllLookBtn">Add Complete Look — ${fmt(combinedTotal)}</button>
        </div>
      </div>
    `;

    content.querySelectorAll('[data-look-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = window.ELAN_DATA.getProductById(btn.dataset.lookAdd);
        if (p) {
          closeModal('shopLookModal');
          window.ELAN_CART.addItem(p.id, p.sizes[0], p.colors[0].name, 1, true);
        }
      });
    });

    content.querySelector('#addAllLookBtn').addEventListener('click', () => {
      lookProducts.forEach((p, idx) => {
        window.ELAN_CART.addItem(p.id, p.sizes[0], p.colors[0].name, 1, idx === lookProducts.length - 1);
      });
      closeModal('shopLookModal');
    });

    openModal('shopLookModal');
  }

  /* ---------- Universal Search Overlay ---------- */
  function openSearch() {
    const overlay = document.getElementById('searchOverlay');
    const input = document.getElementById('searchOverlayInput');
    if (!overlay) return;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    syncBodyLock();
    renderRecentSearches();
    renderSearchResults(input ? input.value : '');
    setTimeout(() => input && input.focus(), 100);
  }

  function closeSearch() {
    const overlay = document.getElementById('searchOverlay');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    syncBodyLock();
  }

  function renderRecentSearches() {
    const wrap = document.getElementById('searchRecentWrap');
    if (!wrap || !window.ELAN_SEARCH) return;
    const recents = window.ELAN_SEARCH.getRecentSearches();
    if (recents.length === 0) {
      wrap.innerHTML = '';
      return;
    }
    wrap.innerHTML = `
      <div style="margin-bottom:1.25rem;">
        <div class="search-recent-row">
          <p class="eyebrow eyebrow--plain">Recent Searches</p>
          <button type="button" id="clearRecentSearchBtn" style="font-size:0.65rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--text-muted); text-decoration:underline;">Clear</button>
        </div>
        <div class="search-suggestions" style="margin-bottom:0;">
          ${recents.map((r) => `<button type="button" class="pill" data-search-term="${r}">${r}</button>`).join('')}
        </div>
      </div>
    `;
    const clr = wrap.querySelector('#clearRecentSearchBtn');
    if (clr) {
      clr.addEventListener('click', () => {
        window.ELAN_SEARCH.clearRecentSearches();
        renderRecentSearches();
      });
    }
  }

  function renderSearchResults(query) {
    const container = document.getElementById('searchResultsContainer');
    const autoEl = document.getElementById('searchAutocomplete');
    const clearBtn = document.getElementById('searchClearBtn');
    if (!container) return;

    const q = (query || '').trim();
    if (clearBtn) clearBtn.style.display = q ? 'inline-flex' : 'none';

    if (autoEl && window.ELAN_SEARCH) {
      const suggestions = window.ELAN_SEARCH.getAutocomplete(q);
      autoEl.innerHTML = q && suggestions.length
        ? suggestions.map((s) => `<button type="button" class="search-auto-btn" data-search-term="${s}">${s}</button>`).join('')
        : '';
    }

    if (!q) {
      const trending = [...window.ELAN_DATA.PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
      container.innerHTML = `
        <div class="search-meta-bar">
          <p class="eyebrow eyebrow--plain">Trending Across All Ages</p>
          <a href="shop.html" class="link-editorial">Browse All ${window.ELAN_DATA.PRODUCTS.length} Pieces <i data-lucide="arrow-right"></i></a>
        </div>
        <div class="search-results" id="searchGrid"></div>
      `;
      renderProductCards(container.querySelector('#searchGrid'), trending);
      if (window.lucide) lucide.createIcons({ nodes: [container] });
      return;
    }

    const res = window.ELAN_SEARCH.search(q);
    const chips = window.ELAN_SEARCH.formatParsedChips(res.parsed);
    const typoNote = res.parsed.corrections.length
      ? `<span style="font-size:0.78rem; color:var(--accent-dark);">Including matches for: <strong>${res.parsed.corrections.slice(0, 2).join(', ')}</strong></span>`
      : '';

    if (res.results.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i data-lucide="search-x"></i>
          <h3 class="empty-state__title">No exact matches for "${q}"</h3>
          <p class="empty-state__text">Try broadening your budget or keyword — here are popular alternatives from the collection.</p>
          <a href="shop.html" class="btn btn--primary btn--sm mt-sm">Explore Full Catalog</a>
        </div>
        ${res.suggestions.length ? `
          <div style="margin-top:2.25rem;">
            <p class="eyebrow eyebrow--plain" style="margin-bottom:1rem;">Suggested Alternatives</p>
            <div class="search-results" id="searchAltGrid"></div>
          </div>
        ` : ''}
      `;
      if (res.suggestions.length) {
        renderProductCards(container.querySelector('#searchAltGrid'), res.suggestions);
      }
      if (window.lucide) lucide.createIcons({ nodes: [container] });
      return;
    }

    container.innerHTML = `
      <div class="search-meta-bar">
        <div style="display:flex; flex-direction:column; gap:0.4rem;">
          <p class="eyebrow eyebrow--plain">${res.results.length} ${res.results.length === 1 ? 'Piece' : 'Pieces'} Found ${typoNote ? '· ' + typoNote : ''}</p>
          ${chips.length ? `<div class="search-parsed-chips">${chips.map((c) => `<span class="search-chip">${c}</span>`).join('')}</div>` : ''}
        </div>
        <a href="shop.html?q=${encodeURIComponent(q)}" class="btn btn--outline btn--sm">View All Results</a>
      </div>
      <div class="search-results" id="searchGrid"></div>
    `;
    renderProductCards(container.querySelector('#searchGrid'), res.results.slice(0, 8));
  }

  /* ---------- Homepage Dynamic Sections ---------- */
  function initHomepageSections() {
    const newArrivalsEl = document.getElementById('newArrivalsGrid');
    if (newArrivalsEl) {
      // Mix Women, Men, Kids & Accessories for a truly universal first impression
      const list = [
        window.ELAN_DATA.getProductById('el-01'),
        window.ELAN_DATA.getProductById('el-44'),
        window.ELAN_DATA.getProductById('el-78'),
        window.ELAN_DATA.getProductById('el-20'),
        window.ELAN_DATA.getProductById('el-26'),
        window.ELAN_DATA.getProductById('el-51'),
        window.ELAN_DATA.getProductById('el-69'),
        window.ELAN_DATA.getProductById('el-62'),
      ].filter(Boolean);
      renderProductCards(newArrivalsEl, list);
    }

    // Tabbed Universal Showcase (Everyday / Affordable / Premium / Trending)
    const tabGrid = document.getElementById('universalShowcaseGrid');
    if (tabGrid) {
      const renderTab = (tab) => {
        const all = window.ELAN_DATA.PRODUCTS;
        let items = [];
        if (tab === 'essentials') items = all.filter((p) => p.occasion === 'Everyday').slice(0, 8);
        else if (tab === 'affordable') items = all.filter((p) => p.price <= 999).sort((a, b) => a.price - b.price).slice(0, 8);
        else if (tab === 'premium') items = all.filter((p) => p.price >= 2000).sort((a, b) => b.price - a.price).slice(0, 8);
        else items = [...all].sort((a, b) => b.popularity - a.popularity).slice(0, 8);
        renderProductCards(tabGrid, items);
      };
      renderTab('affordable');
      document.querySelectorAll('[data-showcase-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-showcase-tab]').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          renderTab(btn.dataset.showcaseTab);
        });
      });
    }

    const bestsellersEl = document.getElementById('bestsellersRail');
    if (bestsellersEl) {
      const list = window.ELAN_DATA.PRODUCTS
        .filter((p) => p.bestseller)
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 10);
      renderProductCards(bestsellersEl, list);

      const prevBtn = document.getElementById('railPrev');
      const nextBtn = document.getElementById('railNext');
      if (prevBtn) prevBtn.addEventListener('click', () => bestsellersEl.scrollBy({ left: -340, behavior: 'smooth' }));
      if (nextBtn) nextBtn.addEventListener('click', () => bestsellersEl.scrollBy({ left: 340, behavior: 'smooth' }));
    }

    const lookbookEl = document.getElementById('lookbookGrid');
    if (lookbookEl) {
      lookbookEl.innerHTML = window.ELAN_DATA.LOOKBOOK.map((look) => `
        <article class="lookbook-card ${look.layout}" data-shop-look="${look.id}" tabindex="0" role="button" aria-label="Shop ${look.title}">
          <img src="${look.image}" alt="${look.title}" class="lookbook-card__img" loading="lazy">
          <div class="lookbook-card__scrim"></div>
          ${look.hotspots.map((hs) => `<span class="lookbook-card__hotspot" style="top:${hs.top}; left:${hs.left};" aria-hidden="true"></span>`).join('')}
          <div class="lookbook-card__meta">
            <div>
              <p class="lookbook-card__label">${look.label}</p>
              <h3 class="lookbook-card__title">${look.title}</h3>
            </div>
            <span class="lookbook-card__btn">Shop The Look <i data-lucide="arrow-up-right"></i></span>
          </div>
        </article>
      `).join('');

      if (window.lucide) lucide.createIcons({ nodes: [lookbookEl] });
      lookbookEl.querySelectorAll('[data-shop-look]').forEach((card) => {
        card.addEventListener('click', () => openShopLook(card.dataset.shopLook));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openShopLook(card.dataset.shopLook);
          }
        });
      });
    }
  }

  /* ---------- Scroll Effects & Reveals ---------- */
  function initScrollEffects() {
    const header = document.querySelector('.site-header');
    const backTop = document.getElementById('backToTop');

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 48);
      if (backTop) backTop.classList.toggle('is-visible', y > 520);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    const targets = Array.from(document.querySelectorAll('.reveal, .reveal-clip, .stagger-grid'));
    function revealVisible() {
      const vh = window.innerHeight || 900;
      targets.forEach((t) => {
        if (t.classList.contains('is-visible')) return;
        if (t.getBoundingClientRect().top < vh + 180) {
          t.classList.add('is-visible');
        }
      });
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: '0px 0px 180px 0px' }
      );
      targets.forEach((t) => observer.observe(t));
      window.addEventListener('scroll', revealVisible, { passive: true });
      revealVisible();
      setTimeout(revealVisible, 300);
    } else {
      targets.forEach((t) => t.classList.add('is-visible'));
    }
  }

  function initNewsletters() {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const msgEl = form.parentElement.querySelector('[data-newsletter-msg]');
        const email = (input ? input.value : '').trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!valid) {
          if (msgEl) {
            msgEl.textContent = 'Please enter a valid email address.';
            msgEl.className = 'newsletter__message is-error';
          }
          if (input) input.focus();
          return;
        }
        try {
          const list = JSON.parse(localStorage.getItem('elan_subscribers_v1') || '[]');
          if (!list.includes(email)) list.push(email);
          localStorage.setItem('elan_subscribers_v1', JSON.stringify(list));
        } catch {}

        if (msgEl) {
          msgEl.textContent = 'Welcome to ÉLAN — thank you for subscribing to our journal.';
          msgEl.className = 'newsletter__message is-success';
        }
        form.reset();
        showToast('Subscribed to ÉLAN Private Access');
      });
    });
  }

  function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    if (!cursor || window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    let mx = -100, my = -100, cx = -100, cy = -100;
    let rafId = null;
    let idleTimer = null;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.classList.add('is-active');
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => cursor.classList.remove('is-active'), 2400);
      if (!rafId) rafId = requestAnimationFrame(loop);
    });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
    document.addEventListener('pointerdown', () => cursor.classList.remove('is-active'));
    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, [role="button"], .lookbook-card, .category-card, .segment-card');
      cursor.classList.toggle('is-hovering', Boolean(interactive));
    });

    function loop() {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      if (Math.abs(mx - cx) > 0.2 || Math.abs(my - cy) > 0.2) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-cart]')) {
        e.preventDefault();
        const mm = document.getElementById('mobileMenu');
        if (mm) mm.classList.remove('is-open');
        window.ELAN_CART.openDrawer();
        return;
      }
      if (e.target.closest('[data-close-cart]')) { window.ELAN_CART.closeDrawer(); return; }

      if (e.target.closest('[data-open-wishlist]')) {
        e.preventDefault();
        const mm = document.getElementById('mobileMenu');
        if (mm) mm.classList.remove('is-open');
        window.ELAN_WISHLIST.openDrawer();
        return;
      }
      if (e.target.closest('[data-close-wishlist]')) { window.ELAN_WISHLIST.closeDrawer(); return; }

      if (e.target.closest('[data-open-search]')) { e.preventDefault(); openSearch(); return; }
      if (e.target.closest('[data-close-search]')) { closeSearch(); return; }

      if (e.target.closest('[data-open-mobile-menu]')) {
        const mm = document.getElementById('mobileMenu');
        if (mm) { mm.classList.add('is-open'); mm.setAttribute('aria-hidden', 'false'); syncBodyLock(); }
        return;
      }
      if (e.target.closest('[data-close-mobile-menu]')) {
        const mm = document.getElementById('mobileMenu');
        if (mm) { mm.classList.remove('is-open'); mm.setAttribute('aria-hidden', 'true'); syncBodyLock(); }
        return;
      }

      if (e.target.closest('[data-open-account]')) { e.preventDefault(); openModal('accountModal'); return; }
      if (e.target.closest('[data-open-size-guide]')) { e.preventDefault(); openModal('sizeGuideModal'); return; }

      const closeModalBtn = e.target.closest('[data-close-modal]');
      if (closeModalBtn) { closeModal(closeModalBtn.dataset.closeModal); return; }

      const searchTermBtn = e.target.closest('[data-search-term]');
      if (searchTermBtn) {
        const input = document.getElementById('searchOverlayInput');
        if (input) {
          input.value = searchTermBtn.dataset.searchTerm;
          if (window.ELAN_SEARCH) window.ELAN_SEARCH.addRecentSearch(input.value);
          renderRecentSearches();
          renderSearchResults(input.value);
          input.focus();
        }
      }
    });

    const searchInput = document.getElementById('searchOverlayInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));
    }
    const searchClear = document.getElementById('searchClearBtn');
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        renderSearchResults('');
        searchInput.focus();
      });
    }
    const searchForm = document.getElementById('searchOverlayForm');
    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput.value.trim();
        if (q && window.ELAN_SEARCH) {
          window.ELAN_SEARCH.addRecentSearch(q);
          renderRecentSearches();
          renderSearchResults(q);
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSearch();
        window.ELAN_CART.closeDrawer();
        window.ELAN_WISHLIST.closeDrawer();
        document.querySelectorAll('.modal.is-open').forEach((m) => closeModal(m.id));
        const mm = document.getElementById('mobileMenu');
        if (mm && mm.classList.contains('is-open')) {
          mm.classList.remove('is-open');
          mm.setAttribute('aria-hidden', 'true');
          syncBodyLock();
        }
      }
    });
  }

  function init() {
    injectGlobalOverlays();
    if (window.lucide) lucide.createIcons();
    window.ELAN_CART.updateCartBadges(false);
    window.ELAN_WISHLIST.updateWishlistBadges(false);
    bindGlobalEvents();
    initHomepageSections();
    initScrollEffects();
    initNewsletters();
    initCustomCursor();
    if (document.getElementById('cartPageContent')) {
      window.ELAN_CART.renderCartPage();
    }
  }

  window.ELAN = {
    showToast,
    syncBodyLock,
    renderProductCards,
    bindProductCardEvents,
    openModal,
    closeModal,
    openQuickView,
    openShopLook,
    openSearch,
    closeSearch,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
