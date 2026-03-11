const fs = require('fs');

const path = '/Users/kishanvaghasiya/Desktop/React_Native/SmartKhedut/src/screen/CropScanner/CropDiseaseScanner.js';
let content = fs.readFileSync(path, 'utf8');

// The original SCY, HP, ANA, MS without "scn_" etc on inner properties.
const newStylesStr = `const styles = StyleSheet.create({
  // SCN
  scn_strip: { position: 'absolute', backgroundColor: 'rgba(0,0,0,0.60)' },
  scn_cTL: {
    position: 'absolute', top: 0, left: 0,
    width: 28, height: 28,
    borderTopWidth: 3, borderLeftWidth: 3,
    borderColor: '#4ADE80', borderTopLeftRadius: 5,
  },
  scn_cTR: {
    position: 'absolute', top: 0, right: 0,
    width: 28, height: 28,
    borderTopWidth: 3, borderRightWidth: 3,
    borderColor: '#4ADE80', borderTopRightRadius: 5,
  },
  scn_cBL: {
    position: 'absolute', bottom: 0, left: 0,
    width: 28, height: 28,
    borderBottomWidth: 3, borderLeftWidth: 3,
    borderColor: '#4ADE80', borderBottomLeftRadius: 5,
  },
  scn_cBR: {
    position: 'absolute', bottom: 0, right: 0,
    width: 28, height: 28,
    borderBottomWidth: 3, borderRightWidth: 3,
    borderColor: '#4ADE80', borderBottomRightRadius: 5,
  },
  scn_laserGroup: { position: 'absolute', left: 0, right: 0, top: 0 },
  scn_glowTop: { height: 14, backgroundColor: 'rgba(74,222,128,0.18)' },
  scn_laserLine: {
    height: 2, backgroundColor: '#4ADE80', shadowColor: '#4ADE80',
    shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 7, elevation: 4,
  },
  scn_glowBottom: { height: 14, backgroundColor: 'rgba(74,222,128,0.09)' },
  scn_hintRow: {
    position: 'absolute', left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7,
  },
  scn_hintDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#4ADE80' },
  scn_hintTxt: { color: '#D1FAE5', fontSize: 13, fontWeight: '600' },

  // HP
  hp_sheet: {
    flex: 1, backgroundColor: '#FFF', borderTopLeftRadius: 26, borderTopRightRadius: 26, marginTop: -22,
    paddingHorizontal: 22, paddingTop: 10, paddingBottom: 24, shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.07, shadowRadius: 12, elevation: 14,
  },
  hp_handle: { width: 38, height: 4, borderRadius: 2, backgroundColor: '#E5E7EB', alignSelf: 'center', marginBottom: 14 },
  hp_title: { fontSize: 22, fontWeight: '800', color: '#111827', textAlign: 'center' },
  hp_sub: { fontSize: 14, color: '#6B7280', textAlign: 'center', lineHeight: 22, marginTop: 5, marginBottom: 16 },
  hp_tips: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  hp_tip: { flex: 1, backgroundColor: '#F0FDF4', borderRadius: 12, paddingVertical: 10, alignItems: 'center', gap: 3, borderWidth: 1, borderColor: '#BBF7D0' },
  hp_tipIcon: { fontSize: 16 },
  hp_tipLbl: { fontSize: 11, fontWeight: '600', color: '#166534' },
  hp_camBtn: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 18, paddingVertical: 14, paddingHorizontal: 16,
    marginBottom: 10, shadowColor: '#16A34A', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.32, shadowRadius: 12, elevation: 6,
  },
  hp_camIconBox: { width: 46, height: 46, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  hp_camEmoji: { fontSize: 24 },
  hp_camTitle: { fontSize: 16, fontWeight: '800', color: '#FFF' },
  hp_camSub: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  hp_camArrow: { fontSize: 20, color: 'rgba(255,255,255,0.55)', marginLeft: 6 },
  hp_galBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#F9FAFB', borderRadius: 16, paddingVertical: 13, borderWidth: 1.5, borderColor: '#E5E7EB' },
  hp_galEmoji: { fontSize: 18 },
  hp_galLbl: { fontSize: 15, fontWeight: '700', color: '#374151' },

  // ANA
  ana_imgBox: { borderRadius: 22, overflow: 'hidden', marginBottom: 16, backgroundColor: '#0C2614' },
  ana_laserGroup: { position: 'absolute', left: 0, right: 0, top: 0 },
  ana_glowTop: { height: 14, backgroundColor: 'rgba(74,222,128,0.16)' },
  ana_laserLine: { height: 2, backgroundColor: '#4ADE80', shadowColor: '#4ADE80', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 7, elevation: 4 },
  ana_glowBottom: { height: 14, backgroundColor: 'rgba(74,222,128,0.09)' },
  ana_c: { position: 'absolute', width: 24, height: 24, borderColor: '#4ADE80' },
  ana_cTL: { top: 12, left: 12, borderTopWidth: 2, borderLeftWidth: 2, borderTopLeftRadius: 4 },
  ana_cTR: { top: 12, right: 12, borderTopWidth: 2, borderRightWidth: 2, borderTopRightRadius: 4 },
  ana_cBL: { bottom: 12, left: 12, borderBottomWidth: 2, borderLeftWidth: 2, borderBottomLeftRadius: 4 },
  ana_cBR: { bottom: 12, right: 12, borderBottomWidth: 2, borderRightWidth: 2, borderBottomRightRadius: 4 },
  ana_card: { backgroundColor: '#FFF', borderRadius: 22, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 14, elevation: 5 },
  ana_topRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  ana_iconBox: { width: 46, height: 46, borderRadius: 14, backgroundColor: '#F0FDF4', alignItems: 'center', justifyContent: 'center' },
  ana_iconEmoji: { fontSize: 24 },
  ana_cardTitle: { fontSize: 15, fontWeight: '800', color: '#111827' },
  ana_cardSub: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  ana_pct: { fontSize: 22, fontWeight: '900', color: '#16A34A' },
  ana_track: { height: 8, backgroundColor: '#F3F4F6', borderRadius: 4, overflow: 'hidden', marginBottom: 16 },
  ana_fill: { height: '100%', backgroundColor: '#16A34A', borderRadius: 4 },
  ana_steps: { flexDirection: 'row', justifyContent: 'space-around' },
  ana_step: { alignItems: 'center', gap: 6 },
  ana_dot: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  ana_dotOn: { backgroundColor: '#16A34A' },
  ana_dotTxt: { fontSize: 12, fontWeight: '800', color: '#9CA3AF' },
  ana_dotTxtOn: { color: '#FFF' },
  ana_stepLbl: { fontSize: 11, fontWeight: '600', color: '#9CA3AF' },
  ana_stepLblOn: { color: '#16A34A' },

  // MS
  ms_safe: { flex: 1, backgroundColor: '#FFF' },
  ms_safeDark: { backgroundColor: '#071A0D' },
  ms_root: { flex: 1, backgroundColor: '#F9FAFB' },
  ms_rootDark: { backgroundColor: '#071A0D' },
  ms_bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingVertical: 11, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2 },
  ms_barDark: { backgroundColor: '#071A0D', borderBottomColor: 'rgba(255,255,255,0.07)' },
  ms_backBtn: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  ms_backArrow: { fontSize: 20, color: '#111827' },
  ms_leafBadge: { width: 38, height: 38, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.10)', alignItems: 'center', justifyContent: 'center' },
  ms_leafEmoji: { fontSize: 20 },
  ms_barCenter: { alignItems: 'center' },
  ms_barTitle: { fontSize: 17, fontWeight: '800', color: '#111827' },
  ms_barSub: { fontSize: 11, color: '#9CA3AF', marginTop: 1 },
  ms_aiBadge: { backgroundColor: '#ECFDF5', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: '#BBF7D0' },
  ms_aiBadgeDark: { backgroundColor: 'rgba(74,222,128,0.12)', borderColor: 'rgba(74,222,128,0.25)' },
  ms_aiTxt: { color: '#16A34A', fontWeight: '800', fontSize: 12, letterSpacing: 1.5 },
});
`;

const replaceIndex = content.indexOf('const styles = StyleSheet.create({');
if (replaceIndex !== -1) {
  content = content.substring(0, replaceIndex) + newStylesStr;
  fs.writeFileSync(path, content, 'utf8');
  console.log('Fixed syntax error in styles');
} else {
  console.log('Could not find start of styles');
}
