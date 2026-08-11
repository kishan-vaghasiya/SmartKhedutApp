import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  FlatList,
  Alert,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const CommunityPostDetails = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { post } = route.params ?? {};

  const [commentText, setCommentText] = useState<string>('');
  const [replyTo, setReplyTo] = useState<any>(null); // { commentId, userName }
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const scrollViewRef = useRef<any>(null);
  const inputRef = useRef<any>(null);

  const categories = [
    { id: 'all', label: 'બધું', icon: '🌾', color: '#F97316' },
    { id: 'disease', label: 'રોગ-કીટક', icon: '🐛', color: '#EF4444' },
    { id: 'fertilizer', label: 'ખાતર', icon: '🧪', color: '#10B981' },
    { id: 'irrigation', label: 'સિંચાઈ', icon: '💧', color: '#3B82F6' },
    { id: 'tips', label: 'ટિપ્સ', icon: '💡', color: '#F59E0B' },
    { id: 'equipment', label: 'સાધનો', icon: '🚜', color: '#8B5CF6' },
  ];

  const [comments, setComments] = useState([
    {
      id: 'c1',
      userName: 'સુરેશભાઈ ચૌધરી',
      userAvatar: '🧑‍🌾',
      location: 'સુરત, ગુજરાત',
      timeAgo: '1 કલાક પહેલાં',
      text: 'આ રોગ "Early Leaf Spot" છે. Mancozeb 75% WP ૨.૫ ગ્રામ પ્રતિ લિટર પાણીમાં ઓગાળીને છંટકાવ કરો. ૧૫ દિવસ પછી ફરી છંટકાવ કરો.',
      likes: 12,
      isLiked: false,
      isVerified: true,
      isExpert: false,
      replies: [
        {
          id: 'r1',
          userName: 'રમેશભાઈ પટેલ',
          userAvatar: '👨‍🌾',
          timeAgo: '45 મિનિટ પહેલાં',
          text: 'ખૂબ ખૂબ આભાર ભાઈ! 🙏 આ દવા ક્યાં મળશે?',
          likes: 3,
          isLiked: false,
        },
        {
          id: 'r2',
          userName: 'સુરેશભાઈ ચૌધરી',
          userAvatar: '🧑‍🌾',
          timeAgo: '40 મિનિટ પહેલાં',
          text: 'કોઈ પણ ખેત-સેવા કેન્દ્ર પર મળી જશે. ગ્રામ સ્તરે પણ ઉપલબ્ધ છે.',
          likes: 5,
          isLiked: false,
        },
      ],
    },
    {
      id: 'c2',
      userName: 'ડૉ. ભાવિનભાઈ શાહ',
      userAvatar: '👨‍⚕️',
      location: 'આણંદ, ગુજરાત',
      timeAgo: '2 કલાક પહેલાં',
      text: 'Cercospora arachidicola ફૂગ થી થતો આ રોગ વ્યાપક છે. ભેજવાળા વાતાવરણ અને ઓછો સૂર્યપ્રકાશ હોય ત્યારે વધુ ફેલાય. Chlorothalonil પણ અસરકારક છે.',
      likes: 28,
      isLiked: true,
      isVerified: true,
      isExpert: true,
      replies: [],
    },
    {
      id: 'c3',
      userName: 'જગદીશભાઈ વાઘેલા',
      userAvatar: '🧔‍♂️',
      location: 'ભાવનગર, ગુજરાત',
      timeAgo: '3 કલાક પહેલાં',
      text: 'મારા ખેતરમાં પણ ગઈ સાલ આ જ સમસ્યા હતી. ખેત-ઔષધ "Saaf" (Carbendazim + Mancozeb) ઉત્તમ કામ કર્યું. ૩ ગ્રામ/લિટર.',
      likes: 9,
      isLiked: false,
      isVerified: false,
      isExpert: false,
      replies: [
        {
          id: 'r3',
          userName: 'હેમાભાઈ',
          userAvatar: '👱‍♂️',
          timeAgo: '2 કલાક પહેલાં',
          text: 'Saaf ખૂબ સારી દવા છે, ઘણા ખેડૂત ભાઈઓ ઉપયોગ કરે. 👍',
          likes: 2,
          isLiked: false,
        },
      ],
    },
  ]);

  const [expandedReplies, setExpandedReplies] = useState({});

  const toggleReplies = (commentId) => {
    setExpandedReplies(prev => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  const handleCommentLike = (commentId, isReply = false, parentId = null) => {
    if (isReply && parentId) {
      setComments(comments.map(c => {
        if (c.id === parentId) {
          return {
            ...c,
            replies: c.replies.map(r =>
              r.id === commentId
                ? { ...r, isLiked: !r.isLiked, likes: r.isLiked ? r.likes - 1 : r.likes + 1 }
                : r
            ),
          };
        }
        return c;
      }));
    } else {
      setComments(comments.map(c =>
        c.id === commentId
          ? { ...c, isLiked: !c.isLiked, likes: c.isLiked ? c.likes - 1 : c.likes + 1 }
          : c
      ));
    }
  };

  const handleReply = (commentId, userName) => {
    setReplyTo({ commentId, userName });
    setCommentText(`@${userName} `);
    inputRef.current?.focus();
    // scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 300);
  };

  const cancelReply = () => {
    setReplyTo(null);
    setCommentText('');
  };

  const handleSendComment = () => {
    if (!commentText.trim()) return;

    const newComment = {
      id: `c${Date.now()}`,
      userName: 'તમે',
      userAvatar: '👤',
      location: 'તમારું સ્થાન',
      timeAgo: 'હમણાં જ',
      text: commentText.trim(),
      likes: 0,
      isLiked: false,
      isVerified: false,
      isExpert: false,
      replies: [],
    };

    if (replyTo) {
      // Add as reply
      const newReply = {
        id: `r${Date.now()}`,
        userName: 'તમે',
        userAvatar: '👤',
        timeAgo: 'હમણાં જ',
        text: commentText.trim(),
        likes: 0,
        isLiked: false,
      };

      setComments(comments.map(c =>
        c.id === replyTo.commentId
          ? { ...c, replies: [...c.replies, newReply] }
          : c
      ));

      // Auto expand replies
      setExpandedReplies(prev => ({ ...prev, [replyTo.commentId]: true }));
      setReplyTo(null);
    } else {
      setComments([...comments, newComment]);
    }

    setCommentText('');
  };

  const category = categories.find(c => c.id === post.category);

  const renderReply = (reply, parentId) => (
    <View key={reply.id} style={styles.replyCard}>
      <View style={styles.replyLine} />
      <View style={styles.replyContent}>
        <View style={styles.replyHeader}>
          <Text style={styles.replyAvatar}>{reply.userAvatar}</Text>
          <View style={styles.replyMeta}>
            <Text style={styles.replyUserName}>{reply.userName}</Text>
            <Text style={styles.replyTime}>{reply.timeAgo}</Text>
          </View>
        </View>
        <Text style={styles.replyText}>{reply.text}</Text>
        <View style={styles.replyActions}>
          <TouchableOpacity
            style={styles.smallActionBtn}
            onPress={() => handleCommentLike(reply.id, true, parentId)}
          >
            <Text style={styles.smallActionIcon}>{reply.isLiked ? '❤️' : '🤍'}</Text>
            <Text style={[styles.smallActionText, reply.isLiked && { color: '#EF4444' }]}>
              {reply.likes > 0 ? reply.likes : ''}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.smallActionBtn}
            onPress={() => handleReply(parentId, reply.userName)}
          >
            <Text style={styles.smallActionText}>↩ જવાબ આપો</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderComment = (comment) => (
    <View key={comment.id} style={styles.commentCard}>
      {/* Comment Header */}
      <View style={styles.commentHeader}>
        <View style={styles.commentAvatarWrap}>
          <Text style={styles.commentAvatar}>{comment.userAvatar}</Text>
          {comment.isVerified && (
            <View style={styles.verifiedDot}>
              <Text style={styles.verifiedDotText}>✓</Text>
            </View>
          )}
        </View>

        <View style={styles.commentMeta}>
          <View style={styles.commentNameRow}>
            <Text style={styles.commentUserName}>{comment.userName}</Text>
            {comment.isExpert && (
              <View style={styles.expertChip}>
                <Text style={styles.expertChipText}>⭐ Expert</Text>
              </View>
            )}
          </View>
          {comment.location && (
            <Text style={styles.commentLocation}>📍 {comment.location} · {comment.timeAgo}</Text>
          )}
        </View>
      </View>

      {/* Comment Text */}
      <Text style={styles.commentText}>{comment.text}</Text>

      {/* Comment Actions */}
      <View style={styles.commentActions}>
        <TouchableOpacity
          style={styles.commentActionBtn}
          onPress={() => handleCommentLike(comment.id)}
        >
          <Text style={styles.commentActionIcon}>{comment.isLiked ? '❤️' : '🤍'}</Text>
          <Text style={[styles.commentActionText, comment.isLiked && { color: '#EF4444' }]}>
            {comment.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.commentActionBtn}
          onPress={() => handleReply(comment.id, comment.userName)}
        >
          <Text style={styles.commentActionIcon}>💬</Text>
          <Text style={styles.commentActionText}>જવાબ આપો</Text>
        </TouchableOpacity>

        {comment.replies?.length > 0 && (
          <TouchableOpacity
            style={styles.commentActionBtn}
            onPress={() => toggleReplies(comment.id)}
          >
            <Text style={styles.commentActionText}>
              {expandedReplies[comment.id]
                ? `▲ છુપાવો`
                : `▼ ${comment.replies.length} જવાબ`}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Replies */}
      {expandedReplies[comment.id] && comment.replies?.length > 0 && (
        <View style={styles.repliesContainer}>
          {comment.replies.map(reply => renderReply(reply, comment.id))}
        </View>
      )}

      {/* Show replies hint if not expanded */}
      {!expandedReplies[comment.id] && comment.replies?.length > 0 && (
        <TouchableOpacity
          style={styles.showRepliesHint}
          onPress={() => toggleReplies(comment.id)}
        >
          <View style={styles.hintLine} />
          <Text style={styles.showRepliesText}>
            {comment.replies[0].userAvatar} {comment.replies[0].userName} અને {comment.replies.length > 1 ? `${comment.replies.length - 1} અન્ય` : ''} એ જવાબ આપ્યો
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      {/* Header */}
      <LinearGradient colors={['#7C3AED', '#6D28D9']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>પોસ્ટ વિગત</Text>
        <TouchableOpacity style={styles.saveTopBtn} onPress={() => setIsSaved(!isSaved)}>
          <Text style={styles.saveTopIcon}>{isSaved ? '🔖' : '📑'}</Text>
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Post Card */}
        <View style={styles.postCard}>
          {/* User Info */}
          <View style={styles.postHeader}>
            <View style={styles.userInfo}>
              <View style={styles.avatarWrap}>
                <Text style={styles.avatarText}>{post.userAvatar}</Text>
                {post.verified && (
                  <View style={styles.verifiedBadge}>
                    <Text style={styles.verifiedText}>✓</Text>
                  </View>
                )}
              </View>
              <View style={styles.userDetails}>
                <View style={styles.nameRow}>
                  <Text style={styles.postUserName}>{post.userName}</Text>
                  {post.isExpert && (
                    <View style={styles.expertBadge}>
                      <Text style={styles.expertBadgeText}>Expert</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.postMeta}>📍 {post.location} · {post.timeAgo}</Text>
              </View>
            </View>
          </View>

          {/* Category Badge */}
          <View style={[styles.catBadge, { backgroundColor: category?.color + '20' }]}>
            <Text style={styles.catBadgeIcon}>{category?.icon}</Text>
            <Text style={[styles.catBadgeText, { color: category?.color }]}>{category?.label}</Text>
          </View>

          {/* Post Title & Description */}
          <Text style={styles.postTitle}>{post.title}</Text>
          <Text style={styles.postDesc}>{post.description}</Text>

          {/* Post Images */}
          {post.images && post.images.length > 0 && (
            <View style={styles.imagesSection}>
              <ScrollView
                horizontal
                pagingEnabled={post.images.length > 1}
                showsHorizontalScrollIndicator={false}
                onScroll={(e) => {
                  const idx = Math.round(e.nativeEvent.contentOffset.x / (width - 32));
                  setActiveImageIndex(idx);
                }}
                scrollEventThrottle={16}
              >
                {post.images.map((img, index) => (
                  <Image
                    key={index}
                    source={{ uri: img }}
                    style={[styles.postImage, post.images.length === 1 && styles.postImageFull]}
                  />
                ))}
              </ScrollView>
              {post.images.length > 1 && (
                <View style={styles.imageDots}>
                  {post.images.map((_, i) => (
                    <View
                      key={i}
                      style={[styles.dot, i === activeImageIndex && styles.dotActive]}
                    />
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Post Actions */}
          <View style={styles.postActions}>
            <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
              <Text style={styles.actionIcon}>{isLiked ? '❤️' : '🤍'}</Text>
              <Text style={[styles.actionText, isLiked && { color: '#EF4444' }]}>{likesCount}</Text>
            </TouchableOpacity>

            <View style={styles.actionBtn}>
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionText}>{comments.length + comments.reduce((acc, c) => acc + (c.replies?.length || 0), 0)}</Text>
            </View>

            <TouchableOpacity style={styles.actionBtn}>
              <Text style={styles.actionIcon}>📤</Text>
              <Text style={styles.actionText}>{post.shares}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Comments Section */}
        <View style={styles.commentsSection}>
          <View style={styles.commentsSectionHeader}>
            <Text style={styles.commentsSectionTitle}>💬 ટિપ્પણીઓ</Text>
            <View style={styles.commentCountBadge}>
              <Text style={styles.commentCountText}>
                {comments.length + comments.reduce((acc, c) => acc + (c.replies?.length || 0), 0)}
              </Text>
            </View>
          </View>

          {comments.length === 0 ? (
            <View style={styles.noComments}>
              <Text style={styles.noCommentsIcon}>🌱</Text>
              <Text style={styles.noCommentsText}>હજુ કોઈ ટિપ્પણી નથી</Text>
              <Text style={styles.noCommentsSubText}>સૌ પ્રથમ ટિપ્પણી કરો!</Text>
            </View>
          ) : (
            comments.map(comment => renderComment(comment))
          )}

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Comment Input Box */}
      <View style={styles.commentInputContainer}>
        {replyTo && (
          <View style={styles.replyBanner}>
            <Text style={styles.replyBannerText}>
              ↩ {replyTo.userName} ને જવાબ આપી રહ્યા છો
            </Text>
            <TouchableOpacity onPress={cancelReply}>
              <Text style={styles.replyBannerCancel}>✕</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.inputRow}>
          <Text style={styles.myAvatar}>👤</Text>
          <TextInput
            ref={inputRef}
            style={styles.commentInput}
            placeholder={replyTo ? `@${replyTo.userName} ને જવાબ આપો...` : 'ટિપ્પણી લખો...'}
            placeholderTextColor="#9CA3AF"
            value={commentText}
            onChangeText={setCommentText}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !commentText.trim() && styles.sendBtnDisabled]}
            onPress={handleSendComment}
            disabled={!commentText.trim()}
          >
            <LinearGradient
              colors={commentText.trim() ? ['#8B5CF6', '#7C3AED'] : ['#D1D5DB', '#D1D5DB']}
              style={styles.sendBtnGradient}
            >
              <Text style={styles.sendBtnIcon}>🚀</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  saveTopBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveTopIcon: {
    fontSize: 24,
  },
  scrollView: {
    flex: 1,
  },

  // Post Card
  postCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  avatarWrap: {
    position: 'relative',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 44,
    width: 52,
    height: 52,
    textAlign: 'center',
    lineHeight: 52,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#10B981',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  verifiedText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  postUserName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  expertBadge: {
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  expertBadgeText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  postMeta: {
    fontSize: 13,
    color: '#6B7280',
  },
  catBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  catBadgeIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  catBadgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  postTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
    lineHeight: 28,
  },
  postDesc: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 14,
  },
  imagesSection: {
    marginBottom: 14,
    borderRadius: 14,
    overflow: 'hidden',
  },
  postImage: {
    width: (width - 64) * 0.7,
    height: 220,
    borderRadius: 14,
    marginRight: 10,
    backgroundColor: '#F3F4F6',
  },
  postImageFull: {
    width: width - 64,
  },
  imageDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: '#7C3AED',
    width: 16,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 20,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionIcon: {
    fontSize: 22,
  },
  actionText: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '600',
  },

  // Comments Section
  commentsSection: {
    paddingHorizontal: 16,
  },
  commentsSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  commentsSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  commentCountBadge: {
    backgroundColor: '#7C3AED',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  commentCountText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  noComments: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noCommentsIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  noCommentsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  noCommentsSubText: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 4,
  },

  // Comment Card
  commentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  commentAvatarWrap: {
    position: 'relative',
    marginRight: 10,
  },
  commentAvatar: {
    fontSize: 34,
    width: 42,
    height: 42,
    textAlign: 'center',
    lineHeight: 42,
  },
  verifiedDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#10B981',
    width: 15,
    height: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  verifiedDotText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  commentMeta: {
    flex: 1,
  },
  commentNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  commentUserName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
  },
  expertChip: {
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  expertChipText: {
    fontSize: 10,
    color: '#7C3AED',
    fontWeight: 'bold',
  },
  commentLocation: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  commentText: {
    fontSize: 15,
    color: '#1F2937',
    lineHeight: 23,
    marginBottom: 12,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  commentActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  commentActionIcon: {
    fontSize: 17,
  },
  commentActionText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
  },

  // Show Replies Hint
  showRepliesHint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  hintLine: {
    width: 28,
    height: 1.5,
    backgroundColor: '#D1D5DB',
  },
  showRepliesText: {
    fontSize: 13,
    color: '#7C3AED',
    fontWeight: '600',
  },

  // Replies
  repliesContainer: {
    marginTop: 12,
    paddingLeft: 8,
  },
  replyCard: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  replyLine: {
    width: 2,
    backgroundColor: '#E5E7EB',
    borderRadius: 1,
    marginRight: 12,
    marginLeft: 6,
  },
  replyContent: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 10,
  },
  replyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  replyAvatar: {
    fontSize: 26,
    marginRight: 8,
  },
  replyMeta: {},
  replyUserName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  replyTime: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  replyText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
  replyActions: {
    flexDirection: 'row',
    gap: 12,
  },
  smallActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  smallActionIcon: {
    fontSize: 14,
  },
  smallActionText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },

  // Comment Input
  commentInputContainer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 8,
  },
  replyBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  replyBannerText: {
    fontSize: 13,
    color: '#7C3AED',
    fontWeight: '600',
  },
  replyBannerCancel: {
    fontSize: 16,
    color: '#7C3AED',
    fontWeight: 'bold',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingTop: 10,
    gap: 10,
  },
  myAvatar: {
    fontSize: 32,
    marginBottom: 4,
  },
  commentInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    fontSize: 15,
    color: '#1F2937',
    maxHeight: 100,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sendBtn: {
    marginBottom: 2,
  },
  sendBtnDisabled: {
    opacity: 0.6,
  },
  sendBtnGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnIcon: {
    fontSize: 20,
  },
});

export default CommunityPostDetails;
