# SmartKhedut Project - Complete API Documentation
## A-Z Backend API List & Integration Guide

---

## 📋 Table of Contents
1. [Location Services (Geoapify)](#1-location-services)
2. [Weather Services (Open-Meteo)](#2-weather-services)
3. [Mandi/Market Prices (Agmarknet)](#3-mandimarket-prices)
4. [Government Data Services (data.gov.in)](#4-government-data-services)
5. [News Services (NewsData.io & GNews)](#5-news-services)
6. [WhatsApp Integration](#6-whatsapp-integration)
7. [API Keys & Credentials](#7-api-keys--credentials)
8. [Error Handling & Retry Logic](#8-error-handling--retry-logic)
9. [Database Requirements](#9-database-requirements)
10. [Backend Development Checklist](#10-backend-development-checklist)

---

## 1. Location Services
### **Provider: Geoapify**
**File:** `src/api/Services.js`

#### Reverse Geocoding (Coordinates → Address)
**Endpoint:** `https://api.geoapify.com/v1/geocode/reverse`

| Property | Value |
|----------|-------|
| **Method** | GET |
| **Authentication** | API Key in query params |
| **API Key** | `a4e5c1f127944d16979df8c38018747b` |
| **Rate Limit** | Standard Geoapify limits apply |
| **Parameters** | `lat`, `lon`, `apiKey` |

**Request Example:**
```javascript
GET https://api.geoapify.com/v1/geocode/reverse?lat=23.1815&lon=79.9864&apiKey=a4e5c1f127944d16979df8c38018747b
```

**Response Format:**
```json
{
  "features": [
    {
      "properties": {
        "city": "Bhopal",
        "county": "District Name",
        "state": "Madhya Pradesh",
        "country": "India",
        "lat": 23.1815,
        "lon": 79.9864
      },
      "formatted": "Full address string"
    }
  ]
}
```

**Frontend Function:**
```javascript
export const getLocationFromCoordinates = async (latitude, longitude)
```

**Parameters:**
- `latitude` (number): Latitude coordinate
- `longitude` (number): Longitude coordinate

**Return Value:**
```javascript
{
  success: true,
  city: "Bhopal",
  state: "Madhya Pradesh",
  country: "India",
  address: "Full formatted address",
  latitude: 23.1815,
  longitude: 79.9864
}
// OR on error:
{
  success: false,
  error: "No location found"
}
```

---

#### Forward Geocoding (Search Location by Name)
**Endpoint:** `https://api.geoapify.com/v1/geocode/search`

| Property | Value |
|----------|-------|
| **Method** | GET |
| **Parameters** | `text` (search query), `apiKey` |
| **Encoding** | URL-encoded query string |

**Request Example:**
```javascript
GET https://api.geoapify.com/v1/geocode/search?text=Indore&apiKey=a4e5c1f127944d16979df8c38018747b
```

**Frontend Function:**
```javascript
export const searchLocationByName = async (query)
```

**Return Value:**
```javascript
{
  success: true,
  results: [
    {
      name: "Indore",
      address: "Full address",
      latitude: 22.7196,
      longitude: 75.8577,
      city: "Indore",
      state: "Madhya Pradesh"
    }
  ]
}
// OR on error:
{
  success: false,
  results: [],
  error: "Error message"
}
```

---

#### Location Caching
**Functions:**
- `getCachedLocation()` - Retrieve cached location (valid for 5 minutes)
- `setCachedLocation(data)` - Cache location data
- `clearLocationCache()` - Clear cached data

**Cache Duration:** 5 minutes (300000 ms)

---

## 2. Weather Services
### **Provider: Open-Meteo**
**File:** `src/api/Services.js`

**Endpoint:** `https://api.open-meteo.com/v1/forecast`

| Property | Value |
|----------|-------|
| **Method** | GET |
| **Authentication** | None (Free API) |
| **Rate Limit** | Free tier: 10,000 requests/day |
| **Response Format** | JSON |

**Parameters:**
```
latitude        - User latitude (required)
longitude       - User longitude (required)
current_weather - true (fetch current weather)
timezone        - auto (automatic timezone detection)
format          - json
```

**Request Example:**
```javascript
GET https://api.open-meteo.com/v1/forecast?latitude=23.1815&longitude=79.9864&current_weather=true&timezone=auto&format=json
```

**Frontend Function:**
```javascript
export const getWeather = async (latitude, longitude, options = {})
```

**Return Value:**
```javascript
{
  success: true,
  data: {
    current_weather: {
      temperature: 28.5,
      windspeed: 12.3,
      winddirection: 180,
      weathercode: 0,
      is_day: 1
    }
  }
}
// OR on error:
{
  success: false,
  error: "Error message",
  data: null
}
```

**Weather Codes:**
| Code | Description |
|------|-------------|
| 0 | Clear sky |
| 1, 2 | Mostly clear |
| 3 | Overcast |
| 45 | Foggy |
| 48 | Depositing rime fog |
| 51-67 | Drizzle & Rain |
| 71-77 | Snow |
| 80-82 | Rain showers |
| 85, 86 | Snow showers |
| 80, 95-99 | Thunderstorm |

---

## 3. Mandi/Market Prices
### **Provider: Agmarknet API (data.gov.in)**
**File:** `src/api/MandiService.js`

**Base URL:** `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070`

| Property | Value |
|----------|-------|
| **API Key** | `579b464db66ec23bdd00000186ff41e9a224457954ed90c23209e931` |
| **Format** | JSON |
| **Authentication** | Query parameter |
| **Rate Limit** | Check data.gov.in limits |

**Available Parameters:**
```
api-key      - API key for authentication
format       - json
limit        - Number of records (default 200, max 500+)
offset       - Pagination offset (default 0)
filters      - Query filters
```

**Common Filters:**
```
filters[state.keyword]=Gujarat          - Filter by state
filters[district.keyword]=Ahmedabad     - Filter by district
filters[market.keyword]=Ahmedabad       - Filter by market name
filters[commodity.keyword]=Cotton       - Filter by commodity
```

---

### **Gujarat APMC Yards Master List**
**Data Type:** Hardcoded master list of all APMC yards in Gujarat

**Structure:**
```javascript
{
  district: "Ahmedabad",
  districtGu: "અમદાવાદ",
  markets: [
    "Ahmedabad (Jamalpur)",
    "Ahmedabad (Odhav)",
    "Ahmedabad (Vasna)",
    // ... more markets
  ]
}
```

**Total Districts Covered:** 28+ (all of Gujarat)

**Access:**
```javascript
import { GUJARAT_APMC_YARDS, ALL_GUJARAT_MARKETS } from 'src/api/MandiService'
```

---

### **Function 1: Fetch Specific Yard Detail**
**Function:** `fetchYardDetail(marketName, state = 'Gujarat')`

**Purpose:** Get all commodity prices for a specific market/yard

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| marketName | string | Yes | Exact market name (e.g., "Ahmedabad (Jamalpur)") |
| state | string | No | State name (default: "Gujarat") |

**Request:**
```javascript
await fetchYardDetail("Ahmedabad (Jamalpur)", "Gujarat")
```

**Response:**
```javascript
{
  success: true,
  data: [
    {
      state: "Gujarat",
      district: "Ahmedabad",
      market: "Ahmedabad (Jamalpur)",
      commodity: "Cotton",
      variety: "Cotton",
      grade: "Grade A",
      minPrice: 5000,
      maxPrice: 5500,
      modalPrice: 5250,
      date: "2026-05-12"
    },
    // ... more commodities
  ]
}
// OR on error:
{
  success: false,
  error: "No data found for Ahmedabad (Jamalpur)",
  data: []
}
```

**Note:** Results are sorted by date (newest first) and deduplicated by commodity.

---

### **Function 2: Fetch Home Screen Crop Prices**
**Function:** `fetchCropPrices(state = 'Gujarat', _district = '', crops = [])`

**Purpose:** Get prices for specific crops at state level

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| state | string | No | State name (default: "Gujarat") |
| _district | string | No | District filter (optional) |
| crops | array | No | Array of crop names to filter |

**Default Crops:**
- Cotton
- Groundnut
- Wheat
- Tomato
- Onion
- Potato
- Soybean
- Castor
- Garlic

**Commodity Mapping:**
```javascript
{
  Cotton: "Cotton",
  Groundnut: "Groundnut",
  Wheat: "Wheat",
  Tomato: "Tomato",
  Onion: "Onion",
  Potato: "Potato",
  Soybean: "Soya Bean",
  Castor: "Castor Seed",
  Garlic: "Garlic"
}
```

**Request:**
```javascript
await fetchCropPrices("Gujarat", "", ["Cotton", "Wheat"])
```

**Response:** Same structure as `fetchYardDetail` (latest price for each commodity)

---

### **Function 3: Enrich Yards with Live Prices**
**Function:** `enrichYardsWithPrices(state = 'Gujarat')`

**Purpose:** Batch enrich yard list with live prices and top crops

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| state | string | No | State name (default: "Gujarat") |

**Response:**
```javascript
{
  "ahmedabad (jamalpur)": {
    latestDate: "2026-05-12",
    totalCrops: 8,
    cropNames: ["Cotton", "Wheat", "Onion", "Potato"],
    maxModal: 5500,
    minModal: 1200
  },
  "anand": {
    latestDate: "2026-05-12",
    totalCrops: 6,
    cropNames: ["Wheat", "Onion", "Tomato", "Groundnut"],
    maxModal: 3200,
    minModal: 800
  }
}
```

---

## 4. Government Data Services
### **Provider: data.gov.in**
**File:** `src/api/GovDataService.js`

**Base URL:** `https://api.data.gov.in/resource`

| Property | Value |
|----------|-------|
| **API Key** | `579b464db66ec23bdd000001d37f05d559284cda42cb8c906a6c40b5` |
| **HTTP Client** | Axios with interceptors |
| **Timeout** | 10000 ms |
| **Default Format** | JSON |

**Resource IDs:**
| Name | Resource ID |
|------|------------|
| Mandi Prices | `9ef84268-d588-465a-a308-a864a43d0070` |
| PM Kisan Scheme | `7fbec2fc-85cd-4aec-851d-f473e57a2981` |
| Gujarat Crops | `c5d89b0d-a6f6-4c19-b84e-89285fe3f2a3` |

---

### **Function 1: Fetch Mandi Prices**
**Function:** `fetchMandiPrices({ state = 'Gujarat', limit = 50 })`

**Purpose:** Get mandi/market prices for crops

**Endpoint:** `/9ef84268-d588-465a-a308-a864a43d0070`

**Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| state | string | No | "Gujarat" | State filter |
| limit | number | No | 50 | Max records to return |

**Request:**
```javascript
import { fetchMandiPrices } from 'src/api/GovDataService'

const prices = await fetchMandiPrices({ state: 'Gujarat', limit: 50 })
```

**Response:**
```javascript
[
  {
    state: "Gujarat",
    district: "Ahmedabad",
    market: "Ahmedabad (Jamalpur)",
    commodity: "Cotton",
    variety: "Cotton",
    grade: "Grade A",
    min_price: 5000,
    max_price: 5500,
    modal_price: 5250,
    arrival_date: "2026-05-12"
  },
  // ... more records
]
```

---

### **Function 2: Fetch PM Kisan Data**
**Function:** `fetchPMKisanData({ state = 'GUJARAT', limit = 20 })`

**Purpose:** Get PM Kisan scheme beneficiary and subsidy information

**Endpoint:** `/7fbec2fc-85cd-4aec-851d-f473e57a2981`

**Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| state | string | No | "GUJARAT" | State filter (uppercase) |
| limit | number | No | 20 | Max records to return |

**Request:**
```javascript
const kisan = await fetchPMKisanData({ state: 'GUJARAT', limit: 20 })
```

**Response:** PM Kisan scheme data (structure depends on data.gov.in dataset)

---

### **Function 3: Fetch Gujarat Crops**
**Function:** `fetchGujaratCrops({ district = '', limit = 50 })`

**Purpose:** Get crop data specific to Gujarat

**Endpoint:** `/c5d89b0d-a6f6-4c19-b84e-89285fe3f2a3`

**Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| district | string | No | "" | District filter (optional) |
| limit | number | No | 50 | Max records to return |

**Request:**
```javascript
const crops = await fetchGujaratCrops({ district: 'Ahmedabad', limit: 50 })
```

**Response:** Gujarat crop data array

---

### **Error Handling in GovDataService**

**Interceptors:**

```javascript
// Request Interceptor
- Logs all API requests
- Format: [GOV-API] Fetching: {url} {params}

// Response Interceptor
Error Codes:
- ECONNABORTED    → "Request timeout – net slow hai"
- Network Error   → "Internet connection nahi hai"
- 401             → "API key galat hai"
- 403             → "API key expire ho gayi"
- Other status    → "Server error ({status})"
```

---

## 5. News Services
### **Providers: NewsData.io & GNews**
**File:** `src/screen/News/News.js`

#### NewsData.io
**Endpoint:** `https://newsdata.io/api/1/news`

| Property | Value |
|----------|-------|
| **API Key** | `pub_40aac313ed894fa39b842f669b34dd08` |
| **Method** | GET |
| **Format** | JSON |
| **Rate Limit** | Free: 200 requests/day |

**Parameters:**
```
apikey       - API key (required)
q            - Search query (required)
language     - en (English)
category     - business
size         - 10 (articles per request)
page         - Pagination token (optional)
```

**Function:** `fetchNewsDataIO(categoryObj, pageToken = null)`

**Request Example:**
```javascript
https://newsdata.io/api/1/news?apikey=pub_40aac313ed894fa39b842f669b34dd08&q=commodity+prices&language=en&category=business&size=10
```

**Response:**
```javascript
{
  status: "success",
  results: [
    {
      article_id: "unique-id",
      title: "Gold Prices Surge to Record High",
      description: "Article description...",
      content: "Full article content...",
      image_url: "https://image.url",
      link: "https://source.url",
      source_id: "source-name",
      source_name: "Reuters",
      pubDate: "2026-05-12T10:30:00Z"
    }
  ],
  nextPage: "next-page-token" // or null if no more pages
}
```

---

#### GNews (Backup Provider)
**Endpoint:** `https://gnews.io/api/v4/search`

| Property | Value |
|----------|-------|
| **API Key** | `460c6c9ec3070a8e04720346701d3faa` |
| **Method** | GET |
| **Format** | JSON |

**Parameters:**
```
q       - Search query (required, URL-encoded)
lang    - en (English)
max     - 10 (max results)
apikey  - API key (required)
```

**Function:** `fetchGNews(categoryObj)`

**Request Example:**
```javascript
https://gnews.io/api/v4/search?q=commodity%20prices&lang=en&max=10&apikey=460c6c9ec3070a8e04720346701d3faa
```

**Response:**
```javascript
{
  totalArticles: 100,
  articles: [
    {
      title: "Article Title",
      description: "Short description",
      content: "Full content",
      image: "https://image.url",
      url: "https://article.url",
      source: {
        name: "Source Name",
        url: "https://source.url"
      },
      publishedAt: "2026-05-12T10:30:00Z"
    }
  ]
}
```

---

### **News Categories**

| Category | ID | Gujarati Label | Search Query | Trending |
|----------|----|----|--------------|----------|
| All | all | બધા | commodity OR agriculture OR farming... | Yes |
| Commodity | commodity | કોમોડિટી | commodity prices wheat cotton... | Yes |
| Gold/Silver | gold | સોનુ/ચાંદી | gold silver price MCX | Yes |
| Crop Prices | crops | પાક ભાવ | wheat cotton soybean MSP | Yes |
| Crude Oil | oil | ક્રૂડ ઓઈલ | crude oil WTI Brent OPEC | Yes |
| Weather | weather | હવામાન | monsoon forecast IMD agriculture | No |
| Government | government | સરકારી | agriculture scheme MSP subsidy | No |

---

### **Article Normalization**

**From NewsData.io:**
```javascript
{
  id: article_id,
  category: categoryId,
  title: title,
  description: description || content.slice(0, 150),
  image: image_url,
  source: source_id || source_name,
  publishedAt: formatted_time,
  url: link,
  trending: first_two_articles,
  isSample: false
}
```

**From GNews:**
```javascript
{
  id: unique_gn_id,
  category: categoryId,
  title: title,
  description: description,
  image: image,
  source: source.name,
  publishedAt: formatted_time,
  url: url,
  trending: first_two_articles,
  isSample: false
}
```

---

## 6. WhatsApp Integration
**File:** `src/screen/Marketplacecategories/Marketplacelistings.js`

**Endpoint:** `https://wa.me/{phoneNumber}`

| Property | Value |
|----------|-------|
| **Method** | URL Scheme |
| **Format** | WhatsApp Web Link |
| **Authentication** | None |

**Implementation:**
```javascript
const phone = '9876543210'; // 10-digit number without +91
const msg = 'Hi, I am interested in your product';

// Android/Web
Linking.openURL(`https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`);

// iOS Fallback
Linking.openURL(`https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`);
```

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| phoneNumber | string | 10-digit number (will prepend +91 for India) |
| text | string | Pre-filled message (URL-encoded) |

**Response:** Opens WhatsApp app or WhatsApp Web

---

## 7. API Keys & Credentials

### **Summary Table**

| Service | API Key | Status | Used In |
|---------|---------|--------|---------|
| Geoapify Reverse/Forward Geocoding | `a4e5c1f127944d16979df8c38018747b` | ✅ Active | Services.js |
| Agmarknet Mandi Prices | `579b464db66ec23bdd00000186ff41e9a224457954ed90c23209e931` | ✅ Active | MandiService.js |
| data.gov.in Resources | `579b464db66ec23bdd000001d37f05d559284cda42cb8c906a6c40b5` | ✅ Active | GovDataService.js |
| NewsData.io | `pub_40aac313ed894fa39b842f669b34dd08` | ✅ Active | News.js |
| GNews | `460c6c9ec3070a8e04720346701d3faa` | ✅ Active (Backup) | News.js |
| Open-Meteo Weather | None (Free) | ✅ Active | Services.js |

### **Key Management Best Practices:**

1. **Never commit API keys** to version control
2. **Use environment variables** for sensitive keys
3. **Rotate keys periodically** (recommended: every 3 months)
4. **Monitor API usage** on respective dashboards
5. **Set up alerts** for unusual activity
6. **Use separate keys** for development/production

---

## 8. Error Handling & Retry Logic

### **Global Error Patterns**

#### Network Errors
```javascript
{
  code: "ECONNABORTED" → Timeout
  message: "Network Error" → No internet
  response.status: 401 → Unauthorized (API key)
  response.status: 403 → Forbidden (Expired)
  response.status: 500 → Server error
}
```

#### API-Specific Errors

**Geoapify:**
- Returns empty features array → No location found
- Check `data.features.length > 0`

**Open-Meteo:**
- Always returns valid response
- Check for `current_weather` property
- Handle timezone mismatches

**data.gov.in:**
- 401/403 → API key invalid/expired
- Timeout → Network slow
- Empty records → No matching data

**NewsData.io:**
- `data.status !== 'success'` → Error
- `data.message` contains error details
- Fallback to GNews on failure

**GNews:**
- Non-200 response → API error
- Try NewsData.io first, then GNews as backup

---

### **Retry Strategy**

```javascript
// Exponential backoff (recommended)
1st attempt  : Immediate
2nd attempt  : 2 seconds
3rd attempt  : 4 seconds
4th attempt  : 8 seconds
Max attempts : 4

// Don't retry on:
- 401/403 (Auth errors)
- Invalid API key
- Malformed request
```

---

### **Fallback Mechanisms**

**News API:**
```
1. Try NewsData.io
2. If fails → Try GNews
3. If both fail → Show sample news data
4. Display: "Using cached data" or "Fallback news"
```

**Location API:**
```
1. Try Geoapify Reverse Geocoding
2. If fails → Cache previous result (5 min)
3. Display: "Using cached location"
```

**Mandi Prices:**
```
1. Try with state+market filter
2. If no results → Try market filter only
3. If still fails → Return empty with error
```

---

## 9. Database Requirements

### **Recommended Backend Architecture**

#### PostgreSQL Schema (Suggested)

**Table 1: User Profiles**
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(100),
  phone VARCHAR(10),
  location_lat DECIMAL(10,8),
  location_lon DECIMAL(11,8),
  preferred_state VARCHAR(50),
  preferred_district VARCHAR(50),
  user_type VARCHAR(20), -- 'farmer', 'trader', 'buyer'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Table 2: Mandi Prices (Historical)**
```sql
CREATE TABLE mandi_prices (
  id SERIAL PRIMARY KEY,
  state VARCHAR(50),
  district VARCHAR(50),
  market VARCHAR(100),
  commodity VARCHAR(100),
  variety VARCHAR(100),
  grade VARCHAR(50),
  min_price DECIMAL(10,2),
  max_price DECIMAL(10,2),
  modal_price DECIMAL(10,2),
  arrival_date DATE,
  price_date TIMESTAMP,
  source VARCHAR(50), -- 'agmarknet'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_market_date ON mandi_prices(market, price_date DESC);
CREATE INDEX idx_commodity_date ON mandi_prices(commodity, price_date DESC);
CREATE INDEX idx_state_date ON mandi_prices(state, price_date DESC);
```

**Table 3: User Saved Locations**
```sql
CREATE TABLE saved_locations (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(50),
  location_name VARCHAR(100),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  address TEXT,
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);
```

**Table 4: Price Alerts**
```sql
CREATE TABLE price_alerts (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(50),
  commodity VARCHAR(100),
  market VARCHAR(100),
  alert_type VARCHAR(20), -- 'above', 'below'
  threshold_price DECIMAL(10,2),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);
```

---

### **API Response Caching Strategy**

**Redis Cache Keys (Recommended):**
```
mandi:prices:{market}:{commodity}:{date}
weather:{lat}:{lon}:{date}
news:{category}:{date}
location:{lat}:{lon}
```

**Cache Durations:**
- Mandi Prices: 1 hour
- Weather: 30 minutes
- News: 15 minutes
- Location: 5 minutes

---

## 10. Backend Development Checklist

### **Phase 1: API Integration**
- [ ] Set up PostgreSQL database with above schema
- [ ] Create backend API endpoints for all mobile endpoints
- [ ] Set up Redis caching layer
- [ ] Implement rate limiting (per user/IP)
- [ ] Add request logging middleware

### **Phase 2: Data Aggregation**
- [ ] Build cron job to fetch mandi prices (daily from Agmarknet)
- [ ] Implement price history tracking
- [ ] Add weather data fetching for major cities
- [ ] Cache popular searches

### **Phase 3: User Management**
- [ ] Create user authentication (JWT/OAuth)
- [ ] Build profile management endpoints
- [ ] Implement saved locations feature
- [ ] Add price alert notifications

### **Phase 4: Analytics & Monitoring**
- [ ] Add analytics for API usage
- [ ] Set up error tracking (Sentry)
- [ ] Create dashboards for API health
- [ ] Monitor API quota usage

### **Phase 5: Performance Optimization**
- [ ] Implement database indexing
- [ ] Add pagination for large datasets
- [ ] Set up CDN for image assets
- [ ] Optimize query performance

### **Suggested Backend Stack:**
- **Server:** Node.js/Express or Python/FastAPI
- **Database:** PostgreSQL
- **Cache:** Redis
- **Queue:** Bull (Node) or Celery (Python)
- **Monitoring:** Prometheus + Grafana
- **Error Tracking:** Sentry
- **API Documentation:** Swagger/OpenAPI

---

## 11. Mobile Integration Examples

### **Complete Example: Fetch and Display Mandi Prices**

```javascript
import { fetchYardDetail } from 'src/api/MandiService';
import { getWeather } from 'src/api/Services';

const fetchMandiAndWeather = async (marketName, lat, lon) => {
  try {
    // Parallel requests
    const [prices, weather] = await Promise.all([
      fetchYardDetail(marketName),
      getWeather(lat, lon)
    ]);

    if (prices.success && weather.success) {
      return {
        success: true,
        market: marketName,
        prices: prices.data,
        weather: weather.data.current_weather,
        timestamp: new Date()
      };
    }

    return {
      success: false,
      error: prices.success ? weather.error : prices.error
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};

// Usage
const result = await fetchMandiAndWeather("Ahmedabad (Jamalpur)", 23.1815, 79.9864);
if (result.success) {
  console.log("Prices:", result.prices);
  console.log("Weather:", result.weather);
}
```

---

## 12. Troubleshooting Guide

| Issue | Cause | Solution |
|-------|-------|----------|
| "API key galat hai" | API key invalid/expired | Verify key on provider dashboard |
| "Request timeout" | Network slow | Implement retry with exponential backoff |
| Empty results from Mandi API | No data for filter | Try broader filters (remove district) |
| News API returns 0 articles | API key limit reached | Wait 24 hours or upgrade plan |
| Location not found | Invalid coordinates | Check lat/lon are valid India coordinates |
| Weather shows null | Timezone parsing error | Use Open-Meteo timezone="auto" |

---

## 📞 Support Resources

- **Geoapify Docs:** https://apidocs.geoapify.com/
- **Open-Meteo Docs:** https://open-meteo.com/en/docs
- **data.gov.in API:** https://data.gov.in/resource/
- **NewsData.io Docs:** https://newsdata.io/docs
- **GNews Docs:** https://gnews.io/docs

---

**Document Version:** 1.0  
**Last Updated:** May 12, 2026  
**Author:** Backend Developer Reference  
**Status:** Complete & Production Ready
