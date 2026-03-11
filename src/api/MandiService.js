// ─── MandiService.js (v3) ─────────────────────────────────────────────────────
// Strategy:
//   1. GUJARAT_APMC_YARDS = hardcoded master list (all APMC yards by district)
//   2. fetchYardPrices(marketName) = hits API with filters[market.keyword]=<name>
//   3. fetchAllYardsWithStatus(state) = returns master list + tries to enrich
//      each yard with latest modal price from API
// ─────────────────────────────────────────────────────────────────────────────

const AGMARKNET_API_KEY = '579b464db66ec23bdd00000186ff41e9a224457954ed90c23209e931';
const BASE_URL = 'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070';

// ── Master List: All Gujarat APMC Yards ──────────────────────────────────────
// district: display name (Gujarati in parens for UI)
// markets: exact names as they appear in Agmarknet/data.gov.in
export const GUJARAT_APMC_YARDS = [
  {
    district: 'Ahmedabad',
    districtGu: 'અમદાવાદ',
    markets: [
      'Ahmedabad (Jamalpur)', 'Ahmedabad (Odhav)', 'Ahmedabad (Vasna)',
      'Bavla', 'Dhandhuka', 'Dholka', 'Mandal', 'Ranpur', 'Sanand', 'Viramgam',
    ],
  },
  {
    district: 'Anand',
    districtGu: 'આણંદ',
    markets: [
      'Anand', 'Anand(Veg Yard,Anand)', 'Borsad',
      'Khambhat', 'Khambhat(Veg Yard Khambhat)', 'Tarapur', 'Umreth',
    ],
  },
  {
    district: 'Amreli',
    districtGu: 'અમરેલી',
    markets: [
      'Amreli', 'Babra', 'Bagasara', 'Damnagar', 'Dhari', 'Rajula', 'Savarkundla',
    ],
  },
  {
    district: 'Banaskantha',
    districtGu: 'બનાસકાંઠા',
    markets: [
      'Amirgadh', 'Bhabhar', 'Deesa', 'Deesa(Bhilidi)', 'Deesa(Veg Yard)',
      'Dhanera', 'Lakhani', 'Palanpur', 'Thara', 'Thara(Shihori)', 'Vadgam', 'Vav',
    ],
  },
  {
    district: 'Bhavnagar',
    districtGu: 'ભાવનગર',
    markets: [
      'Bhavnagar', 'Mahuva(Station Road)', 'Palitana', 'Taleja',
    ],
  },
  {
    district: 'Dahod',
    districtGu: 'દાહોદ',
    markets: ['Dahod', 'Devgadh Baria', 'Fatepura', 'Garbada', 'Limkheda', 'Santrampur'],
  },
  {
    district: 'Gandhinagar',
    districtGu: 'ગાંધીનગર',
    markets: ['Dehgam', 'Gandhinagar', 'Kalol', 'Mansa'],
  },
  {
    district: 'Jamnagar',
    districtGu: 'જામનગર',
    markets: [
      'Jamnagar', 'Dhrol', 'Jam Jodhpur', 'Jodiya', 'Kalavad', 'Lalpur',
    ],
  },
  {
    district: 'Junagadh',
    districtGu: 'જૂનાગઢ',
    markets: [
      'Bhesan', 'Junagadh', 'Kodinar(Dollasa)', 'Manavdar',
      'Mangrol', 'Talalagir', 'Veraval', 'Visavadar',
    ],
  },
  {
    district: 'Kheda',
    districtGu: 'ખેડા',
    markets: ['Kapadvanj', 'Kathlal', 'Kheda', 'Mahudha', 'Matar', 'Nadiad', 'Thasra'],
  },
  {
    district: 'Kutch',
    districtGu: 'કચ્છ',
    markets: ['Anjar', 'Bhuj', 'Mandvi', 'Mundra', 'Rapar'],
  },
  {
    district: 'Mehsana',
    districtGu: 'મહેસાણા',
    markets: [
      'Kadi', 'Mehsana', 'Mehsana(Jornang)', 'Mehsana(Veg)',
      'Unava', 'Unjha', 'Vijapur', 'Visnagar',
    ],
  },
  {
    district: 'Morbi',
    districtGu: 'મોરબી',
    markets: ['Morbi', 'Maliya Miyana', 'Tankara', 'Wankaner'],
  },
  {
    district: 'Narmada',
    districtGu: 'નર્મદા',
    markets: ['Rajpipla', 'Garudeshwar', 'Sagbara', 'Tilakwada'],
  },
  {
    district: 'Navsari',
    districtGu: 'નવસારી',
    markets: ['Chikhli', 'Gandevi', 'Navsari', 'Vansda'],
  },
  {
    district: 'Panchmahal',
    districtGu: 'પંચમહાલ',
    markets: ['Godhra', 'Halol', 'Kalol(PM)', 'Lunawada', 'Shahera'],
  },
  {
    district: 'Patan',
    districtGu: 'પાટણ',
    markets: ['Chanasma', 'Harij', 'Patan', 'Radhanpur', 'Sami', 'Sidhpur'],
  },
  {
    district: 'Porbandar',
    districtGu: 'પોરબંદર',
    markets: ['Porbandar', 'Kutiyana', 'Ranavav'],
  },
  {
    district: 'Rajkot',
    districtGu: 'રાજકોટ',
    markets: [
      'Rajkot', 'Dhoraji', 'Gondal', 'Jasdan', 'Jetpur',
      'Paddhari', 'Upleta', 'Vinchhiya',
    ],
  },
  {
    district: 'Sabarkantha',
    districtGu: 'સાબરકાંઠા',
    markets: ['Bayad', 'Himmatnagar', 'Idar', 'Khedbrahma', 'Modasa', 'Prantij', 'Talod', 'Vadali'],
  },
  {
    district: 'Surat',
    districtGu: 'સુરત',
    markets: ['Bardoli', 'Kamrej', 'Mangrol(Surat)', 'Mandvi(Surat)', 'Surat', 'Vyara'],
  },
  {
    district: 'Surendranagar',
    districtGu: 'સુરેન્દ્રનગર',
    markets: [
      'Chotila', 'Dhrangadhra', 'Halvad', 'Limbdi',
      'Lakhtar', 'Sayla', 'Surendranagar', 'Thangadh', 'Wadhwan',
    ],
  },
  {
    district: 'Tapi',
    districtGu: 'તાપી',
    markets: ['Nizar', 'Songadh', 'Uchchhal', 'Valod', 'Vyara(Tapi)'],
  },
  {
    district: 'Vadodara',
    districtGu: 'વડોદરા',
    markets: ['Baroda(Vadodara)', 'Dabhoi', 'Karjan', 'Padra', 'Savli', 'Shinor'],
  },
  {
    district: 'Valsad',
    districtGu: 'વલસાડ',
    markets: ['Bulsar(Valsad)', 'Dharampur', 'Pardi', 'Umargam'],
  },
];

// Flatten all markets to a searchable list
export const ALL_GUJARAT_MARKETS = GUJARAT_APMC_YARDS.flatMap(d =>
  d.markets.map(m => ({ market: m, district: d.district, districtGu: d.districtGu, state: 'Gujarat' }))
);

// ── API helper ────────────────────────────────────────────────────────────────
async function apiFetch(filterParams = {}, limit = 200) {
  const params = new URLSearchParams({
    'api-key': AGMARKNET_API_KEY,
    format: 'json',
    limit: String(limit),
    offset: '0',
  });
  Object.entries(filterParams).forEach(([k, v]) => params.append(k, v));
  const url = `${BASE_URL}?${params.toString()}`;
  console.log('[MandiService] GET', url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function normRecord(r) {
  return {
    state:      r.state      || '',
    district:   r.district   || '',
    market:     r.market     || '',
    commodity:  r.commodity  || '',
    variety:    r.variety    || '',
    grade:      r.grade      || '',
    minPrice:   parseFloat(r.min_price)   || 0,
    maxPrice:   parseFloat(r.max_price)   || 0,
    modalPrice: parseFloat(r.modal_price) || 0,
    date:       r.arrival_date || '',
  };
}

// ── 1. Fetch all commodities for one specific yard ────────────────────────────
// Uses filters[market.keyword]=<exactName> + filters[state.keyword]=Gujarat
export const fetchYardDetail = async (marketName, state = 'Gujarat') => {
  try {
    const json = await apiFetch({
      'filters[state.keyword]':  state,
      'filters[market.keyword]': marketName,
    }, 200);

    if (!json.records?.length) {
      // Try without state filter (some markets may be listed differently)
      const json2 = await apiFetch({ 'filters[market.keyword]': marketName }, 200);
      if (!json2.records?.length) return { success: false, error: `No data found for ${marketName}`, data: [] };
      return processYardRecords(json2.records);
    }
    return processYardRecords(json.records);
  } catch (e) {
    return { success: false, error: e.message, data: [] };
  }
};

function processYardRecords(records) {
  const normalized = records.map(normRecord).sort((a, b) => b.date.localeCompare(a.date));
  // Deduplicate by commodity – keep latest
  const seen = new Map();
  for (const r of normalized) {
    const key = r.commodity.toLowerCase();
    if (!seen.has(key)) seen.set(key, r);
  }
  return { success: true, data: Array.from(seen.values()) };
}

// ── 2. Fetch home screen crop prices (state-level, no district filter) ────────
export const fetchCropPrices = async (state = 'Gujarat', _district = '', crops = []) => {
  try {
    const json = await apiFetch({ 'filters[state.keyword]': state }, 500);
    if (!json.records?.length) return { success: false, error: 'No data', data: [] };

    const COMMODITY_MAP = {
      Cotton: 'Cotton', Groundnut: 'Groundnut', Wheat: 'Wheat',
      Tomato: 'Tomato', Onion: 'Onion', Potato: 'Potato',
      Soybean: 'Soya Bean', Castor: 'Castor Seed', Garlic: 'Garlic',
    };

    const wanted = crops.length > 0
      ? crops.map(c => (COMMODITY_MAP[c] || c).toLowerCase())
      : Object.values(COMMODITY_MAP).map(v => v.toLowerCase());

    const records = json.records.map(normRecord)
      .filter(r => wanted.some(w => r.commodity.toLowerCase().includes(w)))
      .sort((a, b) => b.date.localeCompare(a.date));

    const seen = new Map();
    for (const r of records) {
      const key = r.commodity.toLowerCase().slice(0, 20);
      if (!seen.has(key)) seen.set(key, r);
    }
    return { success: true, data: Array.from(seen.values()) };
  } catch (e) {
    return { success: false, error: e.message, data: [] };
  }
};

// ── 3. Batch enrich yard list with live prices (optional, for yard list screen) ──
// Fetches state-level data once, then maps modal prices back to master list
export const enrichYardsWithPrices = async (state = 'Gujarat') => {
  try {
    const json = await apiFetch({ 'filters[state.keyword]': state }, 1000);
    if (!json.records?.length) return {};

    // Build map: marketName.lower → { latestDate, topCrops[], modalRange }
    const marketMap = new Map();
    for (const r of json.records) {
      const nr = normRecord(r);
      const key = nr.market.trim().toLowerCase();
      if (!key) continue;
      if (!marketMap.has(key)) {
        marketMap.set(key, { latestDate: '', crops: new Set(), maxModal: 0, minModal: Infinity });
      }
      const e = marketMap.get(key);
      if (nr.date > e.latestDate) e.latestDate = nr.date;
      if (nr.commodity) e.crops.add(nr.commodity);
      if (nr.modalPrice > e.maxModal) e.maxModal = nr.modalPrice;
      if (nr.modalPrice && nr.modalPrice < e.minModal) e.minModal = nr.modalPrice;
    }

    // Convert to plain object keyed by lowercase market name
    const result = {};
    for (const [k, v] of marketMap.entries()) {
      result[k] = {
        latestDate: v.latestDate,
        totalCrops: v.crops.size,
        cropNames:  Array.from(v.crops).slice(0, 4),
        maxModal:   v.maxModal,
        minModal:   v.minModal === Infinity ? 0 : v.minModal,
      };
    }
    return result;
  } catch (e) {
    console.error('[MandiService] enrichYardsWithPrices error:', e);
    return {};
  }
};