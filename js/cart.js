/* ============================================================
   ÉLAN — Shopping Bag (Cart) Module
   LocalStorage-backed cart state, drawer UI, and cart page
   ============================================================ */

(function () {
  const CART_KEY = 'elan_cart_v1';
  const FREE_SHIPPING_THRESHOLD = 1999;
  const STANDARD_SHIPPING_FEE = 149;

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      /* ignore storage errors */
    }
  }

  function getItemCount() {
    return loadCart().reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  }

  function getSubtotal() {
    return loadCart().reduce((sum, item) => {
      const p = window.ELAN_DATA ? window.ELAN_DATA.getProductById(item.productId) : null;
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }

  function getShippingFee(subtotal) {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }

  function addItem(productId, size, color, qty = 1, openAfter = true) {
    const product = window.ELAN_DATA.getProductById(productId);
    if (!product) return false;

    const chosenSize = size || product.sizes[0] || 'One Size';
    const chosenColor = color || (product.colors[0] ? product.colors[0].name : 'Default');
    const items = loadCart();
    const existing = items.find(
      (it) => it.productId === productId && it.size === chosenSize && it.color === chosenColor
    );

    if (existing) {
      existing.qty = Math.min(10, existing.qty + qty);
    } else {
      items.push({ productId, size: chosenSize, color: chosenColor, qty: Math.min(10, qty) });
    }

    saveCart(items);
    updateCartBadges(true);
    renderDrawer();
    if (typeof renderCartPage === 'function') renderCartPage();

    if (window.ELAN && window.ELAN.showToast) {
      window.ELAN.showToast(`Added "${product.name}" (${chosenSize}) to your bag`);
    }

    if (openAfter) {
      openDrawer();
    }
    return true;
  }

  function updateQty(index, delta) {
    const items = loadCart();
    if (!items[index]) return;
    items[index].qty += delta;
    if (items[index].qty <= 0) {
      items.splice(index, 1);
    } else {
      items[index].qty = Math.min(10, items[index].qty);
    }
    saveCart(items);
    updateCartBadges(false);
    renderDrawer();
    renderCartPage();
  }

  function removeItem(index) {
    const items = loadCart();
    const removed = items[index];
    if (!removed) return;
    items.splice(index, 1);
    saveCart(items);
    updateCartBadges(false);
    renderDrawer();
    renderCartPage();
    if (window.ELAN && window.ELAN.showToast) {
      const p = window.ELAN_DATA.getProductById(removed.productId);
      window.ELAN.showToast(`Removed ${p ? p.name : 'item'} from bag`);
    }
  }

  function clearCart() {
    saveCart([]);
    updateCartBadges(false);
    renderDrawer();
    renderCartPage();
  }

  function updateCartBadges(bump = false) {
    const count = getItemCount();
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = count;
      el.classList.toggle('is-empty', count === 0);
      if (bump) {
        el.classList.remove('is-bump');
        void el.offsetWidth;
        el.classList.add('is-bump');
      }
    });
    const drawerCount = document.querySelector('[data-drawer-cart-count]');
    if (drawerCount) drawerCount.textContent = `(${count})`;
  }

  function getShippingBarHTML(subtotal) {
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    const fmt = window.ELAN_DATA.formatINR;

    if (subtotal === 0) {
      return `
        <p class="shipping-bar__text">Complimentary shipping on orders above <strong>${fmt(FREE_SHIPPING_THRESHOLD)}</strong>.</p>
        <div class="shipping-bar__track"><div class="shipping-bar__fill" style="width:0%"></div></div>
      `;
    }
    if (remaining > 0) {
      return `
        <p class="shipping-bar__text">You're <strong>${fmt(remaining)}</strong> away from complimentary shipping.</p>
        <div class="shipping-bar__track"><div class="shipping-bar__fill" style="width:${progress.toFixed(1)}%"></div></div>
      `;
    }
    return `
      <p class="shipping-bar__text"><strong>Complimentary shipping unlocked</strong> on your order.</p>
      <div class="shipping-bar__track"><div class="shipping-bar__fill" style="width:100%"></div></div>
    `;
  }

  function openDrawer() {
    const drawer = document.getElementById('cartDrawer');
    if (!drawer) return;
    if (window.ELAN_WISHLIST && window.ELAN_WISHLIST.closeDrawer) {
      window.ELAN_WISHLIST.closeDrawer();
    }
    renderDrawer();
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    const drawer = document.getElementById('cartDrawer');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (window.ELAN && window.ELAN.syncBodyLock) window.ELAN.syncBodyLock();
  }

  function getCouponDiscount(subtotal) {
    if (window.ELAN_MYNTRA && window.ELAN_MYNTRA.calculateDiscount) {
      return window.ELAN_MYNTRA.calculateDiscount(subtotal);
    }
    return { code: '', discount: 0, coupon: null, valid: false };
  }

  function getCouponBoxHTML(subtotal, compact = false) {
    if (!window.ELAN_MYNTRA) return '';
    const disc = getCouponDiscount(subtotal);
    if (disc.valid) {
      return `
        <div class="coupon-applied-bar">
          <span><strong>${disc.code}</strong> applied (−${window.ELAN_DATA.formatINR(disc.discount)})</span>
          <button type="button" data-remove-coupon>Remove</button>
        </div>
      `;
    }
    return `
      <form class="coupon-form" data-coupon-form>
        <input type="text" placeholder="Coupon (FIRST200 / ELAN10 / BUNDLE15)" value="${disc.code}" aria-label="Coupon code">
        <button type="submit">Apply</button>
      </form>
      ${compact ? '' : `<p style="font-size:0.68rem; color:var(--text-muted); margin-top:0.25rem;">Try <strong>FIRST200</strong> (₹200 off ₹999+), <strong>ELAN10</strong> (10% off ₹1,499+) or <strong>BUNDLE15</strong> (15% off ₹2,999+).</p>`}
    `;
  }

  function bindCouponEvents(scope) {
    scope.querySelectorAll('[data-coupon-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = form.querySelector('input').value;
        const res = window.ELAN_MYNTRA.applyCoupon(code, getSubtotal());
        if (window.ELAN && window.ELAN.showToast) {
          window.ELAN.showToast(res.message, res.ok ? 'success' : 'warn');
        }
        renderDrawer();
        renderCartPage();
      });
    });
    scope.querySelectorAll('[data-remove-coupon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.ELAN_MYNTRA.removeCoupon();
        renderDrawer();
        renderCartPage();
        if (window.ELAN) window.ELAN.showToast('Coupon removed');
      });
    });
  }

  function renderDrawer() {
    const body = document.getElementById('cartDrawerBody');
    const shippingEl = document.getElementById('cartDrawerShipping');
    const footer = document.getElementById('cartDrawerFooter');
    if (!body) return;

    const items = loadCart();
    const subtotal = getSubtotal();
    const disc = getCouponDiscount(subtotal);
    const shipping = getShippingFee(subtotal);
    const total = Math.max(0, subtotal - disc.discount + shipping);
    const fmt = window.ELAN_DATA.formatINR;

    if (shippingEl) shippingEl.innerHTML = getShippingBarHTML(subtotal);

    if (items.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="border:none; padding: 3.5rem 1rem;">
          <i data-lucide="shopping-bag"></i>
          <h3 class="empty-state__title">Your bag is empty</h3>
          <p class="empty-state__text">Discover considered essentials, draped silhouettes and contemporary classics curated for your everyday.</p>
          <a href="shop.html" class="btn btn--primary btn--sm mt-sm">Explore Collection</a>
        </div>
      `;
      if (footer) footer.style.display = 'none';
      if (window.lucide) lucide.createIcons({ nodes: [body] });
      return;
    }

    const inCartIds = new Set(items.map((it) => it.productId));
    const upsells = window.ELAN_DATA.PRODUCTS
      .filter((p) => !inCartIds.has(p.id) && (p.category === 'Handbags' || p.category === 'Accessories' || p.bestseller))
      .slice(0, 2);

    body.innerHTML = `
      <div>
        ${items.map((item, idx) => {
          const p = window.ELAN_DATA.getProductById(item.productId);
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
                    <button type="button" class="drawer-item__remove" data-cart-remove="${idx}" aria-label="Remove ${p.name}">Remove</button>
                  </div>
                  <p class="drawer-item__meta">${item.color} · Size ${item.size}</p>
                </div>
                <div class="drawer-item__bottom">
                  <div class="qty-control qty-control--sm">
                    <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
                  </div>
                  <span class="drawer-item__price">${fmt(p.price * item.qty)}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      ${upsells.length ? `
        <div class="drawer__upsell">
          <p class="drawer__upsell-title">Pair It With</p>
          ${upsells.map((u) => `
            <div class="upsell-card">
              <img src="${u.images[0]}" alt="${u.name}" loading="lazy">
              <div>
                <p class="upsell-card__name">${u.name}</p>
                <p class="upsell-card__price">${fmt(u.price)}</p>
              </div>
              <button type="button" class="btn btn--outline btn--sm" data-quick-add="${u.id}" style="padding:0.45rem 0.7rem;">Add</button>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;

    if (footer) {
      footer.style.display = 'flex';
      footer.innerHTML = `
        ${getCouponBoxHTML(subtotal, true)}
        <div class="summary-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
        ${disc.valid ? `<div class="summary-row" style="color:var(--success);"><span>Coupon (${disc.code})</span><span>−${fmt(disc.discount)}</span></div>` : ''}
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Complimentary' : fmt(shipping)}</span></div>
        <div class="summary-row summary-row--total"><span>Estimated Total</span><span>${fmt(total)}</span></div>
        <a href="checkout.html" class="btn btn--primary btn--full">Proceed to Checkout</a>
        <a href="cart.html" class="btn btn--outline btn--full btn--sm">View Full Bag</a>
      `;
      bindCouponEvents(footer);
    }

    bindDrawerItemEvents(body);
    if (window.lucide) lucide.createIcons({ nodes: [body] });
  }

  function bindDrawerItemEvents(container) {
    container.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => updateQty(Number(btn.dataset.cartInc), 1));
    });
    container.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => updateQty(Number(btn.dataset.cartDec), -1));
    });
    container.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => removeItem(Number(btn.dataset.cartRemove)));
    });
    container.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = window.ELAN_DATA.getProductById(btn.dataset.quickAdd);
        if (p) addItem(p.id, p.sizes[0], p.colors[0].name, 1, false);
      });
    });
  }

  function renderCartPage() {
    const root = document.getElementById('cartPageContent');
    if (!root) return;

    const items = loadCart();
    const subtotal = getSubtotal();
    const disc = getCouponDiscount(subtotal);
    const shipping = getShippingFee(subtotal);
    const total = Math.max(0, subtotal - disc.discount + shipping);
    const fmt = window.ELAN_DATA.formatINR;

    if (items.length === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <i data-lucide="shopping-bag"></i>
          <h2 class="empty-state__title">Your shopping bag is currently empty</h2>
          <p class="empty-state__text">Explore our curated wardrobe of modern dresses, tailored essentials, denim and Indian fusion silhouettes.</p>
          <a href="shop.html" class="btn btn--primary mt-sm">Explore The Collection</a>
        </div>
      `;
      if (window.lucide) lucide.createIcons({ nodes: [root] });
      return;
    }

    const inCartIds = new Set(items.map((it) => it.productId));
    const recommended = window.ELAN_DATA.PRODUCTS
      .filter((p) => !inCartIds.has(p.id))
      .slice(0, 4);

    root.innerHTML = `
      <div class="cart-layout">
        <div>
          <div class="shipping-bar" style="margin-bottom:1.5rem; border:1px solid var(--border);">
            ${getShippingBarHTML(subtotal)}
          </div>
          <div class="cart-table-head">
            <span>Product</span>
            <span>Quantity</span>
            <span>Total</span>
            <span style="text-align:right;">Action</span>
          </div>
          ${items.map((item, idx) => {
            const p = window.ELAN_DATA.getProductById(item.productId);
            if (!p) return '';
            return `
              <div class="cart-row">
                <div class="cart-row__product">
                  <a href="product.html?id=${encodeURIComponent(p.id)}">
                    <img src="${p.images[0]}" alt="${p.name}" class="cart-row__img" loading="lazy">
                  </a>
                  <div>
                    <p class="product-card__category">${p.category}</p>
                    <a href="product.html?id=${encodeURIComponent(p.id)}" class="drawer-item__name" style="font-size:0.98rem;">${p.name}</a>
                    <p class="drawer-item__meta" style="margin-top:0.25rem;">${item.color} · Size ${item.size}</p>
                    <p class="drawer-item__meta" style="margin-top:0.15rem;">${fmt(p.price)} each</p>
                  </div>
                </div>
                <div>
                  <div class="qty-control qty-control--sm">
                    <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
                  </div>
                </div>
                <div style="font-weight:500;">${fmt(p.price * item.qty)}</div>
                <div style="text-align:right;">
                  <button type="button" class="drawer-item__remove" data-cart-remove="${idx}" aria-label="Remove ${p.name}">
                    <i data-lucide="trash-2" style="width:16px;height:16px;"></i>
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <aside class="summary-box">
          <h2 class="summary-box__title">Order Summary</h2>
          ${getCouponBoxHTML(subtotal, false)}
          <div class="summary-row" style="margin-top:0.5rem;"><span>Subtotal (${getItemCount()} items)</span><span>${fmt(subtotal)}</span></div>
          ${disc.valid ? `<div class="summary-row" style="color:var(--success);"><span>Coupon Discount (${disc.code})</span><span>−${fmt(disc.discount)}</span></div>` : ''}
          <div class="summary-row"><span>Estimated Shipping</span><span>${shipping === 0 ? 'Complimentary' : fmt(shipping)}</span></div>
          <div class="summary-row"><span>GST</span><span>Included</span></div>
          <div class="summary-row summary-row--total"><span>Total</span><span>${fmt(total)}</span></div>
          <a href="checkout.html" class="btn btn--primary btn--full mt-sm">Proceed to Checkout</a>
          <a href="shop.html" class="btn btn--outline btn--full btn--sm">Continue Shopping</a>
          <p style="font-size:0.72rem; color:var(--text-muted); text-align:center; margin-top:0.35rem;">
            Easy 14-day exchanges &amp; complimentary shipping over ₹1,999.
          </p>
        </aside>
      </div>

      <section class="section--sm mt-lg" style="border-top:1px solid var(--border);">
        <div class="section-header" style="border:none; margin-bottom:2rem; padding-bottom:0;">
          <div class="section-header__left">
            <span class="eyebrow">Curated Pairing</span>
            <h2 class="section-heading" style="font-size:2.1rem;">You May Also <em>Love</em></h2>
          </div>
        </div>
        <div class="products-grid" id="cartRecommendations"></div>
      </section>
    `;

    bindDrawerItemEvents(root);
    bindCouponEvents(root);
    const recEl = document.getElementById('cartRecommendations');
    if (recEl && window.ELAN && window.ELAN.renderProductCards) {
      window.ELAN.renderProductCards(recEl, recommended);
    }
    if (window.lucide) lucide.createIcons({ nodes: [root] });
  }

  window.ELAN_CART = {
    FREE_SHIPPING_THRESHOLD,
    STANDARD_SHIPPING_FEE,
    loadCart,
    saveCart,
    getItemCount,
    getSubtotal,
    getShippingFee,
    getCouponDiscount,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    updateCartBadges,
    openDrawer,
    closeDrawer,
    renderDrawer,
    renderCartPage,
    getShippingBarHTML,
  };
})();
