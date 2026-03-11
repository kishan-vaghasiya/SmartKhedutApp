import React from 'react';
import { TouchableOpacity, Image, View, Text, StyleSheet } from 'react-native';

const ProductCard = ({ item, onPress }) => (
  <TouchableOpacity
    style={styles.productCard}
    activeOpacity={0.93}
    onPress={onPress}
  >
    <View style={styles.imageContainer}>
      <Image source={{ uri: item.image }} style={styles.productImage} />   
    </View>
    <View style={styles.productInfo}>
      <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.productPrice}>₹{item.price}</Text>
        <Text style={styles.productUnit}>/ {item.unit}</Text>
      </View>
      <Text style={styles.quantityText}>ઉપલબ્ધ: {item.quantity} {item.unit}</Text>
      <View style={styles.rowInfo}>
        <Text style={styles.sellerIcon}>👤</Text>
        <Text style={styles.sellerName} numberOfLines={1}>{item.seller}</Text>
      </View>
      <View style={styles.rowInfo}>
        <Text style={styles.locationIcon}>📍</Text>
        <Text style={styles.locationText} numberOfLines={1}>{item.location}</Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.ratingRow}>
          <Text style={styles.starIcon}>⭐</Text>
          <Text style={styles.ratingText}>{item.rating || 'નવું'}</Text>
        </View>
        <Text style={styles.postedTime}>{item.posted}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 18,
    marginHorizontal: 10,
    elevation: 4,
    overflow: 'hidden',
    shadowColor: '#EA580C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.13,
    shadowRadius: 10,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1.7,
    backgroundColor: '#F3F4F6',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  verifiedBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#22C55E',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 2,
  },
  verifiedText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  productInfo: {
    padding: 14,
    gap: 4,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EA580C',
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 2,
    gap: 4,
  },
  productPrice: {
    fontSize: 20,
    color: '#EA580C',
    fontWeight: 'bold',
  },
  productUnit: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 2,
    fontWeight: '600',
  },
  quantityText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 2,
  },
  rowInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
    gap: 2,
  },
  sellerIcon: {
    marginRight: 2,
    fontSize: 13,
  },
  sellerName: {
    fontSize: 13,
    color: '#374151',
    flex: 1,
  },
  locationIcon: {
    marginRight: 2,
    fontSize: 13,
  },
  locationText: {
    fontSize: 12,
    color: '#6B7280',
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    marginRight: 2,
  },
  ratingText: {
    fontSize: 13,
    color: '#F59E42',
  },
  postedTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});

export default ProductCard;
