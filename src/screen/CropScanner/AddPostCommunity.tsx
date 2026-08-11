import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';

const postCategories = [
  { value: 'disease', label: 'રોગ-કીટક સમસ્યા', icon: '🐛' },
  { value: 'fertilizer', label: 'ખાતર સંબંધિત', icon: '🧪' },
  { value: 'irrigation', label: 'સિંચાઈ', icon: '💧' },
  { value: 'tips', label: 'ટિપ્સ શેર કરો', icon: '💡' },
  { value: 'equipment', label: 'સાધનો', icon: '🚜' },
  { value: 'other', label: 'અન્ય', icon: '📝' },
];

export default function AddPostCommunity() {
  const navigation = useNavigation<any>();
  const [newPost, setNewPost] = useState<{ title: string; description: string; category: string; photos: string[] }>({
    title: '',
    description: '',
    category: 'disease',
    photos: [],
  });

  const pickImage = async () => {
    const options = { mediaType: 'photo' as const, quality: 0.8 as const, selectionLimit: 5 };
    launchImageLibrary(options, (response) => {
      if (response.didCancel) return;
      if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
        return;
      }
      const selectedImages = (response.assets ?? []).map((a) => a.uri).filter((uri): uri is string => Boolean(uri));
      setNewPost(p => ({ ...p, photos: [...p.photos, ...selectedImages].slice(0, 5) }));
    });
  };

  const takePhoto = async () => {
    const options = { mediaType: 'photo' as const, quality: 0.8 as const, saveToPhotos: true };
    launchCamera(options, (response) => {
      if (response.didCancel) return;
      if (response.errorCode) {
        console.log('Camera Error: ', response.errorMessage);
        return;
      }
      const uri = response.assets?.[0]?.uri;
      if (uri) setNewPost(p => ({ ...p, photos: [...p.photos, uri].slice(0, 5) }));
    });
  };

  const removePhoto = (index: number) => {
    setNewPost(p => ({ ...p, photos: p.photos.filter((_, i) => i !== index) }));
  };

  const handleCreatePost = () => {
    if (!newPost.title || !newPost.description) {
      Alert.alert('જરૂરી ફીલ્ડ ખાલી છે', 'કૃપા કરીને શીર્ષક અને વિગત ભરો');
      return;
    }

    const post = {
      id: Date.now().toString(),
      userName: 'તમે',
      userAvatar: '👤',
      location: 'તમારું સ્થાન',
      timeAgo: 'હમણાં જ',
      category: newPost.category,
      title: newPost.title,
      description: newPost.description,
      images: newPost.photos,
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      isSaved: false,
      verified: false,
    };

    navigation.navigate('BottomTab', { screen: 'Community', params: { newPost: post } });
  };

  return (
    <View style={styles.container}>
      <View style={styles.modalHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.modalTitle}>નવી પોસ્ટ બનાવો</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.fieldLabel}>પ્રકાર પસંદ કરો *</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {postCategories.map((cat) => (
            <TouchableOpacity
              key={cat.value}
              style={[
                styles.postCategoryOption,
                newPost.category === cat.value && styles.postCategoryOptionActive,
              ]}
              onPress={() => setNewPost({ ...newPost, category: cat.value })}
            >
              <Text style={styles.postCategoryIcon}>{cat.icon}</Text>
              <Text
                style={[
                  styles.postCategoryText,
                  newPost.category === cat.value && styles.postCategoryTextActive,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.fieldLabel}>શીર્ષક *</Text>
        <TextInput
          style={styles.input}
          placeholder="દા.ત., મગફળીમાં આ રોગ શું છે?"
          value={newPost.title}
          onChangeText={(text) => setNewPost({ ...newPost, title: text })}
        />

        <Text style={styles.fieldLabel}>વિગત *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="તમારી સમસ્યા વિશે વિગતવાર લખો..."
          value={newPost.description}
          onChangeText={(text) => setNewPost({ ...newPost, description: text })}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />

        <Text style={styles.fieldLabel}>ફોટો ઉમેરો (વૈકલ્પિક)</Text>
        <View style={styles.photoSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {newPost.photos.map((photo, index) => (
              <View key={index} style={styles.photoPreview}>
                <Image source={{ uri: photo }} style={styles.photoImage} />
                <TouchableOpacity
                  style={styles.removePhotoButton}
                  onPress={() => removePhoto(index)}
                >
                  <Text style={styles.removePhotoText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}

            {newPost.photos.length < 5 && (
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

        <TouchableOpacity style={styles.submitButton} onPress={handleCreatePost} activeOpacity={0.8}>
          <LinearGradient colors={['#8B5CF6', '#7C3AED']} style={styles.submitButtonGradient}>
            <Text style={styles.submitButtonText}>પોસ્ટ કરો 🚀</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  closeButton: { fontSize: 28, color: '#6B7280', fontWeight: '300' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  modalContent: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  fieldLabel: { fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 8, marginTop: 16 },
  postCategoryOption: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', paddingHorizontal: 16,
    paddingVertical: 12, borderRadius: 12, marginRight: 8, marginTop: 8, borderWidth: 2, borderColor: '#E5E7EB',
  },
  postCategoryOptionActive: { backgroundColor: '#8B5CF6', borderColor: '#8B5CF6' },
  postCategoryIcon: { fontSize: 18, marginRight: 8 },
  postCategoryText: { fontSize: 14, color: '#6B7280', fontWeight: '600' },
  postCategoryTextActive: { color: '#FFFFFF' },
  input: { backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', borderWidth: 1, borderColor: '#E5E7EB' },
  textArea: { height: 150, paddingTop: 14 },
  photoSection: { marginBottom: 8 },
  photoPreview: { width: 100, height: 100, marginRight: 12, borderRadius: 12, overflow: 'hidden', position: 'relative' },
  photoImage: { width: '100%', height: '100%' },
  removePhotoButton: { position: 'absolute', top: 4, right: 4, backgroundColor: 'rgba(0,0,0,0.6)', width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  removePhotoText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  photoUploadButton: { width: 100, height: 100, backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 2, borderColor: '#E5E7EB', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  photoUploadIcon: { fontSize: 32, marginBottom: 4 },
  photoUploadText: { fontSize: 12, color: '#6B7280', fontWeight: '600' },
  photoHint: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
  submitButton: { marginTop: 24, borderRadius: 16, overflow: 'hidden', shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  submitButtonGradient: { paddingVertical: 16, alignItems: 'center' },
  submitButtonText: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
});

