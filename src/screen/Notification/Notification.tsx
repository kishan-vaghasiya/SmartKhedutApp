import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { scale, verticalScale, moderateScale } from '../../utils/Scalling';
import { useLanguage } from '../../context/LanguageContext';
import COLORS from '../../theme/Colors';

const mockNotifications = [
  { id: '1', title: 'Mandi rates updated', body: 'New mandi rates available for Groundnut.', time: '2h' },
  { id: '2', title: 'Weather alert', body: 'Heavy rain expected tomorrow in your area.', time: '1d' },
];

export default function Notification({ navigation }) {
  const { strings } = useLanguage();
  const [items, setItems] = useState(mockNotifications);

  const clearAll = () => setItems([]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardBody}>{item.body}</Text>
      </View>
      <View style={styles.cardRight}>
        <Text style={styles.cardTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={['#2D6A10', '#1E4D0A']}
        style={styles.hero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.heroBubble1} />
        <View style={styles.heroBubble2} />

        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.appName}>SmartKhedut</Text>
        <Text style={styles.title}>{strings.notification_title}Notification</Text>
        {/* <Text style={styles.subtitle}>{strings.notification_subtitle}</Text> */}
      </LinearGradient>

      <View style={styles.container}>
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => { }}>
            <Text style={styles.actionText}>{strings.notification_mark_read}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={clearAll}>
            <Text style={styles.actionText}>{strings.notification_clear_all}</Text>
          </TouchableOpacity>
        </View>

        {items.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>{strings.notification_empty_title}</Text>
            <Text style={styles.emptySub}>{strings.notification_empty_subtext}</Text>
          </View>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(i) => i.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  hero: {
    paddingTop: Platform.OS === 'ios' ? verticalScale(40) : verticalScale(26),
    paddingBottom: verticalScale(18),
    paddingHorizontal: scale(20),
    overflow: 'hidden',
    borderBottomLeftRadius: moderateScale(10),
    borderBottomRightRadius: moderateScale(10),
    alignItems: 'center',
  },
  heroBubble1: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: scale(140),
    height: scale(140),
    borderRadius: scale(70),
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  heroBubble2: {
    position: 'absolute',
    bottom: -30,
    left: -20,
    width: scale(90),
    height: scale(90),
    borderRadius: scale(45),
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  backButton: {
    position: 'absolute',
    left: scale(14),
    top: Platform.OS === 'ios' ? verticalScale(48) : verticalScale(12),
    width: scale(40),
    height: scale(40),
    borderRadius: moderateScale(8),
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  backIcon: {
    fontSize: moderateScale(18),
    color: '#17440A',
    fontWeight: '700',
    bottom: 1
  },
  appName: {
    fontSize: moderateScale(11),
    fontWeight: '700',
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: verticalScale(6),
  },
  title: {
    fontSize: moderateScale(15),
    fontWeight: '500',
    color: '#fff'
  },
  subtitle: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.85)',
    marginTop: verticalScale(4)
  },
  container: {
    flex: 1,
    padding: scale(16)
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: scale(8),
    marginBottom: verticalScale(8)
  },
  actionBtn: {
    backgroundColor: '#fff',
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(8)
  },
  actionText: {
    color: '#2D6A10',
    fontWeight: '700'
  },
  listContent: {
    paddingBottom: verticalScale(24)
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: scale(12),
    borderRadius: moderateScale(10),
    marginBottom: verticalScale(10),
    alignItems: 'center',
    elevation: 1
  },
  cardLeft: {
    flex: 1
  },
  cardRight: {
    width: scale(60),
    alignItems: 'flex-end'
  },
  cardTitle: {
    fontWeight: '700',
    color: '#15390A'
  },
  cardBody: {
    color: '#5A6F4F', marginTop: verticalScale(4)
  },
  cardTime: {
    color: '#8AA16D',
    fontSize: moderateScale(12)
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  emptyTitle: {
    fontSize: moderateScale(18),
    fontWeight: '800',
    color: '#2D6A10'
  },
  emptySub: {
    marginTop: verticalScale(8),
    color: '#6B8A52',
    textAlign: 'center'
  },
});