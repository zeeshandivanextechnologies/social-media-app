import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, BadgeCheck, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

type FilterChip = 'rising' | 'photography' | 'wellness';

const CREATORS = [
  {
    id: 'sophia',
    rank: '#1',
    name: 'Sophia Wilson',
    handle: '@sophia.m · Kyoto Visuals',
    verified: true,
    avatar: require('../../../assets/user_04.jpg'),
    highlightRank: true,
    previews: [
      require('../../../assets/feed_01.png'),
      require('../../../assets/feed_02.png'),
      require('../../../assets/onboarding_03.png'),
    ],
  },
  {
    id: 'daniel',
    rank: '#2',
    name: 'Daniel Kim',
    handle: '@daniel.brew · Specialty Coffee',
    avatar: require('../../../assets/user_03.jpg'),
    followers: '214K followers',
    growth: '+18.4K this week',
    growthBg: '#D9F5E3',
    growthColor: '#1E8449',
  },
  {
    id: 'olivia',
    rank: '#3',
    name: 'Olivia Martin',
    handle: '@olivia.arch · Spatial Design',
    verified: true,
    avatar: require('../../../assets/user_02.jpg'),
    followers: '168K followers',
    growth: '+11.2K this week',
    growthBg: '#9BF0E1',
    growthColor: '#0F5C52',
    initialFollowing: true,
  },
  {
    id: 'alex',
    rank: '#4',
    name: 'Alex Rivera',
    handle: '@alex.runs · Trail & Endurance',
    avatar: require('../../../assets/user_01.jpg'),
    followers: '92K followers',
    growth: '+7.6K this week',
    growthBg: '#9BF0E1',
    growthColor: '#0F5C52',
  },
];

interface TrendingCreatorsScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function TrendingCreatorsScreen({
  onBack,
  onOpenProfile,
  onToggleTheme,
}: TrendingCreatorsScreenProps) {
  const [activeChip, setActiveChip] = useState<FilterChip>('rising');
  const [followingIds, setFollowingIds] = useState<string[]>(['olivia']);

  const toggleFollow = (id: string) => {
    setFollowingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Trending Creators</Text>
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

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {[
            { id: 'rising' as FilterChip, label: 'Rising This Week' },
            { id: 'photography' as FilterChip, label: 'Photography' },
            { id: 'wellness' as FilterChip, label: 'Wellness' },
          ].map((chip) => {
            const isActive = activeChip === chip.id;
            return (
              <TouchableOpacity
                key={chip.id}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveChip(chip.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Creator Cards */}
        <View style={styles.list}>
          {CREATORS.map((creator) => {
            const isFollowing = followingIds.includes(creator.id);
            return (
              <View key={creator.id} style={styles.card}>
                <View style={styles.topRow}>
                  <Text
                    style={[
                      styles.rank,
                      creator.highlightRank && styles.rankAccent,
                    ]}
                  >
                    {creator.rank}
                  </Text>

                  <TouchableOpacity onPress={onOpenProfile} activeOpacity={0.8}>
                    <Image
                      source={creator.avatar}
                      style={styles.avatar}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.infoCol}
                    onPress={onOpenProfile}
                    activeOpacity={0.75}
                  >
                    <View style={styles.nameRow}>
                      <Text style={styles.name} numberOfLines={1}>
                        {creator.name}
                      </Text>
                      {creator.verified && (
                        <BadgeCheck
                          color="#0F766E"
                          size={14}
                          strokeWidth={2.2}
                        />
                      )}
                    </View>
                    <Text style={styles.handle} numberOfLines={2}>
                      {creator.handle}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.followBtn,
                      isFollowing && styles.followingBtn,
                    ]}
                    onPress={() => toggleFollow(creator.id)}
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
                </View>

                {creator.previews && (
                  <View style={styles.previewRow}>
                    {creator.previews.map((img, i) => (
                      <Image
                        key={i}
                        source={img}
                        style={styles.previewImg}
                        resizeMode="cover"
                      />
                    ))}
                  </View>
                )}

                {creator.followers && creator.growth && (
                  <View style={styles.statsRow}>
                    <Text style={styles.followersText}>
                      {creator.followers}
                    </Text>
                    <View
                      style={[
                        styles.growthPill,
                        { backgroundColor: creator.growthBg },
                      ]}
                    >
                      <Text
                        style={[
                          styles.growthText,
                          { color: creator.growthColor },
                        ]}
                      >
                        {creator.growth}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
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
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rank: {
    width: 22,
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  rankAccent: {
    color: colors.primary,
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
  handle: {
    fontSize: 11,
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
  previewRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },
  previewImg: {
    flex: 1,
    height: 68,
    borderRadius: 10,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(224, 191, 185, 0.5)',
  },
  followersText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  growthPill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  growthText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
});
