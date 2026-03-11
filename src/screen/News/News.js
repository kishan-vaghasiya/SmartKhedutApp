import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  RefreshControl,
  Dimensions,
  FlatList,
  Animated,
  StatusBar,
  ActivityIndicator,
  Linking,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

// ─── FREE API CONFIG ────────────────────────────────────────────────
// NewsData.io — Free plan: 200 req/day, 10 results/page
// Sign up at: https://newsdata.io → get your free API key
const NEWSDATA_API_KEY = 'pub_40aac313ed894fa39b842f669b34dd08'; // <-- Replace this

// GNews.io — Backup free API: 100 req/day
// Sign up at: https://gnews.io → get your free API key
const GNEWS_API_KEY = '460c6c9ec3070a8e04720346701d3faa'; // <-- Replace this (backup)

// ─── CATEGORY CONFIG ─────────────────────────────────────────────────
const categories = [
  {
    id: 'all',
    label: 'બધા',
    icon: '📰',
    gradient: ['#667eea', '#764ba2'],
    query: 'commodity OR agriculture OR farming OR wheat OR cotton OR gold OR oil',
    gujarati: true,
  },
  {
    id: 'commodity',
    label: 'કોમોડિટી',
    icon: '📈',
    gradient: ['#f093fb', '#f5576c'],
    query: 'commodity prices wheat cotton soybean corn crude oil gold silver',
    gujarati: false,
  },
  {
    id: 'gold',
    label: 'સોનુ/ચાંદી',
    icon: '🥇',
    gradient: ['#f7971e', '#ffd200'],
    query: 'gold silver price today market MCX',
    gujarati: false,
  },
  {
    id: 'crops',
    label: 'પાક ભાવ',
    icon: '🌾',
    gradient: ['#11998e', '#38ef7d'],
    query: 'wheat cotton soybean sugarcane rice paddy msp price India',
    gujarati: false,
  },
  {
    id: 'oil',
    label: 'ક્રૂડ ઓઈલ',
    icon: '🛢️',
    gradient: ['#4facfe', '#00f2fe'],
    query: 'crude oil price WTI Brent OPEC energy market',
    gujarati: false,
  },
  {
    id: 'weather',
    label: 'હવામાન',
    icon: '🌦️',
    gradient: ['#43e97b', '#38f9d7'],
    query: 'India monsoon weather forecast IMD agriculture Gujarat',
    gujarati: false,
  },
  {
    id: 'government',
    label: 'સરકારી',
    icon: '🏛️',
    gradient: ['#a8edea', '#5c7cfa'],
    query: 'India government agriculture scheme MSP subsidy kisan farmer',
    gujarati: false,
  },
];

// ─── FALLBACK SAMPLE DATA (shown if API key not set) ──────────────────
const SAMPLE_NEWS = [
  {
    id: 'sample-1',
    category: 'commodity',
    title: 'Gold Hits Record High Amid Global Uncertainty',
    description: 'Gold prices surged to an all-time high as investors seek safe-haven assets amid geopolitical tensions and inflation fears worldwide.',
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800',
    source: 'Reuters',
    publishedAt: '2 hours ago',
    url: 'https://reuters.com',
    trending: true,
    isSample: true,
  },
  {
    id: 'sample-2',
    category: 'crops',
    title: 'Wheat Prices Rise on Supply Concerns from Black Sea Region',
    description: 'Global wheat futures climbed 3% as supply disruptions from major exporting regions continue to impact international grain markets.',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
    source: 'Bloomberg',
    publishedAt: '4 hours ago',
    url: 'https://bloomberg.com',
    trending: false,
    isSample: true,
  },
  {
    id: 'sample-3',
    category: 'oil',
    title: 'Crude Oil Stabilizes Near $85 as OPEC Maintains Output Cuts',
    description: 'Brent crude held steady around $85 per barrel as OPEC+ members reaffirmed their commitment to production cuts through Q2 2025.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800',
    source: 'Reuters',
    publishedAt: '5 hours ago',
    url: 'https://reuters.com',
    trending: true,
    isSample: true,
  },
  {
    id: 'sample-4',
    category: 'government',
    title: 'India MSP Hike: Government Raises Minimum Support Price for Rabi Crops',
    description: 'The Cabinet Committee on Economic Affairs approved a significant increase in MSP for wheat and other rabi crops benefiting millions of farmers.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800',
    source: 'PIB India',
    publishedAt: '6 hours ago',
    url: 'https://pib.gov.in',
    trending: false,
    isSample: true,
  },
];

// ─── MAIN COMPONENT ───────────────────────────────────────────────────
const News = () => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextPage, setNextPage] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const tickerAnim = useRef(new Animated.Value(0)).current;

  // ── Ticker Animation ──────────────────────────────────────────────
  const startTicker = () => {
    tickerAnim.setValue(width);
    Animated.loop(
      Animated.timing(tickerAnim, {
        toValue: -800,
        duration: 18000,
        useNativeDriver: true,
      })
    ).start();
  };

  useEffect(() => {
    startTicker();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start();
  }, []);

  // ── Fetch from NewsData.io ────────────────────────────────────────
  const fetchNewsDataIO = async (categoryObj, pageToken = null) => {
    const params = new URLSearchParams({
      apikey: NEWSDATA_API_KEY,
      q: categoryObj.query,
      language: 'en',
      category: 'business',
      size: 10,
    });
    if (pageToken) params.append('page', pageToken);

    const url = `https://newsdata.io/api/1/news?${params.toString()}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`NewsData API error: ${res.status}`);
    const data = await res.json();
    if (data.status !== 'success') throw new Error(data.message || 'API error');
    return data;
  };

  // ── Fetch from GNews (backup) ─────────────────────────────────────
  const fetchGNews = async (categoryObj) => {
    const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(categoryObj.query)}&lang=en&max=10&apikey=${GNEWS_API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`GNews API error: ${res.status}`);
    const data = await res.json();
    return data;
  };

  // ── Normalise article from NewsData.io ───────────────────────────
  const normaliseNewsData = (articles, categoryId) =>
    (articles || [])
      .filter(a => a.title && a.image_url)
      .map((a, i) => ({
        id: a.article_id || `nd-${Date.now()}-${i}`,
        category: categoryId,
        title: a.title,
        description: a.description || a.content?.slice(0, 150) || '',
        image: a.image_url,
        source: a.source_id || a.source_name || 'News',
        publishedAt: formatTime(a.pubDate),
        url: a.link,
        trending: i < 2,
      }));

  // ── Normalise article from GNews ─────────────────────────────────
  const normaliseGNews = (articles, categoryId) =>
    (articles || [])
      .filter(a => a.title && a.image)
      .map((a, i) => ({
        id: `gn-${Date.now()}-${i}`,
        category: categoryId,
        title: a.title,
        description: a.description || '',
        image: a.image,
        source: a.source?.name || 'News',
        publishedAt: formatTime(a.publishedAt),
        url: a.url,
        trending: i < 2,
      }));

  // ── Time formatter ────────────────────────────────────────────────
  const formatTime = (dateStr) => {
    if (!dateStr) return 'Recently';
    try {
      const diff = Date.now() - new Date(dateStr).getTime();
      const h = Math.floor(diff / 3600000);
      const m = Math.floor(diff / 60000);
      if (h >= 24) return `${Math.floor(h / 24)} days ago`;
      if (h >= 1) return `${h} hour${h > 1 ? 's' : ''} ago`;
      if (m >= 1) return `${m} min ago`;
      return 'Just now';
    } catch {
      return 'Recently';
    }
  };

  // ── Main load function ────────────────────────────────────────────
  const loadNews = useCallback(async (categoryId = selectedCategory, page = null, append = false) => {
    const catObj = categories.find(c => c.id === categoryId) || categories[0];

    if (!append) setLoading(true);
    else setLoadingMore(true);
    setError(null);

    // If no API key, show sample data
    if (NEWSDATA_API_KEY === 'YOUR_NEWSDATA_IO_API_KEY') {
      setTimeout(() => {
        setNews(SAMPLE_NEWS);
        setUsingFallback(true);
        setLoading(false);
      }, 600);
      return;
    }

    try {
      // Try NewsData.io first
      let articles = [];
      let nextPageToken = null;
      try {
        const data = await fetchNewsDataIO(catObj, page);
        articles = normaliseNewsData(data.results, categoryId);
        nextPageToken = data.nextPage || null;
      } catch (ndErr) {
        console.warn('NewsData.io failed, trying GNews:', ndErr.message);
        // Fallback to GNews
        try {
          const gData = await fetchGNews(catObj);
          articles = normaliseGNews(gData.articles, categoryId);
        } catch (gnErr) {
          console.warn('GNews also failed:', gnErr.message);
          throw gnErr;
        }
      }

      setNews(prev => append ? [...prev, ...articles] : articles);
      setNextPage(nextPageToken);
      setUsingFallback(false);
    } catch (err) {
      console.error('All news APIs failed:', err);
      setError('સમાચાર લોડ કરવામાં ભૂલ. API key ચેક કરો.');
      if (!append) {
        setNews(SAMPLE_NEWS);
        setUsingFallback(true);
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    loadNews(selectedCategory, null, false);
  }, [selectedCategory]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNews(selectedCategory, null, false);
    setRefreshing(false);
  };

  const onLoadMore = () => {
    if (nextPage && !loadingMore) {
      loadNews(selectedCategory, nextPage, true);
    }
  };

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setNextPage(null);
  };

  // ── Animated Header ───────────────────────────────────────────────
  const headerHeight = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [130, 70],
    extrapolate: 'clamp',
  });
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  // ── Featured Card ─────────────────────────────────────────────────
  const renderFeaturedCard = (item) => (
    <TouchableOpacity
      style={styles.featuredCard}
      activeOpacity={0.9}
      onPress={() => item.url ? Linking.openURL(item.url) : null}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.featuredImage}
        defaultSource={{ uri: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800' }}
      />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.25)', 'rgba(0,0,0,0.88)']}
        style={styles.featuredGradient}
      />

      {item.trending && (
        <View style={styles.trendingBadge}>
          <LinearGradient
            colors={['#FF512F', '#DD2476']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.trendingGradient}
          >
            <Text style={styles.trendingIcon}>🔥</Text>
            <Text style={styles.trendingText}>Trending</Text>
          </LinearGradient>
        </View>
      )}

      <View style={styles.featuredCategoryBadge}>
        <LinearGradient
          colors={categories.find(c => c.id === item.category)?.gradient || ['#667eea', '#764ba2']}
          style={styles.categoryGradient}
        >
          <Text style={styles.categoryBadgeIcon}>
            {categories.find(c => c.id === item.category)?.icon || '📰'}
          </Text>
          <Text style={styles.categoryBadgeText}>
            {categories.find(c => c.id === item.category)?.label || item.category}
          </Text>
        </LinearGradient>
      </View>

      <View style={styles.featuredContent}>
        <Text style={styles.featuredTitle} numberOfLines={2}>{item.title}</Text>
        <View style={styles.featuredMeta}>
          <View style={styles.sourceRow}>
            <View style={styles.sourceIconContainer}>
              <Text style={styles.sourceEmoji}>📌</Text>
            </View>
            <Text style={styles.featuredSource}>{item.source}</Text>
          </View>
          <View style={styles.timeDot} />
          <Text style={styles.featuredTime}>{item.publishedAt}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  // ── Regular Card ──────────────────────────────────────────────────
  const renderNewsCard = ({ item, index }) => {
    if (index === 0) return renderFeaturedCard(item);

    return (
      <TouchableOpacity
        style={styles.newsCard}
        activeOpacity={0.92}
        onPress={() => item.url ? Linking.openURL(item.url) : null}
      >
        <View style={styles.cardLayout}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: item.image }}
              style={styles.newsImage}
              defaultSource={{ uri: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400' }}
            />
            <View style={styles.miniCategoryBadge}>
              <LinearGradient
                colors={categories.find(c => c.id === item.category)?.gradient || ['#667eea', '#764ba2']}
                style={styles.miniCategoryGradient}
              >
                <Text style={styles.miniCategoryIcon}>
                  {categories.find(c => c.id === item.category)?.icon || '📰'}
                </Text>
              </LinearGradient>
            </View>
            {item.trending && (
              <View style={styles.trendingCorner}>
                <Text style={styles.trendingCornerIcon}>🔥</Text>
              </View>
            )}
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.newsTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.newsDescription} numberOfLines={2}>{item.description}</Text>
            <View style={styles.cardFooter}>
              <View style={styles.sourceInfo}>
                <Text style={styles.sourceIcon}>📰</Text>
                <Text style={styles.sourceName} numberOfLines={1}>{item.source}</Text>
              </View>
              <Text style={styles.timeText}>{item.publishedAt}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // ── Footer loader ─────────────────────────────────────────────────
  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.loadMoreContainer}>
        <ActivityIndicator size="small" color="#667eea" />
        <Text style={styles.loadMoreText}>વધુ સમાચાર લોડ થઈ રહ્યા છે...</Text>
      </View>
    );
  };

  // ── Ticker text ───────────────────────────────────────────────────
  const tickerItems = news.slice(0, 5).map(n => n.title).join('  •  ');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      {/* ── Header ── */}
      <Animated.View style={[styles.headerWrapper, { height: headerHeight }]}>
        <LinearGradient
          colors={['#1a1a2e', '#16213e', '#0f3460']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerTitle}>SmartKhedut</Text>
              <Animated.Text style={[styles.headerSubtitle, { opacity: headerOpacity }]}>
                🌍 World Commodity & Farm News
              </Animated.Text>
            </View>
            <View style={styles.liveChip}>
              <View style={styles.liveDot} />
              <Text style={styles.liveChipText}>LIVE</Text>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* ── API Key Warning ── */}
      {usingFallback && (
        <View style={styles.apiBanner}>
          <Text style={styles.apiBannerText}>
            ⚙️ Demo mode — newsdata.io API key set karva maate News.jsx ma NEWSDATA_API_KEY update karo (Free: 200 req/day)
          </Text>
        </View>
      )}

      {/* ── Categories ── */}
      <View style={styles.categoriesWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => handleCategoryChange(cat.id)}
              activeOpacity={0.8}
            >
              {selectedCategory === cat.id ? (
                <LinearGradient
                  colors={cat.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.categoryPillActive}
                >
                  <Text style={styles.categoryIconActive}>{cat.icon}</Text>
                  <Text style={styles.categoryLabelActive}>{cat.label}</Text>
                </LinearGradient>
              ) : (
                <View style={styles.categoryPill}>
                  <Text style={styles.categoryIcon}>{cat.icon}</Text>
                  <Text style={styles.categoryLabel}>{cat.label}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Live Ticker ── */}
      <View style={styles.breakingWrapper}>
        <LinearGradient
          colors={['#e53935', '#b71c1c']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.breakingGradient}
        >
          <View style={styles.breakingBadge}>
            <View style={styles.pulseDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <View style={styles.tickerOuter}>
            <Animated.Text
              style={[styles.breakingText, { transform: [{ translateX: tickerAnim }] }]}
              numberOfLines={1}
            >
              {tickerItems || 'Commodity & farm news loading...'}
            </Animated.Text>
          </View>
        </LinearGradient>
      </View>

      {/* ── Loading state ── */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#667eea" />
          <Text style={styles.loadingText}>Live news fetch થઈ રહ્યા છે...</Text>
        </View>
      ) : (
        <Animated.FlatList
          data={news}
          renderItem={renderNewsCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.newsList}
          showsVerticalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false }
          )}
          onEndReached={onLoadMore}
          onEndReachedThreshold={0.3}
          ListFooterComponent={renderFooter}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#667eea"
              colors={['#667eea', '#764ba2']}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.emptyIconContainer}
              >
                <Text style={styles.emptyIcon}>📭</Text>
              </LinearGradient>
              <Text style={styles.emptyText}>
                {error || 'કોઈ સમાચાર નથી'}
              </Text>
              <Text style={styles.emptySubtext}>Pull down to refresh</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

// ─── STYLES ──────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F8' },

  // Header
  headerWrapper: { overflow: 'hidden' },
  header: { flex: 1, paddingTop: 50, paddingHorizontal: 20, paddingBottom: 16 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: {
    fontSize: 30, fontWeight: '900', color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  headerSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  liveChip: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(229,57,53,0.25)',
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1, borderColor: '#e53935',
    gap: 6,
  },
  liveDot: {
    width: 8, height: 8, borderRadius: 4, backgroundColor: '#e53935',
  },
  liveChipText: { fontSize: 12, fontWeight: '800', color: '#ff6b6b', letterSpacing: 1 },

  // API Banner
  apiBanner: {
    backgroundColor: '#fff3cd',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ffc107',
  },
  apiBannerText: { fontSize: 11.5, color: '#664d03', lineHeight: 17 },

  // Categories
  categoriesWrapper: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  categoriesContent: { paddingHorizontal: 14, gap: 8 },
  categoryPillActive: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 18, paddingVertical: 10,
    borderRadius: 22, gap: 6, marginRight: 8,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 6,
  },
  categoryPill: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 18, paddingVertical: 10,
    borderRadius: 22, backgroundColor: '#F3F4F6',
    gap: 6, marginRight: 8,
  },
  categoryIconActive: { fontSize: 18 },
  categoryIcon: { fontSize: 18 },
  categoryLabelActive: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  categoryLabel: { fontSize: 14, fontWeight: '600', color: '#6B7280' },

  // Breaking Ticker
  breakingWrapper: { overflow: 'hidden' },
  breakingGradient: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, paddingHorizontal: 14,
  },
  breakingBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 20, marginRight: 10, gap: 5,
  },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' },
  liveText: { fontSize: 12, fontWeight: '800', color: '#FFFFFF', letterSpacing: 1 },
  tickerOuter: { flex: 1, overflow: 'hidden' },
  breakingText: {
    fontSize: 13, color: '#FFFFFF', fontWeight: '600',
    letterSpacing: 0.2, whiteSpace: 'nowrap',
  },

  // Loading
  loadingContainer: {
    flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16,
  },
  loadingText: { fontSize: 15, color: '#667eea', fontWeight: '600' },

  // News List
  newsList: { paddingTop: 16, paddingBottom: 100 },

  // Featured Card
  featuredCard: {
    marginHorizontal: 16, marginBottom: 20,
    borderRadius: 24, overflow: 'hidden', height: 380,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22, shadowRadius: 16, elevation: 10,
  },
  featuredImage: { width: '100%', height: '100%', position: 'absolute' },
  featuredGradient: {
    position: 'absolute', left: 0, right: 0, bottom: 0, height: '75%',
  },
  trendingBadge: {
    position: 'absolute', top: 14, right: 14,
    borderRadius: 20, overflow: 'hidden',
  },
  trendingGradient: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingVertical: 7, gap: 5,
  },
  trendingIcon: { fontSize: 13 },
  trendingText: { fontSize: 12, fontWeight: '800', color: '#FFFFFF' },
  featuredCategoryBadge: {
    position: 'absolute', top: 14, left: 14,
    borderRadius: 14, overflow: 'hidden',
  },
  categoryGradient: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingVertical: 7, gap: 5,
  },
  categoryBadgeIcon: { fontSize: 14 },
  categoryBadgeText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
  featuredContent: {
    position: 'absolute', bottom: 0, left: 0, right: 0, padding: 22,
  },
  featuredTitle: {
    fontSize: 22, fontWeight: '800', color: '#FFFFFF',
    lineHeight: 30, marginBottom: 10,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  featuredMeta: { flexDirection: 'row', alignItems: 'center' },
  sourceRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  sourceIconContainer: {
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center', alignItems: 'center',
  },
  sourceEmoji: { fontSize: 13 },
  featuredSource: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  timeDot: {
    width: 4, height: 4, borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.6)',
    marginHorizontal: 10,
  },
  featuredTime: { fontSize: 12, fontWeight: '600', color: 'rgba(255,255,255,0.85)' },

  // Regular Cards
  newsCard: {
    marginHorizontal: 16, marginBottom: 14,
    backgroundColor: '#FFFFFF', borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09, shadowRadius: 10, elevation: 4,
  },
  cardLayout: { flexDirection: 'row', padding: 12 },
  imageContainer: { width: 116, height: 116, borderRadius: 16, overflow: 'hidden' },
  newsImage: { width: '100%', height: '100%', backgroundColor: '#E5E7EB' },
  miniCategoryBadge: {
    position: 'absolute', top: 7, left: 7,
    borderRadius: 9, overflow: 'hidden',
  },
  miniCategoryGradient: { width: 30, height: 30, justifyContent: 'center', alignItems: 'center' },
  miniCategoryIcon: { fontSize: 15 },
  trendingCorner: {
    position: 'absolute', top: 7, right: 7,
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center', alignItems: 'center',
  },
  trendingCornerIcon: { fontSize: 13 },
  cardContent: { flex: 1, marginLeft: 13, justifyContent: 'space-between' },
  newsTitle: {
    fontSize: 15.5, fontWeight: '700', color: '#1F2937',
    lineHeight: 21, marginBottom: 5,
  },
  newsDescription: { fontSize: 12.5, color: '#6B7280', lineHeight: 18, marginBottom: 8 },
  cardFooter: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  sourceInfo: {
    flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 8,
  },
  sourceIcon: { fontSize: 11, marginRight: 5 },
  sourceName: { fontSize: 11.5, fontWeight: '700', color: '#667eea', flex: 1 },
  timeText: { fontSize: 11, color: '#9CA3AF', fontWeight: '500' },

  // Load More
  loadMoreContainer: {
    flexDirection: 'row', justifyContent: 'center',
    alignItems: 'center', paddingVertical: 20, gap: 10,
  },
  loadMoreText: { fontSize: 13, color: '#667eea', fontWeight: '600' },

  // Empty State
  emptyState: {
    alignItems: 'center', paddingVertical: 80, paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 90, height: 90, borderRadius: 45,
    justifyContent: 'center', alignItems: 'center', marginBottom: 18,
  },
  emptyIcon: { fontSize: 44 },
  emptyText: { fontSize: 18, fontWeight: '700', color: '#1F2937', marginBottom: 7, textAlign: 'center' },
  emptySubtext: { fontSize: 13, color: '#9CA3AF', textAlign: 'center' },
});

export default News;
