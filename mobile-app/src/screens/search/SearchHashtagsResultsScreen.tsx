import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Search } from 'lucide-react-native';
import { colors } from '../../theme';

const CATEGORIES = ['People', 'Posts', 'Hashtags', 'Audio', 'Places'] as const;

const HASHTAGS = [
  { id: '1', tag: '#kyotominimal', posts: '142.8K posts', featured: true },
  { id: '2', tag: '#kyotocafe', posts: '84.1K posts' },
  { id: '3', tag: '#kyotoautumn', posts: '61.9K posts' },
  { id: '4', tag: '#kyotoarchitecture', posts: '29.4K posts' },
  { id: '5', tag: '#kyotostreets', posts: '18.7K posts' },
];

interface SearchHashtagsResultsScreenProps {
  onBack?: () => void;
  onOpenPeople?: () => void;
  onOpenPosts?: () => void;
  onOpenAudio?: () => void;
  onOpenPlaces?: () => void;
  onOpenHashtag?: () => void;
  onToggleTheme?: () => void;
}

export default function SearchHashtagsResultsScreen({
  onBack,
  onOpenPeople,
  onOpenPosts,
  onOpenAudio,
  onOpenPlaces,
  onOpenHashtag,
  onToggleTheme,
}: SearchHashtagsResultsScreenProps) {
  const [query, setQuery] = useState('kyoto');
  const [isFocused, setIsFocused] = useState(false);
  const [followingIds, setFollowingIds] = useState<string[]>(['2']);

  const toggleFollow = (id: string) => {
    setFollowingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
            const isActive = cat === 'Hashtags';
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => {
                  if (cat === 'People') onOpenPeople?.();
                  if (cat === 'Posts') onOpenPosts?.();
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
          <Text style={styles.sectionTitle}>Hashtags Results</Text>
          <Text style={styles.countText}>38 tags</Text>
        </View>

        {/* Hashtags Card */}
        <View style={styles.card}>
          {HASHTAGS.map((item, index) => {
            const isFollowing = followingIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={onOpenHashtag}
                activeOpacity={0.75}
              >
                <View
                  style={[
                    styles.hashCircle,
                    item.featured && styles.hashCircleFeatured,
                  ]}
                >
                  <Text style={styles.hashText}>#</Text>
                </View>

                <View style={styles.infoCol}>
                  <Text style={styles.tagText}>{item.tag}</Text>
                  <Text style={styles.metaText}>{item.posts}</Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.followBtn,
                    isFollowing && styles.followingBtn,
                  ]}
                  onPress={() => toggleFollow(item.id)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.followBtnText,
                      isFollowing && styles.followingBtnText,
                    ]}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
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
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  hashCircle: {
    width: 38,
    height: 38,
    borderRadius: 999,
    backgroundColor: '#EFE5DF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hashCircleFeatured: {
    backgroundColor: '#9BF0E1',
  },
  hashText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  infoCol: {
    flex: 1,
  },
  tagText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 1,
  },
  metaText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  followBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  followingBtn: {
    backgroundColor: '#F7EFEA',
    borderWidth: 1,
    borderColor: colors.border,
  },
  followBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  followingBtnText: {
    color: colors.textPrimary,
  },
});
