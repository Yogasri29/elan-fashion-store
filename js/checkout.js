/* ============================================================
   ÉLAN — Checkout Demonstration Flow
   Field validation, live order summary & confirmation state
   No real payment details are ever collected or processed.
   ============================================================ */

(function () {
  function initCheckout() {
    const root = document.getElementById('checkoutRoot');
    if (!root || !window.ELAN_DATA || !window.ELAN_CART) return;

    const items = window.ELAN_CART.loadCart();
    const fmt = window.ELAN_DATA.formatINR;

    if (items.length === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <i data-lucide="shopping-bag"></i>
          <h2 class="empty-state__title">Your bag is empty</h2>
          <p class="empty-state__text">Add pieces to your shopping bag before proceeding to checkout.</p>
          <a href="shop.html" class="btn btn--primary mt-sm">Explore Collection</a>
        </div>
      `;
      if (window.lucide) lucide.createIcons({ nodes: [root] });
      return;
    }

    const subtotal = window.ELAN_CART.getSubtotal();
    const disc = window.ELAN_MYNTRA ? window.ELAN_MYNTRA.calculateDiscount(subtotal) : { code: '', discount: 0, valid: false };
    const shipping = window.ELAN_CART.getShippingFee(subtotal);
    const total = Math.max(0, subtotal - disc.discount + shipping);

    root.innerHTML = `
      <div class="checkout-notice">
        <i data-lucide="info"></i>
        <div>
          <strong>Demonstration Checkout:</strong> This storefront is a portfolio showcase. No real payments are processed and no card or banking credentials are collected or stored.
        </div>
      </div>

      <form id="checkoutForm" novalidate class="checkout-layout">
        <div>
          <div class="form-section">
            <h2 class="form-section__title">Contact Information</h2>
            <div class="form-grid">
              <div class="form-field form-field--full">
                <label for="coName">Full Name *</label>
                <input id="coName" name="name" type="text" class="form-input" placeholder="Ananya Sharma" required>
                <span class="field-error" data-err="name"></span>
              </div>
              <div class="form-field">
                <label for="coEmail">Email Address *</label>
                <input id="coEmail" name="email" type="email" class="form-input" placeholder="ananya@example.com" required>
                <span class="field-error" data-err="email"></span>
              </div>
              <div class="form-field">
                <label for="coPhone">Phone Number (India) *</label>
                <input id="coPhone" name="phone" type="tel" class="form-input" placeholder="9876543210" maxlength="10" required>
                <span class="field-error" data-err="phone"></span>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h2 class="form-section__title">Shipping Address</h2>
            <div class="form-grid">
              <div class="form-field form-field--full">
                <label for="coAddress">Street Address &amp; Apartment *</label>
                <input id="coAddress" name="address" type="text" class="form-input" placeholder="14B, Linking Road, Bandra West" required>
                <span class="field-error" data-err="address"></span>
              </div>
              <div class="form-field">
                <label for="coCity">City *</label>
                <input id="coCity" name="city" type="text" class="form-input" placeholder="Mumbai" required>
                <span class="field-error" data-err="city"></span>
              </div>
              <div class="form-field">
                <label for="coState">State *</label>
                <select id="coState" name="state" class="form-select" required>
                  <option value="">Select state</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                </select>
                <span class="field-error" data-err="state"></span>
              </div>
              <div class="form-field">
                <label for="coPin">PIN Code *</label>
                <input id="coPin" name="pin" type="text" class="form-input" placeholder="400050" maxlength="6" required>
                <span class="field-error" data-err="pin"></span>
              </div>
              <div class="form-field">
                <label for="coNote">Delivery Note (Optional)</label>
                <input id="coNote" name="note" type="text" class="form-input" placeholder="Leave with security desk">
              </div>
            </div>
          </div>

          <div class="form-section">
            <h2 class="form-section__title">Payment Method (Demonstration)</h2>
            <div class="payment-options">
              <label class="payment-option is-selected">
                <input type="radio" name="payment" value="UPI (Demo)" checked>
                <div>
                  <p class="payment-option__title">UPI — Simulated Instant Pay</p>
                  <p class="payment-option__desc">No real UPI ID required for this demo order.</p>
                </div>
              </label>
              <label class="payment-option">
                <input type="radio" name="payment" value="Card (Demo)">
                <div>
                  <p class="payment-option__title">Credit / Debit Card — Simulated</p>
                  <p class="payment-option__desc">Card numbers are intentionally disabled in demo mode.</p>
                </div>
              </label>
              <label class="payment-option">
                <input type="radio" name="payment" value="Cash on Delivery (Demo)">
                <div>
                  <p class="payment-option__title">Cash on Delivery — Simulated</p>
                  <p class="payment-option__desc">Confirm your mock order without entering payment details.</p>
                </div>
              </label>
            </div>
          </div>

          <button type="submit" class="btn btn--primary btn--full">Place Demonstration Order — ${fmt(total)}</button>
        </div>

        <aside class="summary-box">
          <h2 class="summary-box__title">Order Summary</h2>
          <div style="display:flex; flex-direction:column; gap:0.9rem; margin-bottom:0.5rem;">
            ${items.map((item) => {
              const p = window.ELAN_DATA.getProductById(item.productId);
              if (!p) return '';
              return `
                <div style="display:grid; grid-template-columns:56px 1fr auto; gap:0.85rem; align-items:center;">
                  <img src="${p.images[0]}" alt="${p.name}" style="width:56px; aspect-ratio:3/4; object-fit:cover; background:var(--bg-card);">
                  <div>
                    <p style="font-size:0.84rem; font-weight:500; line-height:1.25;">${p.name}</p>
                    <p style="font-size:0.72rem; color:var(--text-muted);">${item.color} · ${item.size} × ${item.qty}</p>
                  </div>
                  <span style="font-size:0.84rem; font-weight:500;">${fmt(p.price * item.qty)}</span>
                </div>
              `;
            }).join('')}
          </div>
          <div style="border-top:1px solid var(--border); padding-top:0.85rem; display:flex; flex-direction:column; gap:0.65rem;">
            <div class="summary-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
            ${disc.valid ? `<div class="summary-row" style="color:var(--success);"><span>Coupon (${disc.code})</span><span>−${fmt(disc.discount)}</span></div>` : ''}
            <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Complimentary' : fmt(shipping)}</span></div>
            <div class="summary-row summary-row--total"><span>Total</span><span>${fmt(total)}</span></div>
          </div>
        </aside>
      </form>
    `;

    if (window.lucide) lucide.createIcons({ nodes: [root] });

    // Payment card visual state
    root.querySelectorAll('.payment-option input').forEach((radio) => {
      radio.addEventListener('change', () => {
        root.querySelectorAll('.payment-option').forEach((opt) => opt.classList.remove('is-selected'));
        radio.closest('.payment-option').classList.add('is-selected');
      });
    });

    const form = document.getElementById('checkoutForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      function setErr(name, msg) {
        const input = form.querySelector(`[name="${name}"]`);
        const err = form.querySelector(`[data-err="${name}"]`);
        if (input) input.classList.toggle('is-invalid', Boolean(msg));
        if (err) err.textContent = msg;
        if (msg) valid = false;
      }

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const address = form.address.value.trim();
      const city = form.city.value.trim();
      const state = form.state.value.trim();
      const pin = form.pin.value.trim();
      const payment = form.payment.value;

      setErr('name', name.length < 2 ? 'Please enter your full name.' : '');
      setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address.');
      setErr('phone', /^[6-9]\d{9}$/.test(phone) ? '' : 'Enter a valid 10-digit Indian mobile number.');
      setErr('address', address.length < 6 ? 'Enter your full delivery address.' : '');
      setErr('city', city.length < 2 ? 'Enter your city.' : '');
      setErr('state', state ? '' : 'Please choose a state.');
      setErr('pin', /^\d{6}$/.test(pin) ? '' : 'Enter a valid 6-digit PIN code.');

      if (!valid) {
        window.ELAN.showToast('Please review the highlighted fields', 'warn');
        return;
      }

      const orderRef = 'ELN-' + Math.floor(100000 + Math.random() * 900000);
      if (window.ELAN_MYNTRA) window.ELAN_MYNTRA.removeCoupon();
      window.ELAN_CART.clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });

      root.innerHTML = `
        <div class="order-confirmation page-enter">
          <div class="order-confirmation__icon"><i data-lucide="check"></i></div>
          <span class="eyebrow eyebrow--plain">Demonstration Order Confirmed</span>
          <h2 class="section-heading" style="font-size:clamp(2rem,4vw,3rem);">Thank You, <em>${name.split(' ')[0]}.</em></h2>
          <p class="body-lead" style="text-align:center;">
            Your simulated order <strong>${orderRef}</strong> has been created. A real payment was not processed—this confirmation demonstrates the complete ÉLAN checkout journey.
          </p>
          <div style="width:100%; max-width:460px; background:var(--bg-primary); padding:1.5rem; text-align:left; font-size:0.86rem; display:flex; flex-direction:column; gap:0.5rem; margin-top:0.5rem;">
            <div class="summary-row"><span>Order Reference</span><strong style="color:var(--text-primary);">${orderRef}</strong></div>
            <div class="summary-row"><span>Recipient</span><span>${name}</span></div>
            <div class="summary-row"><span>Delivery To</span><span>${city}, ${state} – ${pin}</span></div>
            <div class="summary-row"><span>Method</span><span>${payment}</span></div>
            <div class="summary-row summary-row--total"><span>Total (Simulated)</span><span>${fmt(total)}</span></div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:1rem; justify-content:center; margin-top:1rem;">
            <a href="shop.html" class="btn btn--primary">Continue Shopping</a>
            <a href="index.html" class="btn btn--outline">Back to Homepage</a>
          </div>
        </div>
      `;
      if (window.lucide) lucide.createIcons({ nodes: [root] });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCheckout);
  } else {
    initCheckout();
  }
})();
