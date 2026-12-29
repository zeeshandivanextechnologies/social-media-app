import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Contrast,
  Heart,
  MessageCircle,
  Search,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CATEGORIES = ['People', 'Posts', 'Hashtags', 'Audio', 'Places'] as const;

const POSTS = [
  {
    id: '1',
    author: 'Sophia Wilson',
    meta: '2h ago · Higashiyama',
    avatar: require('../../../assets/user_04.jpg'),
    image: require('../../../assets/feed_01.png'),
    before: 'Quiet stone alleys in ',
    match: 'Kyoto',
    after: ' right after sunrise rain.',
    likes: '2.4K',
    comments: '148',
  },
  {
    id: '2',
    author: 'Daniel Kim',
    meta: '6h ago · Nakagyo Ward',
    avatar: require('../../../assets/user_03.jpg'),
    image: require('../../../assets/onboarding_03.png'),
    before: 'Single-origin pour over at a hidden ',
    match: 'Kyoto',
    after: ' roastery.',
    likes: '1.1K',
    comments: '64',
  },
];

interface SearchPostsResultsScreenProps {
  onBack?: () => void;
  onOpenPeople?: () => void;
  onOpenHashtags?: () => void;
  onOpenAudio?: () => void;
  onOpenPlaces?: () => void;
  onOpenPost?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function SearchPostsResultsScreen({
  onBack,
  onOpenPeople,
  onOpenHashtags,
  onOpenAudio,
  onOpenPlaces,
  onOpenPost,
  onOpenProfile,
  onToggleTheme,
}: SearchPostsResultsScreenProps) {
  const [query, setQuery] = useState('kyoto');
  const [isFocused, setIsFocused] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onBack}
          activeOpacity={0.7}
          accessibilityLabel="Back"
        >
          <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>

        <View
          style={[styles.searchPill, isFocused && styles.searchPillFocused]}
        >
          <Search
            color={isFocused ? colors.primary : colors.textSecondary}
            size={16}
            strokeWidth={2}
          />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search..."
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      {/* Category Chips */}
      <View style={styles.chipsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CATEGORIES.map((cat) => {
            const isActive = cat === 'Posts';
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => {
                  if (cat === 'People') onOpenPeople?.();
                  if (cat === 'Hashtags') onOpenHashtags?.();
                  if (cat === 'Audio') onOpenAudio?.();
                  if (cat === 'Places') onOpenPlaces?.();
                }}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Posts Results</Text>
          <Text style={styles.countText}>1.8K posts</Text>
        </View>

        {/* Post Cards */}
        <View style={styles.list}>
          {POSTS.map((post) => (
            <View key={post.id} style={styles.card}>
              <TouchableOpacity
                style={styles.authorRow}
                onPress={onOpenProfile}
                activeOpacity={0.75}
              >
                <Image
                  source={post.avatar}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View>
                  <Text style={styles.authorName}>{post.author}</Text>
                  <Text style={styles.authorMeta}>{post.meta}</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={onOpenPost} activeOpacity={0.9}>
                <Image
                  source={post.image}
                  style={styles.postImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>

              <View style={styles.cardFooter}>
                <Text style={styles.caption}>
                  {post.before}
                  <Text style={styles.matchText}>{post.match}</Text>
                  {post.after}
                </Text>
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Heart
                      color={colors.textSecondary}
                      size={14}
                      strokeWidth={1.9}
                    />
                    <Text style={styles.statText}>{post.likes}</Text>
                  </View>
                  <View style={styles.statItem}>
                    <MessageCircle
                      color={colors.textSecondary}
                      size={14}
                      strokeWidth={1.9}
                    />
                    <Text style={styles.statText}>{post.comments}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: colors.background,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchPillFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
    padding: 0,
  },
  chipsWrap: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 10,
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: '#9BF0E1',
    borderColor: '#9BF0E1',
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  countText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 999,
  },
  authorName: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  authorMeta: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  postImage: {
    width: '100%',
    height: 170,
  },
  cardFooter: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  caption: {
    fontSize: 12,
    color: colors.textPrimary,
    lineHeight: 17,
    marginBottom: 8,
  },
  matchText: {
    color: colors.primary,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
