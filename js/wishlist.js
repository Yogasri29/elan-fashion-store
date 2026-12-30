/* ============================================================
   ÉLAN — Wishlist & Recently Viewed Module
   LocalStorage persistence, wishlist drawer & move-to-bag flow
   ============================================================ */

(function () {
  const WISH_KEY = 'elan_wishlist_v1';
  const RECENT_KEY = 'elan_recent_v1';

  function loadWishlist() {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveWishlist(ids) {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(ids));
    } catch {
      /* ignore */
    }
  }

  function has(productId) {
    return loadWishlist().includes(productId);
  }

  function toggle(productId) {
    const product = window.ELAN_DATA ? window.ELAN_DATA.getProductById(productId) : null;
    let ids = loadWishlist();
    let added = false;

    if (ids.includes(productId)) {
      ids = ids.filter((id) => id !== productId);
    } else {
      ids.unshift(productId);
      added = true;
    }

    saveWishlist(ids);
    updateWishlistBadges(added);
    syncWishlistButtons();
    renderDrawer();

    if (window.ELAN && window.ELAN.showToast && product) {
      window.ELAN.showToast(
        added ? `Saved "${product.name}" to your wishlist` : `Removed "${product.name}" from wishlist`
      );
    }
    return added;
  }

  function moveToCart(productId) {
    const product = window.ELAN_DATA.getProductById(productId);
    if (!product) return;
    window.ELAN_CART.addItem(product.id, product.sizes[0], product.colors[0].name, 1, false);
    const ids = loadWishlist().filter((id) => id !== productId);
    saveWishlist(ids);
    updateWishlistBadges(false);
    syncWishlistButtons();
    renderDrawer();
    if (window.ELAN && window.ELAN.showToast) {
      window.ELAN.showToast(`Moved "${product.name}" to your bag`);
    }
  }

  function updateWishlistBadges(bump = false) {
    const count = loadWishlist().length;
    document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
      el.textContent = count;
      el.classList.toggle('is-empty', count === 0);
      if (bump) {
        el.classList.remove('is-bump');
        void el.offsetWidth;
        el.classList.add('is-bump');
      }
    });
    const drawerCount = document.querySelector('[data-drawer-wishlist-count]');
    if (drawerCount) drawerCount.textContent = `(${count})`;
  }

  function syncWishlistButtons() {
    const ids = new Set(loadWishlist());
    document.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      const id = btn.dataset.wishlistToggle;
      const active = ids.has(id);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', active ? 'Remove from wishlist' : 'Add to wishlist');
    });
  }

  function openDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    if (!drawer) return;
    if (window.ELAN_CART && window.ELAN_CART.closeDrawer) {
      window.ELAN_CART.closeDrawer();
    }
    renderDrawer();
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (window.ELAN && window.ELAN.syncBodyLock) window.ELAN.syncBodyLock();
  }

  function renderDrawer() {
    const body = document.getElementById('wishlistDrawerBody');
    const footer = document.getElementById('wishlistDrawerFooter');
    if (!body) return;

    const ids = loadWishlist();
    const fmt = window.ELAN_DATA.formatINR;

    if (ids.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="border:none; padding: 3.5rem 1rem;">
          <i data-lucide="heart"></i>
          <h3 class="empty-state__title">Nothing saved yet</h3>
          <p class="empty-state__text">Tap the heart icon on pieces you love to curate your personal ÉLAN edit.</p>
          <a href="shop.html" class="btn btn--primary btn--sm mt-sm">Discover Pieces</a>
        </div>
      `;
      if (footer) footer.style.display = 'none';
      if (window.lucide) lucide.createIcons({ nodes: [body] });
      return;
    }

    body.innerHTML = ids.map((id) => {
      const p = window.ELAN_DATA.getProductById(id);
      if (!p) return '';
      return `
        <div class="drawer-item">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="drawer-item__img">
            <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
          </a>
          <div class="drawer-item__details">
            <div>
              <div class="drawer-item__top">
                <a href="product.html?id=${encodeURIComponent(p.id)}" class="drawer-item__name">${p.name}</a>
                <button type="button" class="drawer-item__remove" data-wish-remove="${p.id}">Remove</button>
              </div>
              <p class="drawer-item__meta">${p.category} · ${fmt(p.price)}</p>
            </div>
            <div class="drawer-item__bottom">
              <button type="button" class="btn btn--primary btn--sm" data-wish-move="${p.id}" style="padding:0.5rem 0.9rem;">Move to Bag</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (footer) {
      footer.style.display = 'flex';
      footer.innerHTML = `
        <a href="shop.html" class="btn btn--outline btn--full btn--sm">Continue Exploring</a>
      `;
    }

    body.querySelectorAll('[data-wish-remove]').forEach((btn) => {
      btn.addEventListener('click', () => toggle(btn.dataset.wishRemove));
    });
    body.querySelectorAll('[data-wish-move]').forEach((btn) => {
      btn.addEventListener('click', () => moveToCart(btn.dataset.wishMove));
    });
    if (window.lucide) lucide.createIcons({ nodes: [body] });
  }

  /* Recently Viewed */
  function loadRecent() {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function trackRecent(productId) {
    if (!productId) return;
    let ids = loadRecent().filter((id) => id !== productId);
    ids.unshift(productId);
    ids = ids.slice(0, 6);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(ids));
    } catch {
      /* ignore */
    }
  }

  function getRecentProducts(excludeId) {
    return loadRecent()
      .filter((id) => id !== excludeId)
      .map((id) => window.ELAN_DATA.getProductById(id))
      .filter(Boolean)
      .slice(0, 4);
  }

  window.ELAN_WISHLIST = {
    loadWishlist,
    has,
    toggle,
    moveToCart,
    updateWishlistBadges,
    syncWishlistButtons,
    openDrawer,
    closeDrawer,
    renderDrawer,
    trackRecent,
    getRecentProducts,
  };
})();
