/* ============================================================
   ÉLAN — Universal Natural-Language & Typo-Tolerant Search Engine
   Searches all 108+ catalog items across every product field.
   Supports price extraction ("under ₹500"), gender, age ("over 50",
   "baby"), colour, occasion, material, synonyms & Levenshtein typos.
   ============================================================ */

(function () {
  const RECENT_KEY = 'elan_recent_searches_v1';

  const POPULAR_SEARCHES = [
    'Black shirt under ₹500',
    "Men's formal shoes",
    'Baby clothes under ₹800',
    "Women's partywear",
    'Cotton sarees under ₹2,000',
    'Kids school shoes',
    'Comfortable trousers over 50',
    'White sneakers',
  ];

  const SYNONYMS = {
    sari: 'saree',
    saris: 'saree',
    sarees: 'saree',
    kurti: 'kurti',
    kurtis: 'kurti',
    kurtas: 'kurta',
    pants: 'trousers',
    pant: 'trousers',
    slacks: 'trousers',
    chinos: 'trousers',
    shoes: 'footwear',
    shoe: 'footwear',
    sneekers: 'sneakers',
    sneaker: 'sneakers',
    heels: 'heels',
    loafers: 'loafers',
    tees: 't-shirt',
    tshirt: 't-shirt',
    tshirts: 't-shirt',
    tee: 't-shirt',
    bags: 'bag',
    handbag: 'handbags',
    purse: 'bag',
    tote: 'tote',
    jewelery: 'jewellery',
    jewelry: 'jewellery',
    shades: 'sunglasses',
    specs: 'sunglasses',
    partywear: 'party',
    ethnicwear: 'ethnic',
    schoolwear: 'school',
    uniform: 'school',
    infants: 'baby',
    infant: 'baby',
    newborn: 'baby',
    toddler: 'toddler',
    senior: '50+',
    seniors: '50+',
    elderly: '50+',
    adults: 'adult',
    blazer: 'blazer',
    blazers: 'blazer',
    blazr: 'blazer',
    dres: 'dress',
    dresses: 'dress',
    jeans: 'jeans',
    denim: 'jeans',
    watch: 'watches',
    watches: 'watches',
    perfume: 'fragrance',
    skincare: 'serum',
    makeup: 'lipstick',
    cosmetics: 'beauty',
  };

  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'for', 'with', 'and', 'or', 'in', 'of', 'to', 'on', 'at', 'by',
    'under', 'below', 'less', 'than', 'above', 'over', 'rs', 'inr', 'rupees', 'price',
    'clothes', 'clothing', 'wear', 'outfit', 'outfits', 'items', 'products', 'me', 'show',
  ]);

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[a.length][b.length];
  }

  function buildVocabulary(products) {
    const vocab = new Set();
    products.forEach((p) => {
      const str = `${p.name} ${p.brand} ${p.category} ${p.subcategory} ${p.material} ${p.occasion} ${(p.tags || []).join(' ')} ${p.colors.map((c) => c.name).join(' ')}`;
      str.toLowerCase().split(/[^a-z0-9+]+/).forEach((tok) => {
        if (tok.length >= 3) vocab.add(tok);
      });
    });
    return Array.from(vocab);
  }

  let cachedVocab = null;
  function getVocab() {
    if (!cachedVocab && window.ELAN_DATA) {
      cachedVocab = buildVocabulary(window.ELAN_DATA.PRODUCTS);
    }
    return cachedVocab || [];
  }

  function correctWord(word) {
    if (!word || word.length < 4) return null;
    if (SYNONYMS[word]) return SYNONYMS[word];
    const vocab = getVocab();
    if (vocab.includes(word)) return null;
    let best = null;
    let bestDist = word.length <= 5 ? 1 : 2;
    for (const v of vocab) {
      if (Math.abs(v.length - word.length) > bestDist) continue;
      const d = levenshtein(word, v);
      if (d > 0 && d <= bestDist) {
        bestDist = d;
        best = v;
      }
    }
    return best;
  }

  function parseQuery(rawQuery) {
    const original = (rawQuery || '').trim();
    let q = original.toLowerCase();
    const parsed = {
      original,
      maxPrice: null,
      minPrice: null,
      gender: null,
      ageGroup: null,
      occasion: null,
      material: null,
      color: null,
      categoryHint: null,
      keywords: [],
      corrections: [],
    };

    // Extract "under ₹500" / "below 2000" / "under 2,000"
    const underMatch = q.match(/(?:under|below|less than|upto|up to|max|<=?)\s*(?:₹|rs\.?|inr)?\s*([\d,]+)/i);
    if (underMatch) {
      parsed.maxPrice = Number(underMatch[1].replace(/,/g, ''));
      q = q.replace(underMatch[0], ' ');
    }

    // Extract "above ₹1000" (only if currency or price cue present so "over 50" is age!)
    const abovePriceMatch = q.match(/(?:above|min|>=?)\s*(?:₹|rs\.?|inr)\s*([\d,]+)/i);
    if (abovePriceMatch) {
      parsed.minPrice = Number(abovePriceMatch[1].replace(/,/g, ''));
      q = q.replace(abovePriceMatch[0], ' ');
    }

    // Extract age cues ("over 50", "50+", "0-12 months", "baby", "toddler", "teen")
    if (/\b(?:over\s*50|above\s*50|50\+|senior|elderly|mature)\b/i.test(q)) {
      parsed.ageGroup = '50+ years';
      q = q.replace(/\b(?:over\s*50|above\s*50|50\+|adults?\s*over\s*50|senior|seniors|elderly)\b/gi, ' ');
    } else if (/\b(?:baby|newborn|infant|0\s*[-–]\s*12\s*m(?:onths?)?)\b/i.test(q)) {
      parsed.gender = 'Kids';
      parsed.ageGroup = '0–12 months';
    } else if (/\b(?:toddler|1\s*[-–]\s*3\s*y(?:ears?)?)\b/i.test(q)) {
      parsed.gender = 'Kids';
      parsed.ageGroup = '1–3 years';
    } else if (/\b(?:teen|teenager|13\s*[-–]\s*17)\b/i.test(q)) {
      parsed.ageGroup = '13–17 years';
    }

    // Extract gender
    if (/\b(?:women|womens|women's|woman|ladies|female|girlfriend)\b/i.test(q)) {
      parsed.gender = 'Women';
      q = q.replace(/\b(?:women|womens|women's|woman|ladies|female)\b/gi, ' ');
    } else if (/\b(?:men|mens|men's|man|male|guys|boyfriend)\b/i.test(q)) {
      parsed.gender = 'Men';
      q = q.replace(/\b(?:men|mens|men's|man|male|guys)\b/gi, ' ');
    } else if (/\b(?:kids|kid|child|children|boys|boy|girls|girl)\b/i.test(q)) {
      parsed.gender = 'Kids';
      // keep boys/girls as keyword for narrowing inside kids
      q = q.replace(/\b(?:kids|kid|child|children)\b/gi, ' ');
    } else if (/\bunisex\b/i.test(q)) {
      parsed.gender = 'Unisex';
      q = q.replace(/\bunisex\b/gi, ' ');
    }

    // Extract occasion hints
    const occMap = [
      [/\b(?:party|partywear|cocktail|evening)\b/i, 'Party'],
      [/\b(?:formal|office|workwear|executive)\b/i, 'Office'],
      [/\b(?:festive|wedding|diwali|ethnic)\b/i, 'Festive'],
      [/\b(?:school|schoolwear|uniform)\b/i, 'School'],
      [/\b(?:college|casual|campus)\b/i, 'Casual'],
      [/\b(?:travel|vacation|resort)\b/i, 'Travel'],
    ];
    for (const [re, occ] of occMap) {
      if (re.test(q)) {
        parsed.occasion = occ;
        break;
      }
    }

    // Extract colour hints
    const colorWords = ['black', 'white', 'ivory', 'cream', 'beige', 'sand', 'camel', 'brown', 'espresso', 'navy', 'blue', 'indigo', 'grey', 'gray', 'charcoal', 'olive', 'sage', 'rose', 'pink', 'gold', 'silver', 'wine', 'burgundy', 'tan'];
    for (const c of colorWords) {
      if (new RegExp(`\\b${c}\\b`, 'i').test(q)) {
        parsed.color = c === 'gray' ? 'grey' : c;
        break;
      }
    }

    // Tokenize remaining keywords
    const tokens = q.split(/[^a-z0-9₹+]+/).filter(Boolean);
    tokens.forEach((rawTok) => {
      if (STOP_WORDS.has(rawTok) || rawTok.length < 2) return;
      const mapped = SYNONYMS[rawTok] || rawTok;
      if (mapped !== rawTok && !parsed.corrections.includes(mapped)) {
        parsed.corrections.push(mapped);
      } else if (!SYNONYMS[rawTok]) {
        const fuzzy = correctWord(rawTok);
        if (fuzzy) parsed.corrections.push(fuzzy);
      }
      parsed.keywords.push(mapped);
    });

    return parsed;
  }

  function search(rawQuery, products = null) {
    const all = products || (window.ELAN_DATA ? window.ELAN_DATA.PRODUCTS : []);
    const parsed = parseQuery(rawQuery);
    if (!parsed.original) {
      return { results: all, parsed, didFallback: false, suggestions: [] };
    }

    const scored = [];
    for (const p of all) {
      let score = 0;

      // Hard budget constraint
      if (parsed.maxPrice !== null && p.price > parsed.maxPrice) continue;
      if (parsed.minPrice !== null && p.price < parsed.minPrice) continue;

      // Gender preference (soft boost if Unisex)
      if (parsed.gender) {
        if (p.gender === parsed.gender) score += 26;
        else if (p.gender === 'Unisex' && parsed.gender !== 'Kids') score += 14;
        else if (parsed.gender === 'Kids' && p.tags.includes('school') && p.gender === 'Unisex') score += 16;
        else continue;
      }

      // Age group filter
      if (parsed.ageGroup) {
        const hasAge = (p.ageGroups || []).some((ag) => ag.toLowerCase() === parsed.ageGroup.toLowerCase());
        const hasTag = (p.tags || []).some((t) => t.includes('50+') && parsed.ageGroup === '50+ years');
        if (hasAge || hasTag) score += 24;
        else continue;
      }

      const nameL = p.name.toLowerCase();
      const catL = `${p.category} ${p.subcategory}`.toLowerCase();
      const matL = p.material.toLowerCase();
      const occL = p.occasion.toLowerCase();
      const colL = p.colors.map((c) => c.name.toLowerCase()).join(' ');
      const tagsL = (p.tags || []).join(' ').toLowerCase();
      const hay = `${nameL} ${p.brand.toLowerCase()} ${catL} ${p.gender.toLowerCase()} ${(p.ageGroups || []).join(' ').toLowerCase()} ${colL} ${p.sizes.join(' ').toLowerCase()} ${matL} ${occL} ${p.description.toLowerCase()} ${tagsL} ${p.price}`;

      const nonColorOcc = parsed.keywords.filter((k) => k !== parsed.color && k !== (parsed.occasion || '').toLowerCase());
      if (parsed.occasion && (occL.includes(parsed.occasion.toLowerCase()) || tagsL.includes(parsed.occasion.toLowerCase()))) {
        score += 24;
      } else if (parsed.occasion && nonColorOcc.length === 0) {
        // Pure occasion query like "Women's partywear" should only match relevant occasion pieces
        continue;
      }
      if (parsed.color && colL.includes(parsed.color)) {
        score += 22;
      }

      // Keyword scoring (strictly tighten when a specific garment word like saree/shirt/shoe is used)
      let matchedKeywords = 0;
      const expandedKeys = [...new Set([...parsed.keywords, ...parsed.corrections])];
      const garmentKeys = ['saree', 'kurti', 'kurta', 'dress', 'shirt', 't-shirt', 'jeans', 'trousers', 'skirt', 'shorts', 'jacket', 'blazer', 'suit', 'footwear', 'heels', 'loafers', 'sneakers', 'bag', 'tote', 'watch', 'watches', 'sunglasses', 'belt', 'wallet', 'romper', 'hoodie', 'school'];
      const requestedGarments = parsed.keywords.filter((k) => garmentKeys.includes(k));
      if (requestedGarments.length > 0) {
        const garmentMatch = requestedGarments.some((g) => nameL.includes(g) || catL.includes(g) || tagsL.split(/\s+/).includes(g));
        if (!garmentMatch) continue;
      }

      if (parsed.keywords.length > 0) {
        for (const kw of parsed.keywords) {
          if (kw.length < 2) continue;
          const fuzzy = correctWord(kw);
          if (nameL.includes(kw)) { score += 28; matchedKeywords++; }
          else if (catL.includes(kw)) { score += 24; matchedKeywords++; }
          else if (tagsL.includes(kw)) { score += 18; matchedKeywords++; }
          else if (matL.includes(kw) || colL.includes(kw) || occL.includes(kw)) { score += 14; matchedKeywords++; }
          else if (hay.includes(kw)) { score += 10; matchedKeywords++; }
          else if (fuzzy && hay.includes(fuzzy)) { score += 9; matchedKeywords++; }
        }
        if (nonColorOcc.length > 0 && matchedKeywords === 0) continue;
      } else {
        score += 10;
      }

      if (parsed.color && !colL.includes(parsed.color)) {
        // Still allow if colour word appears in name/tags; otherwise deprioritize heavily
        if (!nameL.includes(parsed.color) && !tagsL.includes(parsed.color)) continue;
      }
      if (expandedKeys.includes('formal') && (catL.includes('footwear') || tagsL.includes('shoes')) && (tagsL.includes('formal') || occL === 'formal' || occL === 'office')) {
        score += 22;
      }

      // Boost popularity softly
      score += (p.popularity || 70) * 0.08;
      scored.push({ product: p, score });
    }

    scored.sort((a, b) => b.score - a.score);
    const results = scored.map((s) => s.product);

    // Suggestions when no exact match
    let suggestions = [];
    if (results.length === 0) {
      suggestions = all
        .filter((p) => {
          if (parsed.gender && p.gender !== parsed.gender && p.gender !== 'Unisex') return false;
          if (parsed.maxPrice !== null && p.price > parsed.maxPrice * 1.4) return false;
          return true;
        })
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 4);
      if (suggestions.length === 0) {
        suggestions = [...all].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
      }
    }

    return {
      results,
      parsed,
      didFallback: results.length === 0,
      suggestions,
    };
  }

  function getAutocomplete(rawQuery) {
    const q = (rawQuery || '').trim().toLowerCase();
    if (q.length < 2 || !window.ELAN_DATA) return [];
    const items = new Set();

    // Match popular phrases
    POPULAR_SEARCHES.forEach((p) => {
      if (p.toLowerCase().includes(q)) items.add(p);
    });
    // Match categories & subcategories
    window.ELAN_DATA.CATEGORIES.forEach((c) => {
      if (c !== 'All' && c.toLowerCase().includes(q)) items.add(c);
    });
    // Match product names
    window.ELAN_DATA.PRODUCTS.forEach((p) => {
      if (p.name.toLowerCase().includes(q) && items.size < 8) items.add(p.name);
    });
    return Array.from(items).slice(0, 7);
  }

  function getRecentSearches() {
    try {
      const parsed = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function addRecentSearch(query) {
    const clean = (query || '').trim();
    if (clean.length < 2) return;
    const list = getRecentSearches().filter((x) => x.toLowerCase() !== clean.toLowerCase());
    list.unshift(clean);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 6)));
    } catch {
      /* ignore */
    }
  }

  function clearRecentSearches() {
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch {
      /* ignore */
    }
  }

  function formatParsedChips(parsed) {
    const chips = [];
    if (parsed.gender) chips.push(parsed.gender);
    if (parsed.ageGroup) chips.push(parsed.ageGroup);
    if (parsed.occasion) chips.push(parsed.occasion);
    if (parsed.color) chips.push(parsed.color.charAt(0).toUpperCase() + parsed.color.slice(1));
    if (parsed.maxPrice !== null) chips.push(`Under ₹${parsed.maxPrice.toLocaleString('en-IN')}`);
    if (parsed.minPrice !== null) chips.push(`Above ₹${parsed.minPrice.toLocaleString('en-IN')}`);
    return chips;
  }

  window.ELAN_SEARCH = {
    POPULAR_SEARCHES,
    parseQuery,
    search,
    getAutocomplete,
    getRecentSearches,
    addRecentSearch,
    clearRecentSearches,
    formatParsedChips,
  };
})();
