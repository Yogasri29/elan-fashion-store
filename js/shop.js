/* ============================================================
   ÉLAN — Universal Shop Collection Controller
   Multi-facet filtering: Gender, Age, Category, Budget, Min/Max Price,
   Size, Colour, Material, Brand, Occasion, Availability, Discount,
   Natural-Language Search, Sorting & Mobile Filter Drawer.
   ============================================================ */

(function () {
  function initShop() {
    const grid = document.getElementById('shopProductsGrid');
    if (!grid || !window.ELAN_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const budgetParam = params.get('budget') || '';

    const state = {
      gender: params.get('gender') || 'All',
      ageGroup: params.get('age') || 'All Ages',
      category: params.get('category') || 'All',
      occasion: params.get('occasion') || 'All',
      material: params.get('material') || 'All',
      brand: params.get('brand') || 'All',
      search: params.get('q') || '',
      minPrice: params.get('minPrice') ? Number(params.get('minPrice')) : 0,
      maxPrice: budgetParam === 'premium' ? 10000 : (budgetParam ? Number(budgetParam) : (params.get('maxPrice') ? Number(params.get('maxPrice')) : 10000)),
      budgetTier: budgetParam,
      size: '',
      color: '',
      inStockOnly: false,
      onSaleOnly: params.get('sale') === '1',
      sort: params.get('sort') || 'featured',
    };

    if (budgetParam === 'premium') state.minPrice = 2000;

    const genderTabs = document.getElementById('genderTabs');
    const budgetPills = document.getElementById('budgetPills');
    const catSelect = document.getElementById('categoryFilterSelect');
    const ageSelect = document.getElementById('ageFilterSelect');
    const occasionSelect = document.getElementById('occasionFilterSelect');
    const materialSelect = document.getElementById('materialFilterSelect');
    const brandSelect = document.getElementById('brandFilterSelect');
    const searchInput = document.getElementById('shopSearchInput');
    const minPriceInput = document.getElementById('minPriceInput');
    const maxPriceInput = document.getElementById('maxPriceInput');
    const sizeContainer = document.getElementById('sizeFilters');
    const colorContainer = document.getElementById('colorFilters');
    const stockCheck = document.getElementById('inStockCheck');
    const saleCheck = document.getElementById('onSaleCheck');
    const sortSelect = document.getElementById('sortSelect');
    const countEl = document.getElementById('shopResultCount');
    const activeTagsEl = document.getElementById('activeFilters');
    const clearBtn = document.getElementById('clearFiltersBtn');
    const applyBtn = document.getElementById('applyFiltersBtn');
    const mobileToggle = document.getElementById('mobileFilterToggle');
    const closeDrawerBtn = document.getElementById('closeFiltersBtn');
    const sidebar = document.getElementById('filtersSidebar');
    const backdrop = document.getElementById('filtersBackdrop');
    const catQuickPills = document.getElementById('categoryPills');

    // Gender tabs
    if (genderTabs) {
      genderTabs.innerHTML = window.ELAN_DATA.GENDERS.map(
        (g) => `<button type="button" class="segment-tab ${state.gender === g ? 'is-active' : ''}" data-gender="${g}">${g === 'Kids' ? 'Kids & Baby' : g}</button>`
      ).join('');
      genderTabs.querySelectorAll('[data-gender]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.gender = btn.dataset.gender;
          render();
        });
      });
    }

    // Budget pills
    const budgets = [
      { id: '', label: 'All Budgets' },
      { id: '299', label: 'Under ₹299' },
      { id: '499', label: 'Under ₹499' },
      { id: '999', label: 'Under ₹999' },
      { id: '1499', label: 'Under ₹1,499' },
      { id: '1999', label: 'Under ₹1,999' },
      { id: 'premium', label: 'Premium ₹2,000+' },
    ];
    if (budgetPills) {
      budgetPills.innerHTML = budgets.map(
        (b) => `<button type="button" class="pill ${state.budgetTier === b.id ? 'is-active' : ''}" data-budget="${b.id}">${b.label}</button>`
      ).join('');
      budgetPills.querySelectorAll('[data-budget]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.budget;
          state.budgetTier = val;
          if (val === 'premium') {
            state.minPrice = 2000;
            state.maxPrice = 10000;
          } else if (val) {
            state.minPrice = 0;
            state.maxPrice = Number(val);
          } else {
            state.minPrice = 0;
            state.maxPrice = 10000;
          }
          if (minPriceInput) minPriceInput.value = state.minPrice || '';
          if (maxPriceInput) maxPriceInput.value = state.maxPrice < 10000 ? state.maxPrice : '';
          render();
        });
      });
    }

    // Quick category pills row
    if (catQuickPills) {
      const topCats = ['All', 'Dresses', 'Tops', 'Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Sarees', 'Kurtis', 'Footwear', 'Handbags', 'Bags', 'Baby Clothing', 'Schoolwear', 'Watches', 'Jewellery', 'Beauty & Lifestyle'];
      catQuickPills.innerHTML = topCats
        .filter((c) => window.ELAN_DATA.CATEGORIES.includes(c))
        .map((cat) => `<button type="button" class="pill ${state.category === cat ? 'is-active' : ''}" data-cat="${cat}">${cat}</button>`)
        .join('');
      catQuickPills.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.category = btn.dataset.cat;
          if (catSelect) catSelect.value = state.category;
          render();
        });
      });
    }

    function populateSelect(el, items, current, onChange) {
      if (!el) return;
      el.innerHTML = items.map((x) => `<option value="${x}" ${x === current ? 'selected' : ''}>${x}</option>`).join('');
      el.addEventListener('change', () => onChange(el.value));
    }
    populateSelect(catSelect, window.ELAN_DATA.CATEGORIES, state.category, (v) => { state.category = v; render(); });
    populateSelect(ageSelect, window.ELAN_DATA.AGE_GROUPS, state.ageGroup, (v) => { state.ageGroup = v; render(); });
    populateSelect(occasionSelect, window.ELAN_DATA.OCCASIONS, state.occasion, (v) => { state.occasion = v; render(); });
    populateSelect(materialSelect, window.ELAN_DATA.MATERIALS, state.material, (v) => { state.material = v; render(); });
    populateSelect(brandSelect, window.ELAN_DATA.BRANDS, state.brand, (v) => { state.brand = v; render(); });

    // Sizes
    const allSizes = ['0-6M', '6-12M', '1-2Y', '2-3Y', '4-5Y', '6-7Y', '8-10Y', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'One Size'];
    if (sizeContainer) {
      sizeContainer.innerHTML = allSizes
        .map((s) => `<button type="button" class="size-chip" data-filter-size="${s}">${s}</button>`)
        .join('');
      sizeContainer.querySelectorAll('[data-filter-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.size = state.size === btn.dataset.filterSize ? '' : btn.dataset.filterSize;
          render();
        });
      });
    }

    // Colour Palette
    const colorPalette = [
      { label: 'Ivory', match: ['ivory', 'white', 'cream', 'pearl'], hex: '#F2ECE1' },
      { label: 'Sand', match: ['sand', 'oatmeal', 'beige', 'taupe'], hex: '#CBB8A0' },
      { label: 'Camel', match: ['camel', 'tan', 'ochre', 'gold'], hex: '#B98D63' },
      { label: 'Brown', match: ['espresso', 'chocolate'], hex: '#4B362A' },
      { label: 'Black', match: ['black', 'charcoal', 'noir'], hex: '#1B1B1B' },
      { label: 'Blue', match: ['navy', 'indigo', 'sky'], hex: '#37506E' },
      { label: 'Rose', match: ['rose', 'wine', 'burgundy'], hex: '#B4797D' },
      { label: 'Green', match: ['olive', 'sage'], hex: '#7D8768' },
    ];
    if (colorContainer) {
      colorContainer.innerHTML = colorPalette
        .map((c) => `<button type="button" class="color-chip" style="background-color:${c.hex};" data-filter-color="${c.label}" title="${c.label}" aria-label="Filter by ${c.label}"></button>`)
        .join('');
      colorContainer.querySelectorAll('[data-filter-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.color = state.color === btn.dataset.filterColor ? '' : btn.dataset.filterColor;
          render();
        });
      });
    }

    if (searchInput) {
      searchInput.value = state.search;
      searchInput.addEventListener('input', () => {
        state.search = searchInput.value;
        render();
      });
    }
    if (minPriceInput) {
      minPriceInput.value = state.minPrice || '';
      minPriceInput.addEventListener('input', () => {
        state.minPrice = Number(minPriceInput.value) || 0;
        state.budgetTier = '';
        render();
      });
    }
    if (maxPriceInput) {
      maxPriceInput.value = state.maxPrice < 10000 ? state.maxPrice : '';
      maxPriceInput.addEventListener('input', () => {
        state.maxPrice = Number(maxPriceInput.value) || 10000;
        state.budgetTier = '';
        render();
      });
    }
    if (stockCheck) stockCheck.addEventListener('change', () => { state.inStockOnly = stockCheck.checked; render(); });
    if (saleCheck) {
      saleCheck.checked = state.onSaleOnly;
      saleCheck.addEventListener('change', () => { state.onSaleOnly = saleCheck.checked; render(); });
    }
    if (sortSelect) {
      sortSelect.value = state.sort;
      sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; render(); });
    }

    function openFilterDrawer() {
      if (sidebar) sidebar.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      window.ELAN.syncBodyLock();
    }
    function closeFilterDrawer() {
      if (sidebar) sidebar.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      window.ELAN.syncBodyLock();
    }
    if (mobileToggle) mobileToggle.addEventListener('click', openFilterDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeFilterDrawer);
    if (backdrop) backdrop.addEventListener('click', closeFilterDrawer);
    if (applyBtn) applyBtn.addEventListener('click', () => { render(); closeFilterDrawer(); });
    if (clearBtn) clearBtn.addEventListener('click', resetAll);

    function resetAll() {
      state.gender = 'All';
      state.ageGroup = 'All Ages';
      state.category = 'All';
      state.occasion = 'All';
      state.material = 'All';
      state.brand = 'All';
      state.search = '';
      state.minPrice = 0;
      state.maxPrice = 10000;
      state.budgetTier = '';
      state.size = '';
      state.color = '';
      state.inStockOnly = false;
      state.onSaleOnly = false;
      state.sort = 'featured';
      if (searchInput) searchInput.value = '';
      if (minPriceInput) minPriceInput.value = '';
      if (maxPriceInput) maxPriceInput.value = '';
      if (catSelect) catSelect.value = 'All';
      if (ageSelect) ageSelect.value = 'All Ages';
      if (occasionSelect) occasionSelect.value = 'All';
      if (materialSelect) materialSelect.value = 'All';
      if (brandSelect) brandSelect.value = 'All';
      if (stockCheck) stockCheck.checked = false;
      if (saleCheck) saleCheck.checked = false;
      if (sortSelect) sortSelect.value = 'featured';
      render();
    }

    function render() {
      if (genderTabs) genderTabs.querySelectorAll('[data-gender]').forEach((b) => b.classList.toggle('is-active', b.dataset.gender === state.gender));
      if (budgetPills) budgetPills.querySelectorAll('[data-budget]').forEach((b) => b.classList.toggle('is-active', b.dataset.budget === state.budgetTier));
      if (catQuickPills) catQuickPills.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b.dataset.cat === state.category));
      if (sizeContainer) sizeContainer.querySelectorAll('[data-filter-size]').forEach((b) => b.classList.toggle('is-active', b.dataset.filterSize === state.size));
      if (colorContainer) colorContainer.querySelectorAll('[data-filter-color]').forEach((b) => b.classList.toggle('is-active', b.dataset.filterColor === state.color));

      // Start with natural-language search engine if query entered
      let basePool = window.ELAN_DATA.PRODUCTS;
      let parsedSearchChips = [];
      if (state.search.trim() && window.ELAN_SEARCH) {
        const sres = window.ELAN_SEARCH.search(state.search.trim(), basePool);
        basePool = sres.results;
        parsedSearchChips = window.ELAN_SEARCH.formatParsedChips(sres.parsed);
      }

      const colorDef = colorPalette.find((c) => c.label === state.color);
      let list = basePool.filter((p) => {
        if (state.gender !== 'All' && p.gender !== state.gender && !(state.gender !== 'Kids' && p.gender === 'Unisex')) return false;
        if (state.ageGroup !== 'All Ages' && !(p.ageGroups || []).includes(state.ageGroup)) return false;
        if (state.category !== 'All' && p.category !== state.category) return false;
        if (state.occasion !== 'All' && p.occasion !== state.occasion) return false;
        if (state.material !== 'All' && p.material !== state.material) return false;
        if (state.brand !== 'All' && p.brand !== state.brand) return false;
        if (p.price < state.minPrice || p.price > state.maxPrice) return false;
        if (state.size && !p.sizes.includes(state.size)) return false;
        if (state.inStockOnly && p.stockStatus !== 'In Stock') return false;
        if (state.onSaleOnly && !(p.discount > 0)) return false;
        if (colorDef) {
          const hit = p.colors.some((pc) => colorDef.match.some((kw) => pc.name.toLowerCase().includes(kw)));
          if (!hit) return false;
        }
        return true;
      });

      if (state.sort === 'newest') list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity);
      else if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
      else if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
      else if (state.sort === 'popular') list = [...list].sort((a, b) => b.popularity - a.popularity);
      else if (state.sort === 'discount') list = [...list].sort((a, b) => (b.discount || 0) - (a.discount || 0));

      if (countEl) countEl.textContent = `Showing ${list.length} of ${window.ELAN_DATA.PRODUCTS.length} pieces`;

      // Active filter chips
      if (activeTagsEl) {
        const tags = [];
        if (state.gender !== 'All') tags.push({ key: 'gender', label: state.gender });
        if (state.ageGroup !== 'All Ages') tags.push({ key: 'ageGroup', label: state.ageGroup });
        if (state.category !== 'All') tags.push({ key: 'category', label: state.category });
        if (state.occasion !== 'All') tags.push({ key: 'occasion', label: state.occasion });
        if (state.material !== 'All') tags.push({ key: 'material', label: state.material });
        if (state.brand !== 'All') tags.push({ key: 'brand', label: state.brand });
        if (state.search.trim()) tags.push({ key: 'search', label: `"${state.search.trim()}"` });
        if (state.minPrice > 0) tags.push({ key: 'minPrice', label: `Min ₹${state.minPrice.toLocaleString('en-IN')}` });
        if (state.maxPrice < 10000) tags.push({ key: 'maxPrice', label: `Max ₹${state.maxPrice.toLocaleString('en-IN')}` });
        if (state.size) tags.push({ key: 'size', label: `Size ${state.size}` });
        if (state.color) tags.push({ key: 'color', label: state.color });
        if (state.inStockOnly) tags.push({ key: 'inStockOnly', label: 'In Stock' });
        if (state.onSaleOnly) tags.push({ key: 'onSaleOnly', label: 'On Sale' });

        activeTagsEl.innerHTML = tags
          .map((t) => `<span class="active-filter-tag">${t.label} <button type="button" data-remove-tag="${t.key}" aria-label="Remove ${t.label}">×</button></span>`)
          .join('') +
          (parsedSearchChips.length ? `<span class="search-chip" style="background:transparent; border:1px dashed var(--accent); color:var(--accent-dark);">Smart Match: ${parsedSearchChips.join(' · ')}</span>` : '');

        activeTagsEl.querySelectorAll('[data-remove-tag]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const k = btn.dataset.removeTag;
            if (k === 'gender') state.gender = 'All';
            if (k === 'ageGroup') { state.ageGroup = 'All Ages'; if (ageSelect) ageSelect.value = 'All Ages'; }
            if (k === 'category') { state.category = 'All'; if (catSelect) catSelect.value = 'All'; }
            if (k === 'occasion') { state.occasion = 'All'; if (occasionSelect) occasionSelect.value = 'All'; }
            if (k === 'material') { state.material = 'All'; if (materialSelect) materialSelect.value = 'All'; }
            if (k === 'brand') { state.brand = 'All'; if (brandSelect) brandSelect.value = 'All'; }
            if (k === 'search') { state.search = ''; if (searchInput) searchInput.value = ''; }
            if (k === 'minPrice') { state.minPrice = 0; state.budgetTier = ''; if (minPriceInput) minPriceInput.value = ''; }
            if (k === 'maxPrice') { state.maxPrice = 10000; state.budgetTier = ''; if (maxPriceInput) maxPriceInput.value = ''; }
            if (k === 'size') state.size = '';
            if (k === 'color') state.color = '';
            if (k === 'inStockOnly') { state.inStockOnly = false; if (stockCheck) stockCheck.checked = false; }
            if (k === 'onSaleOnly') { state.onSaleOnly = false; if (saleCheck) saleCheck.checked = false; }
            render();
          });
        });
      }

      if (list.length === 0) {
        const altSuggestions = [...window.ELAN_DATA.PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 3);
        grid.className = '';
        grid.innerHTML = `
          <div class="empty-state">
            <i data-lucide="sparkles"></i>
            <h2 class="empty-state__title">No exact matches found</h2>
            <p class="empty-state__text">Try relaxing a filter or clearing your budget cap to discover more from our 108-piece collection.</p>
            <button type="button" class="btn btn--primary btn--sm mt-sm" id="emptyResetBtn">Clear All Filters</button>
          </div>
          <div class="mt-md">
            <p class="eyebrow eyebrow--plain" style="margin-bottom:1rem;">Popular Alternatives</p>
            <div class="products-grid products-grid--3" id="shopAltGrid"></div>
          </div>
        `;
        if (window.lucide) lucide.createIcons({ nodes: [grid] });
        const emptyReset = document.getElementById('emptyResetBtn');
        if (emptyReset) emptyReset.addEventListener('click', resetAll);
        window.ELAN.renderProductCards(document.getElementById('shopAltGrid'), altSuggestions);
        return;
      }

      grid.className = 'products-grid products-grid--3';
      window.ELAN.renderProductCards(grid, list);
    }

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShop);
  } else {
    initShop();
  }
})();
