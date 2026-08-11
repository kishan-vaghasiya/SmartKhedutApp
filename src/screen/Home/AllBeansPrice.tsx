import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, RefreshControl,
  SafeAreaView, StatusBar, ActivityIndicator,
} from 'react-native';
import COLORS from '../../theme/Colors';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import axios from 'axios';

const API_KEY     = '579b464db66ec23bdd00000186ff41e9a224457954ed90c23209e931';
const RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';
const BASE_URL    = `https://api.data.gov.in/resource/${RESOURCE_ID}`;

const GUJARAT_CROPS = [
  { id: 'chana',     nameGu: 'ચણા',    nameEn: 'Chickpea (Gram)',    apiName: 'Gram',       icon: '🟡', iconBg: '#fff9c4' },
  { id: 'tuver',     nameGu: 'તુવેર',  nameEn: 'Pigeon Pea (Tur)',   apiName: 'Tur',        icon: '🟤', iconBg: '#efebe9' },
  { id: 'mug',       nameGu: 'મગ',     nameEn: 'Green Gram (Moong)', apiName: 'Moong',      icon: '🟢', iconBg: '#e8f5e9' },
  { id: 'math',      nameGu: 'મઠ',     nameEn: 'Moth Bean',          apiName: 'Moth',       icon: '🫘', iconBg: '#f3e5f5' },
  { id: 'val',       nameGu: 'વાલ',    nameEn: 'Field Bean',         apiName: 'Val',        icon: '🫘', iconBg: '#e0f7fa' },
  { id: 'cholia',    nameGu: 'ચોળી',  nameEn: 'Cow Pea (Chawli)',   apiName: 'Cowpea',     icon: '🔴', iconBg: '#ffebee' },
  { id: 'masur',     nameGu: 'મસૂર',  nameEn: 'Lentil (Masoor)',    apiName: 'Lentil',     icon: '🟠', iconBg: '#fff3e0' },
  { id: 'udad',      nameGu: 'અડદ',   nameEn: 'Black Gram (Urad)',  apiName: 'Black Gram', icon: '⚫', iconBg: '#f5f5f5' },
  { id: 'groundnut', nameGu: 'મગફળી', nameEn: 'Groundnut',           apiName: 'Groundnut',  icon: '🥜', iconBg: '#fce4ec' },
  { id: 'til',       nameGu: 'તલ',    nameEn: 'Sesame (Til)',        apiName: 'Sesamum',    icon: '🌾', iconBg: '#fffde7' },
];

const DAYS   = ['રવિ','સોમ','મંગળ','બુધ','ગુરુ','શુક્ર','શનિ'];
const MONTHS = ['જાન','ફેબ','માર','એપ','મે','જૂન','જુલ','ઓગ','સપ','ઓક','નવ','ડિસ'];

function calcTrend(lo, hi, md) {
  const mid = (lo + hi) / 2;
  if (md > mid + 20) return 'up';
  if (md < mid - 20) return 'down';
  return 'flat';
}

const TREND_MAP = {
  up:   { bg: '#e8f5e9', color: '#2e7d32', label: '▲ વધ્યો' },
  down: { bg: '#ffebee', color: '#c62828', label: '▼ ઘટ્યો' },
  flat: { bg: '#f5f5f5', color: '#757575', label: '— સ્થિર' },
};

function PriceCard({ item }) {
  const tr = TREND_MAP[item.trend];
  return (
    <View style={s.card}>
      <View style={s.cardTop}>
        <View style={[s.iconBox, { backgroundColor: item.iconBg }]}>
          <Text style={s.iconEmoji}>{item.icon}</Text>
        </View>
        <View style={s.cropInfo}>
          <Text style={s.cropGu}>{item.nameGu}</Text>
          <Text style={s.cropEn}>{item.nameEn}</Text>
          <View style={[s.badge, { backgroundColor: tr.bg }]}>
            <Text style={[s.badgeText, { color: tr.color }]}>{tr.label}</Text>
          </View>
        </View>
        <View style={s.priceCol}>
          <Text style={s.priceMain}>₹{item.md}</Text>
          <Text style={s.priceLabel}>20 કિ.ગ્રા.</Text>
        </View>
      </View>

      {!!item.market && (
        <View style={s.marketRow}>
          <Text style={s.marketText}>
            📍 {item.market}{item.district ? `, ${item.district}` : ''}
            {item.date ? `  •  ${item.date}` : ''}
          </Text>
        </View>
      )}

      <View style={s.cardBtm}>
        <View style={[s.stat, s.statBorder]}>
          <Text style={[s.statVal, { color: COLORS.error }]}>₹{item.lo}</Text>
          <Text style={s.statLbl}>ન્યૂનતમ</Text>
        </View>
        <View style={[s.stat, s.statBorder]}>
          <Text style={[s.statVal, { color: '#5d4037' }]}>₹{item.md}</Text>
          <Text style={s.statLbl}>સામાન્ય</Text>
        </View>
        <View style={s.stat}>
          <Text style={[s.statVal, { color: COLORS.primary }]}>₹{item.hi}</Text>
          <Text style={s.statLbl}>મહત્તમ</Text>
        </View>
      </View>
    </View>
  );
}

export default function AllBeansPrice() {
  const [data, setData]           = useState<any[]>([]);
  const [search, setSearch]       = useState<string>('');
  const [loading, setLoading]     = useState<boolean>(true);
  const [refresh, setRefresh]     = useState<boolean>(false);
  const [error, setError]         = useState<any>(null);
  const [time, setTime]           = useState<string>('');
  const [fetchDate, setFetchDate] = useState<string>('');

  const fetchPrices = useCallback(async (isRefresh = false) => {
    try {
      isRefresh ? setRefresh(true) : setLoading(true);
      setError(null);

      const response = await axios.get(BASE_URL, {
        params: {
          'api-key': API_KEY,
          format:    'json',
          limit:     500,
          'filters[state.keyword]': 'Gujarat',
        },
        timeout: 15000,
      });

      const records = response?.data?.records || [];

      if (records.length === 0) {
        setError('આજે Gujarat ના ભાવ ઉપલબ્ધ નથી.\nકાલ ફરી ચેક કરો.');
        setData([]);
        return;
      }

      const merged = GUJARAT_CROPS.map(crop => {
        const matches = records.filter(r =>
          r.commodity &&
          r.commodity.toLowerCase().includes(crop.apiName.toLowerCase())
        );

        if (matches.length === 0) return null;

        matches.sort((a, b) => Number(b.modal_price) - Number(a.modal_price));
        const best = matches[0];

        const lo = Math.round((Number(best.min_price)   / 100) * 20);
        const hi = Math.round((Number(best.max_price)   / 100) * 20);
        const md = Math.round((Number(best.modal_price) / 100) * 20);

        return {
          ...crop,
          lo,
          hi,
          md,
          trend:    calcTrend(lo, hi, md),
          market:   best.market        || '',
          district: best.district      || '',
          date:     best.arrival_date  || '',
        };
      }).filter(Boolean);

      setData(merged);
      setTime(new Date().toLocaleTimeString('en-IN'));
      if (records[0]?.arrival_date) setFetchDate(records[0].arrival_date);

    } catch (err: any) {
      console.error('API Error:', err);
      if (err?.code === 'ECONNABORTED') {
        setError('⏱️ Server slow che. Internet check karo ane retry karo.');
      } else if (err?.response?.status === 401) {
        setError('🔑 API Key invalid che.\ndata.gov.in pe check karo.');
      } else {
        setError('❌ Data load thayo nahi.\nInternet check karo ane retry karo.');
      }
    } finally {
      setLoading(false);
      setRefresh(false);
    }
  }, []);

  useEffect(() => { fetchPrices(); }, [fetchPrices]);

  const onRefresh = () => fetchPrices(true);

  const filtered = data.filter(d =>
    search === '' ||
    d.nameGu.includes(search) ||
    d.nameEn.toLowerCase().includes(search.toLowerCase())
  );

  const now = new Date();
  const dateStr = `${DAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;

  const ListHeader = (
    <>
      <View style={s.banner}>
        <Text style={s.bannerText}>
          ℹ️ ભાવ{' '}
          <Text style={{ fontWeight: '700' }}>Agmarknet (ભારત સરકાર)</Text>
          {' '}ના ડેટા પ્રમાણે. Quintal ભાવ પરથી 20 કિ.ગ્રા. ગણ્યા છે.
          {fetchDate ? `  •  તારીખ: ${fetchDate}` : ''}
        </Text>
      </View>

      <View style={s.searchBox}>
        <Text style={s.searchIcon}>🔍</Text>
        <TextInput
          style={s.searchInput}
          placeholder="કઠોળ શોધો... (દા.ત. ચણા)"
          placeholderTextColor={COLORS.placeholderColor}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={{ color: COLORS.placeholderColor, fontSize: moderateScale(14), paddingLeft: scale(8) }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={s.secTitle}>🌿 આજના ભાવ (20 કિ.ગ્રા.)</Text>
    </>
  );

  const ListFooter = (
    <>
      {filtered.length === 0 && !loading && !error && (
        <Text style={s.noResult}>🔍 કોઈ પરિણામ મળ્યું નહીં</Text>
      )}
      {!!time && (
        <Text style={s.source}>સ્ત્રોત: Agmarknet / data.gov.in  |  અપડેટ: {time}</Text>
      )}
      <View style={{ height: verticalScale(90) }} />
    </>
  );

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={s.header}>
        <View style={s.hRow}>
          <View style={s.hLogoWrap}>
            <Text style={s.hLogoEmoji}>🌾</Text>
          </View>
          <View style={s.hTitleBlock}>
            <Text style={s.hTitle}>સ્માર્ટ ખેડૂત</Text>
            <Text style={s.hTagline}>Smart Khedut</Text>
          </View>
          <View style={s.liveBadge}>
            <View style={s.liveDot} />
            <Text style={s.liveText}>LIVE</Text>
          </View>
        </View>

        <View style={s.hDivider} />

        <View style={s.hBottomRow}>
          <Text style={s.hSub} numberOfLines={2}>
            આજના કઠોળ અને તેલીબિયાં ભાવ{'\n'}20 કિ.ગ્રા. • Gujarat APMC
          </Text>
          <View style={s.datePill}>
            <Text style={s.datePillText}>📅  {dateStr}</Text>
          </View>
        </View>
      </View>

      {loading ? (
        <View style={s.centerWrap}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={s.loadingText}>Gujarat ના ભાવ લોડ થઈ રહ્યા છે...</Text>
        </View>

      ) : error ? (
        <View style={s.centerWrap}>
          <Text style={s.errorEmoji}>😕</Text>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={() => fetchPrices()}>
            <Text style={s.retryText}>🔄 ફરી પ્રયાસ કરો</Text>
          </TouchableOpacity>
        </View>

      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          contentContainerStyle={s.list}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              onRefresh={onRefresh}
              colors={[COLORS.primary]}
              tintColor={COLORS.primary}
            />
          }
          ListHeaderComponent={ListHeader}
          ListFooterComponent={ListFooter}
          renderItem={({ item }) => <PriceCard item={item} />}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.primary },

  header:      { backgroundColor: COLORS.primary, paddingHorizontal: scale(18), paddingTop: verticalScale(14), paddingBottom: verticalScale(18) },
  hRow:        { flexDirection: 'row', alignItems: 'center', gap: scale(12), marginBottom: verticalScale(10) },
  hLogoWrap:   { width: moderateScale(52), height: moderateScale(52), borderRadius: moderateScale(14), backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  hLogoEmoji:  { fontSize: moderateScale(28) },
  hTitleBlock: { flex: 1 },
  hTitle:      { fontSize: moderateScale(26), fontWeight: '800', color: COLORS.white, lineHeight: moderateScale(30) },
  hTagline:    { fontSize: moderateScale(12), color: 'rgba(255,255,255,0.65)', fontWeight: '400', marginTop: verticalScale(2) },

  liveBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: moderateScale(12), paddingHorizontal: scale(8), paddingVertical: verticalScale(4), gap: scale(5) },
  liveDot:   { width: moderateScale(7), height: moderateScale(7), borderRadius: moderateScale(4), backgroundColor: '#76ff03' },
  liveText:  { fontSize: moderateScale(10), fontWeight: '700', color: COLORS.white, letterSpacing: 0.8 },

  hDivider:    { height: 1, backgroundColor: 'rgba(255,255,255,0.20)', marginBottom: verticalScale(10) },
  hBottomRow:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: scale(8) },
  hSub:        { flex: 1, fontSize: moderateScale(11.5), color: 'rgba(255,255,255,0.85)', lineHeight: moderateScale(17) },
  datePill:    { backgroundColor: 'rgba(255,255,255,0.15)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)', borderRadius: moderateScale(20), paddingHorizontal: scale(12), paddingVertical: verticalScale(5) },
  datePillText:{ color: COLORS.white, fontSize: moderateScale(11) },

  centerWrap:  { flex: 1, backgroundColor: '#f5f1eb', alignItems: 'center', justifyContent: 'center', gap: verticalScale(12), paddingHorizontal: scale(30) },
  loadingText: { fontSize: moderateScale(14), color: COLORS.grey, marginTop: verticalScale(8) },
  errorEmoji:  { fontSize: moderateScale(48) },
  errorText:   { fontSize: moderateScale(14), color: COLORS.grey, textAlign: 'center', lineHeight: moderateScale(22) },
  retryBtn:    { backgroundColor: COLORS.primary, borderRadius: moderateScale(10), paddingHorizontal: scale(24), paddingVertical: verticalScale(10), marginTop: verticalScale(6) },
  retryText:   { color: COLORS.white, fontSize: moderateScale(14), fontWeight: '700' },

  list:        { backgroundColor: '#f5f1eb', padding: scale(12) },
  banner:      { backgroundColor: '#fff8e1', borderLeftWidth: 3, borderLeftColor: COLORS.Orange, borderRadius: moderateScale(8), padding: moderateScale(10), marginBottom: verticalScale(12) },
  bannerText:  { fontSize: moderateScale(11), color: '#5d4037', lineHeight: moderateScale(17) },
  searchBox:   { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderWidth: 1.5, borderColor: COLORS.secondary, borderRadius: moderateScale(10), paddingHorizontal: scale(10), height: verticalScale(48), marginBottom: verticalScale(14) },
  searchIcon:  { fontSize: moderateScale(16), marginRight: scale(6) },
  searchInput: { flex: 1, fontSize: moderateScale(14), color: COLORS.text },
  secTitle:    { fontSize: moderateScale(14), fontWeight: '700', color: COLORS.primary, marginBottom: verticalScale(10) },

  card:        { backgroundColor: COLORS.white, borderRadius: moderateScale(14), marginBottom: verticalScale(10), overflow: 'hidden', elevation: 2, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
  cardTop:     { flexDirection: 'row', alignItems: 'center', padding: moderateScale(12), gap: scale(10) },
  iconBox:     { width: moderateScale(48), height: moderateScale(48), borderRadius: moderateScale(11), alignItems: 'center', justifyContent: 'center' },
  iconEmoji:   { fontSize: moderateScale(22) },
  cropInfo:    { flex: 1 },
  cropGu:      { fontSize: moderateScale(17), fontWeight: '700', color: '#1a1a1a' },
  cropEn:      { fontSize: moderateScale(10), color: COLORS.grey, marginBottom: verticalScale(3) },
  badge:       { alignSelf: 'flex-start', borderRadius: moderateScale(12), paddingHorizontal: scale(8), paddingVertical: verticalScale(2) },
  badgeText:   { fontSize: moderateScale(10.5), fontWeight: '700' },
  priceCol:    { alignItems: 'flex-end' },
  priceMain:   { fontSize: moderateScale(20), fontWeight: '800', color: COLORS.primary },
  priceLabel:  { fontSize: moderateScale(10), color: COLORS.grey, marginTop: verticalScale(2) },

  marketRow:   { backgroundColor: '#f0f7f0', paddingHorizontal: scale(12), paddingVertical: verticalScale(4) },
  marketText:  { fontSize: moderateScale(10), color: COLORS.primary, fontWeight: '500' },

  cardBtm:     { flexDirection: 'row', backgroundColor: '#f9f9f6', borderTopWidth: 1, borderTopColor: '#f0f0e8', paddingVertical: verticalScale(7) },
  stat:        { flex: 1, alignItems: 'center' },
  statBorder:  { borderRightWidth: 1, borderRightColor: '#e8e8e0' },
  statVal:     { fontSize: moderateScale(13), fontWeight: '700' },
  statLbl:     { fontSize: moderateScale(9), color: COLORS.lightGrey, marginTop: verticalScale(1) },

  noResult:    { textAlign: 'center', color: COLORS.placeholderColor, fontSize: moderateScale(14), paddingVertical: verticalScale(24) },
  source:      { textAlign: 'center', fontSize: moderateScale(10), color: COLORS.lightGrey, marginTop: verticalScale(6) },
});
