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
import { ArrowLeft, BadgeCheck, Contrast, Search } from 'lucide-react-native';
import { colors } from '../../theme';

const CATEGORIES = ['People', 'Posts', 'Hashtags', 'Audio', 'Places'] as const;

const PEOPLE = [
  {
    id: 'sophia',
    name: 'Sophia Wilson',
    meta: '@sophia.kyoto · 84K followers',
    verified: true,
    avatar: require('../../../assets/user_01.jpg'),
  },
  {
    id: 'daniel',
    name: 'Daniel Kim',
    meta: '@kyoto.roasters · 41K followers',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'olivia',
    name: 'Olivia Martin',
    meta: '@olivia.kyoto · Followed by @alex.runs',
    verified: true,
    avatar: require('../../../assets/user_02.jpg'),
  },
  {
    id: 'alex',
    name: 'Alex Rivera',
    meta: '@alex.kyototrail · 19.2K followers',
    avatar: require('../../../assets/user_04.jpg'),
  },
];

interface SearchPeopleResultsScreenProps {
  onBack?: () => void;
  onOpenPosts?: () => void;
  onOpenHashtags?: () => void;
  onOpenAudio?: () => void;
  onOpenPlaces?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function SearchPeopleResultsScreen({
  onBack,
  onOpenPosts,
  onOpenHashtags,
  onOpenAudio,
  onOpenPlaces,
  onOpenProfile,
  onToggleTheme,
}: SearchPeopleResultsScreenProps) {
  const [query, setQuery] = useState('kyoto');
  const [isFocused, setIsFocused] = useState(false);
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>('People');
  const [followingIds, setFollowingIds] = useState<string[]>(['sophia']);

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
            const isActive = activeCat === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => {
                  setActiveCat(cat);
                  if (cat === 'Posts') onOpenPosts?.();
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
          <Text style={styles.sectionTitle}>People Results</Text>
          <Text style={styles.countText}>142 accounts</Text>
        </View>

        {/* Results Card */}
        <View style={styles.card}>
          {PEOPLE.map((person, index) => {
            const isFollowing = followingIds.includes(person.id);
            return (
              <TouchableOpacity
                key={person.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={onOpenProfile}
                activeOpacity={0.75}
              >
                <Image
                  source={person.avatar}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View style={styles.infoCol}>
                  <View style={styles.nameRow}>
                    <Text style={styles.name} numberOfLines={1}>
                      {person.name}
                    </Text>
                    {person.verified && (
                      <BadgeCheck
                        color="#0F766E"
                        size={14}
                        strokeWidth={2.2}
                      />
                    )}
                  </View>
                  <Text style={styles.meta} numberOfLines={2}>
                    {person.meta}
                  </Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.followBtn,
                    isFollowing && styles.followingBtn,
                  ]}
                  onPress={() => toggleFollow(person.id)}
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
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 999,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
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
