import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import { moderateScale, scale } from '../../utils/Scalling';

const categories = [
  { id: 'vegetables', label: 'શાકભાજી', icon: '🥬' },
  { id: 'grains', label: 'અનાજ', icon: '🌾' },
  { id: 'oilseeds', label: 'તેલીબિયાં', icon: '🥜' },
  { id: 'cotton', label: 'કપાસ', icon: '🧶' },
  { id: 'fruits', label: 'ફળો', icon: '🍎' },
];

const units = [
  { value: 'kg', label: 'કિલો (kg)' },
  { value: 'quintal', label: 'ક્વિન્ટલ' },
  { value: 'ton', label: 'ટન' },
  { value: 'piece', label: 'નંગ' },
];

const AddPost = () => {
  const navigation = useNavigation();
  const [newProduct, setNewProduct] = useState({
    title: '',
    price: '',
    quantity: '',
    unit: 'kg',
    category: 'vegetables',
    description: '',
    location: '',
    photos: [],
  });

  const pickImage = async () => {
    const options = { mediaType: 'photo', quality: 0.8, selectionLimit: 5 };
    launchImageLibrary(options, (response) => {
      if (response.didCancel) return;
      if (response.errorCode) { Alert.alert('Error', response.errorMessage); return; }
      const selectedImages = response.assets?.filter(asset => asset.uri).map(asset => asset.uri);
      setNewProduct({ ...newProduct, photos: [...newProduct.photos, ...selectedImages] });
    });
  };

  const takePhoto = async () => {
    const options = { mediaType: 'photo', quality: 0.8, saveToPhotos: true };
    launchCamera(options, (response) => {
      if (response.didCancel) return;
      if (response.errorCode) { Alert.alert('Error', response.errorMessage); return; }
      const imageUri = response.assets[0].uri;
      setNewProduct({ ...newProduct, photos: [...newProduct.photos, imageUri] });
    });
  };

  const removePhoto = (index) => {
    const updatedPhotos = newProduct.photos.filter((_, i) => i !== index);
    setNewProduct({ ...newProduct, photos: updatedPhotos });
  };

  const handleSubmitProduct = () => {
    if (!newProduct.title || !newProduct.price || !newProduct.quantity) {
      Alert.alert('ભૂલ', 'કૃપા કરીને બધી માહિતી ભરો.');
      return;
    }
    if (newProduct.photos.length === 0) {
      Alert.alert('ભૂલ', 'ઓછામાં ઓછો એક ફોટો upload કરો.');
      return;
    }
    // Here you would send the product to backend or update global state
    Alert.alert('સફળતા!', 'તમારી પોસ્ટ સફળતાપૂર્વક ઉમેરાઈ છે! 🎉');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.modalTitle}>નવું ઉત્પાદન ઉમેરો</Text>
        <View style={{ width: 30 }} />
      </View>
      <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.fieldLabel}>ફોટો ઉમેરો *</Text>
        <View style={styles.photoSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {newProduct.photos.map((photo, index) => (
              <View key={index} style={styles.photoPreview}>
                <Image source={{ uri: photo }} style={styles.photoImage} />
                <TouchableOpacity style={styles.removePhotoButton} onPress={() => removePhoto(index)}>
                  <Text style={styles.removePhotoText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
            {newProduct.photos.length < 5 && (
              <>
                <TouchableOpacity style={styles.photoUploadButton} onPress={takePhoto}>
                  <Text style={styles.photoUploadIcon}>📷</Text>
                  <Text style={styles.photoUploadText}>ફોટો લો</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.photoUploadButton} onPress={pickImage}>
                  <Text style={styles.photoUploadIcon}>🖼️</Text>
                  <Text style={styles.photoUploadText}>ગેલેરી</Text>
                </TouchableOpacity>
              </>
            )}
          </ScrollView>
          <Text style={styles.photoHint}>મહત્તમ 5 ફોટો ઉમેરી શકો છો</Text>
        </View>
        <Text style={styles.fieldLabel}>ઉત્પાદનનું નામ *</Text>
        <TextInput style={styles.input} placeholder="દા.ત., તાજા મગફળી ઉત્તમ ગુણવત્તા" value={newProduct.title} onChangeText={(text) => setNewProduct({ ...newProduct, title: text })} />
        <Text style={styles.fieldLabel}>પ્રકાર *</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat.id} style={[styles.categoryOption, newProduct.category === cat.id && styles.categoryOptionActive]} onPress={() => setNewProduct({ ...newProduct, category: cat.id })}>
              <Text style={styles.categoryOptionIcon}>{cat.icon}</Text>
              <Text style={[styles.categoryOptionText, newProduct.category === cat.id && styles.categoryOptionTextActive]}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <Text style={styles.fieldLabel}>ભાવ (₹) *</Text>
        <TextInput style={styles.input} placeholder="દા.ત., 50" value={newProduct.price} onChangeText={(text) => setNewProduct({ ...newProduct, price: text })} keyboardType="numeric" />
        <View style={styles.row}>
          <View style={styles.halfField}>
            <Text style={styles.fieldLabel}>જથ્થો *</Text>
            <TextInput style={styles.input} placeholder="દા.ત., 100" value={newProduct.quantity} onChangeText={(text) => setNewProduct({ ...newProduct, quantity: text })} keyboardType="numeric" />
          </View>
          <View style={styles.halfField}>
            <Text style={styles.fieldLabel}>એકમ *</Text>
            <View style={styles.unitPicker}>
              {units.map((unit) => (
                <TouchableOpacity key={unit.value} style={[styles.unitOption, newProduct.unit === unit.value && styles.unitOptionActive]} onPress={() => setNewProduct({ ...newProduct, unit: unit.value })}>
                  <Text style={[styles.unitOptionText, newProduct.unit === unit.value && styles.unitOptionTextActive]}>{unit.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
        <Text style={styles.fieldLabel}>સ્થાન</Text>
        <TextInput style={styles.input} placeholder="દા.ત., અમદાવાદ, ગુજરાત" value={newProduct.location} onChangeText={(text) => setNewProduct({ ...newProduct, location: text })} />
        <Text style={styles.fieldLabel}>વિગત (વૈકલ્પિક)</Text>
        <TextInput style={[styles.input, styles.textArea]} placeholder="તમારા ઉત્પાદન વિશે વધુ માહિતી..." value={newProduct.description} onChangeText={(text) => setNewProduct({ ...newProduct, description: text })} multiline numberOfLines={4} textAlignVertical="top" />
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmitProduct} activeOpacity={0.8}>
          <LinearGradient colors={['#10B981', '#059669']} style={styles.submitButtonGradient}>
            <Text style={styles.submitButtonText}>પોસ્ટ કરો 🚀</Text>
          </LinearGradient>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBEB' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  closeButton: { fontSize: 28, color: '#6B7280', fontWeight: '300' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  modalContent: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  fieldLabel: { fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', borderWidth: 1, borderColor: '#E5E7EB' },
  textArea: { height: 120, paddingTop: 14 },
  row: { flexDirection: 'row', gap: 12 },
  halfField: { flex: 1 },
  photoSection: { marginBottom: 8 },
  photoPreview: { width: 100, height: 100, marginRight: 12, borderRadius: 12, overflow: 'hidden', position: 'relative' },
  photoImage: { width: '100%', height: '100%' },
  removePhotoButton: { position: 'absolute', top: 4, right: 4, backgroundColor: 'rgba(0, 0, 0, 0.6)', width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  removePhotoText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  photoUploadButton: { width: 100, height: 100, backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 2, borderColor: '#E5E7EB', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  photoUploadIcon: { fontSize: 32, marginBottom: 4 },
  photoUploadText: { fontSize: 12, color: '#6B7280', fontWeight: '600' },
  photoHint: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
  categoryOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, marginRight: 8, marginTop: 8, borderWidth: 2, borderColor: '#E5E7EB' },
  categoryOptionActive: { backgroundColor: '#F97316', borderColor: '#F97316' },
  categoryOptionIcon: { fontSize: 20, marginRight: 8 },
  categoryOptionText: { fontSize: 14, color: '#6B7280', fontWeight: '600' },
  categoryOptionTextActive: { color: '#FFFFFF' },
  unitPicker: { marginTop: 8 },
  unitOption: { backgroundColor: '#FFFFFF', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  unitOptionActive: { backgroundColor: '#10B981', borderColor: '#10B981' },
  unitOptionText: { fontSize: 14, color: '#6B7280', fontWeight: '600', textAlign: 'center' },
  unitOptionTextActive: { color: '#FFFFFF' },
  submitButton: { marginTop: 24, borderRadius: 16, overflow: 'hidden', shadowColor: '#10B981', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  submitButtonGradient: { paddingVertical: 16, alignItems: 'center' },
  submitButtonText: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
});

export default AddPost;
