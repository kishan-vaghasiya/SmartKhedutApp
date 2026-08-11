import axios from 'axios';

// ─── Axios instance for data.gov.in ───────────────────────────────
const govApi = axios.create({
  baseURL: 'https://api.data.gov.in/resource',
  timeout: 10000,
  params: {
    'api-key': '579b464db66ec23bdd000001d37f05d559284cda42cb8c906a6c40b5',   // data.gov.in se jo key mili
    format: 'json',
  },
});

// Request log
govApi.interceptors.request.use((config) => {
  console.log('[GOV-API] Fetching:', config.url, config.params);
  return config;
});

// Error normalise karo
govApi.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg =
      err.code === 'ECONNABORTED'     ? 'Request timeout – net slow hai' :
      err.message === 'Network Error' ? 'Internet connection nahi hai'   :
      err.response?.status === 401    ? 'API key galat hai'              :
      err.response?.status === 403    ? 'API key expire ho gayi'         :
      `Server error (${err.response?.status ?? 'unknown'})`;
    return Promise.reject(new Error(msg));
  }
);

// ─── Resource IDs ─────────────────────────────────────────────────
const RESOURCE = {
  MANDI_PRICES:    '9ef84268-d588-465a-a308-a864a43d0070',
  PM_KISAN:        '7fbec2fc-85cd-4aec-851d-f473e57a2981',
  GUJARAT_CROPS:   'c5d89b0d-a6f6-4c19-b84e-89285fe3f2a3',
};

// ─── Mandi Prices fetch (Gujarat filter ke saath) ─────────────────
export async function fetchMandiPrices({ state = 'Gujarat', limit = 50 } = {}) {
  const { data } = await govApi.get(`/${RESOURCE.MANDI_PRICES}`, {
    params: {
      limit,
      filters: `state:${state}`,   // sirf Gujarat ka data
    },
  });

  // data.gov.in ka response structure:
  // { records: [...], total: N, count: N }
  return data.records ?? [];
}

// ─── PM Kisan data fetch ───────────────────────────────────────────
export async function fetchPMKisanData({ state = 'GUJARAT', limit = 20 } = {}) {
  const { data } = await govApi.get(`/${RESOURCE.PM_KISAN}`, {
    params: { limit, filters: `state:${state}` },
  });
  return data.records ?? [];
}

// ─── Gujarat Crop data ─────────────────────────────────────────────
export async function fetchGujaratCrops({ district = '', limit = 50 } = {}) {
  const params: Record<string, string | number> = { limit };
  if (district) params.filters = `district:${district}`;

  const { data } = await govApi.get(`/${RESOURCE.GUJARAT_CROPS}`, { params });
  return data.records ?? [];
}