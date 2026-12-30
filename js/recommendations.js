/* ============================================================
   ÉLAN — Rule-Based Personalized Recommendation Engine
   "ÉLAN STYLE DISCOVERY" + Similar Products + Affordable Alternatives
   Architected cleanly so a future AI API can replace scoreProduct().
   ============================================================ */

(function () {
  const PREFS_KEY = 'elan_style_prefs_v1';

  const COLOR_GROUPS = {
    'Ivory & White': ['ivory', 'white', 'cream', 'pearl', 'champagne'],
    'Black & Charcoal': ['black', 'charcoal', 'noir', 'obsidian'],
    'Earth & Beige': ['beige', 'sand', 'oatmeal', 'camel', 'taupe', 'espresso', 'chocolate', 'tan'],
    'Blue & Denim': ['navy', 'indigo', 'sky', 'blue'],
    'Pastel & Rose': ['rose', 'sage', 'olive'],
    'Jewel & Rich': ['wine', 'burgundy', 'ochre', 'mustard', 'gold'],
  };

  const STYLE_TAGS = {
    Minimalist: ['minimalist', 'linen', 'basic', 'everyday', 'structured', 'clean'],
    Classic: ['formal', 'office', 'tailored', 'suit', 'poplin', 'oxford', 'comfort'],
    Casual: ['casual', 'college', 'jeans', 'denim', 'hoodie', 'sneakers', 'summer'],
    Contemporary: ['wide-leg', 'oversized', 'sculptural', 'party', 'satin', 'coord'],
    Traditional: ['ethnic', 'saree', 'kurti', 'kurta', 'festive', 'chanderi', 'handloom'],
    SmartWorkwear: ['office', 'formal', 'blazer', 'trousers', 'shirt', 'loafers'],
  };

  function savePrefs(prefs) {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore */
    }
  }

  function loadPrefs() {
    try {
      return JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function clearPrefs() {
    try {
      localStorage.removeItem(PREFS_KEY);
    } catch {
      /* ignore */
    }
  }

  function scoreProduct(product, prefs) {
    let score = 0;
    const reasons = [];

    // Gender fit
    if (prefs.gender && prefs.gender !== 'Any') {
      if (product.gender === prefs.gender) {
        score += 35;
        reasons.push(prefs.gender);
      } else if (product.gender === 'Unisex' && prefs.gender !== 'Kids') {
        score += 20;
        reasons.push('Unisex');
      } else {
        return { score: -1, reasons: [] };
      }
    }

    // Age group fit
    if (prefs.ageGroup && prefs.ageGroup !== 'All Ages') {
      if ((product.ageGroups || []).includes(prefs.ageGroup)) {
        score += 22;
        reasons.push(prefs.ageGroup);
      } else {
        score -= 10;
      }
    }

    // Budget match
    const maxB = Number(prefs.budget) || 0;
    if (maxB > 0) {
      if (product.price <= maxB) {
        score += 28;
        reasons.push(`Under ₹${maxB.toLocaleString('en-IN')}`);
      } else if (product.price <= maxB * 1.25) {
        score += 5;
      } else {
        score -= 18;
      }
    }

    // Occasion
    if (prefs.occasion && prefs.occasion !== 'Any') {
      const occMatch =
        product.occasion.toLowerCase() === prefs.occasion.toLowerCase() ||
        (product.tags || []).some((t) => t.toLowerCase().includes(prefs.occasion.toLowerCase()));
      if (occMatch) {
        score += 22;
        reasons.push(prefs.occasion);
      }
    }

    // Style keyword affinity
    if (prefs.style && STYLE_TAGS[prefs.style]) {
      const kws = STYLE_TAGS[prefs.style];
      const hay = `${product.name} ${product.category} ${product.subcategory} ${product.material} ${(product.tags || []).join(' ')}`.toLowerCase();
      const hits = kws.filter((k) => hay.includes(k)).length;
      if (hits > 0) {
        score += Math.min(20, hits * 8);
        reasons.push(prefs.style);
      }
    }

    // Colour preference
    if (prefs.color && prefs.color !== 'Any' && COLOR_GROUPS[prefs.color]) {
      const matchColors = COLOR_GROUPS[prefs.color];
      const hasColor = product.colors.some((c) =>
        matchColors.some((mc) => c.name.toLowerCase().includes(mc))
      );
      if (hasColor) {
        score += 14;
        reasons.push(prefs.color.split('&')[0].trim());
      }
    }

    score += (product.popularity || 70) * 0.1;
    return { score, reasons: [...new Set(reasons)].slice(0, 3) };
  }

  function getRecommendations(prefs = {}) {
    const all = window.ELAN_DATA ? window.ELAN_DATA.PRODUCTS : [];
    const maxB = Number(prefs.budget) || 0;

    const scored = all
      .map((p) => {
        const res = scoreProduct(p, prefs);
        return { product: p, score: res.score, reasons: res.reasons };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    const recommended = scored.slice(0, 8);

    // Budget Picks (strictly <= selected budget)
    const budgetPool = all.filter((p) => {
      if (prefs.gender && prefs.gender !== 'Any' && p.gender !== prefs.gender && p.gender !== 'Unisex') return false;
      if (maxB > 0 && p.price > maxB) return false;
      return true;
    });
    const underBudget = [...budgetPool].sort((a, b) => b.popularity - a.popularity).slice(0, 4);

    // Cross-category Complete Your Look outfit builder
    const outfitCategories = ['Shirts', 'T-Shirts', 'Tops', 'Dresses', 'Kurtis', 'Sarees', 'Baby Clothing', 'Girls Clothing', 'Boys Clothing'];
    const bottomCategories = ['Jeans', 'Trousers', 'Shorts', 'Skirts', 'Schoolwear'];
    const footCategories = ['Footwear', 'Kids Footwear'];
    const accCategories = ['Bags', 'Handbags', 'Watches', 'Jewellery', 'Accessories', 'Belts', 'Sunglasses'];

    const pool = scored.map((s) => s.product);
    const outfit = [];
    const usedIds = new Set();

    function pickFrom(cats) {
      const match = pool.find((p) => cats.includes(p.category) && !usedIds.has(p.id));
      if (match) { outfit.push(match); usedIds.add(match.id); }
    }
    pickFrom(outfitCategories);
    pickFrom(bottomCategories);
    pickFrom(footCategories);
    pickFrom(accCategories);
    if (outfit.length < 4) {
      for (const p of pool) {
        if (outfit.length >= 4) break;
        if (!usedIds.has(p.id)) { outfit.push(p); usedIds.add(p.id); }
      }
    }

    // Affordable Alternatives (lowest priced in same gender/segment)
    const affordable = [...all]
      .filter((p) => !prefs.gender || prefs.gender === 'Any' || p.gender === prefs.gender || p.gender === 'Unisex')
      .sort((a, b) => a.price - b.price)
      .slice(0, 4);

    return {
      recommended,
      underBudget,
      outfit,
      affordable,
      engine: 'rule-based-v1', // Placeholder flag for future AI API swap
    };
  }

  function getSimilarProducts(product, limit = 4) {
    const all = window.ELAN_DATA ? window.ELAN_DATA.PRODUCTS : [];
    return all
      .filter((p) => p.id !== product.id)
      .map((p) => {
        let s = 0;
        if (p.category === product.category) s += 40;
        if (p.gender === product.gender) s += 25;
        if (p.occasion === product.occasion) s += 15;
        if (p.material === product.material) s += 10;
        const diff = Math.abs(p.price - product.price);
        if (diff <= 600) s += 10;
        return { p, s };
      })
      .sort((a, b) => b.s - a.s)
      .slice(0, limit)
      .map((x) => x.p);
  }

  function getAffordableAlternatives(product, limit = 4) {
    const all = window.ELAN_DATA ? window.ELAN_DATA.PRODUCTS : [];
    return all
      .filter((p) => p.id !== product.id && p.price < product.price && (p.category === product.category || p.gender === product.gender))
      .sort((a, b) => (a.category === product.category ? -1 : 1) - (b.category === product.category ? -1 : 1) || a.price - b.price)
      .slice(0, limit);
  }

  function getCompleteLookWithAlternatives(product) {
    const all = window.ELAN_DATA ? window.ELAN_DATA.PRODUCTS : [];
    const baseIds = product.completeLook || [];
    let primary = baseIds.map(window.ELAN_DATA.getProductById).filter(Boolean);

    // Ensure diverse categories (e.g., outfit + footwear + bag + jewellery/accessory)
    const wantedGroups = [['Handbags', 'Bags'], ['Footwear', 'Kids Footwear'], ['Jewellery', 'Accessories', 'Watches', 'Sunglasses', 'Belts']];
    const usedIds = new Set([product.id, ...primary.map((x) => x.id)]);
    for (const grp of wantedGroups) {
      if (primary.length >= 4) break;
      const alreadyHas = primary.some((p) => grp.includes(p.category));
      if (!alreadyHas) {
        const candidate = all.find(
          (p) =>
            !usedIds.has(p.id) &&
            grp.includes(p.category) &&
            (p.gender === product.gender || p.gender === 'Unisex')
        );
        if (candidate) {
          primary.push(candidate);
          usedIds.add(candidate.id);
        }
      }
    }
    if (primary.length < 3) {
      for (const p of all) {
        if (primary.length >= 4) break;
        if (!usedIds.has(p.id) && (p.gender === product.gender || p.gender === 'Unisex')) {
          primary.push(p);
          usedIds.add(p.id);
        }
      }
    }
    primary = primary.slice(0, 4);

    // Budget alternatives: cheapest piece in the same category for each look slot
    const budgetSwap = primary.map((item) => {
      const cheaper = all
        .filter((p) => p.category === item.category && p.id !== item.id && p.price < item.price && (p.gender === item.gender || p.gender === 'Unisex'))
        .sort((a, b) => a.price - b.price)[0];
      return cheaper || item;
    });

    return { primary, budgetSwap };
  }

  window.ELAN_RECO = {
    COLOR_GROUPS,
    STYLE_TAGS,
    savePrefs,
    loadPrefs,
    clearPrefs,
    getRecommendations,
    getSimilarProducts,
    getAffordableAlternatives,
    getCompleteLookWithAlternatives,
  };
})();
