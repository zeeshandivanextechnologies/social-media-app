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
import {
  ArrowLeft,
  Heart,
  Moon,
  SlidersHorizontal,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface LikedPostsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

type LikedItem = {
  id: string;
  type: 'photo' | 'thread';
  author: string;
  time: string;
  text: string;
  meta: string;
  image?: any;
  avatar?: any;
};

const THIS_WEEK_ITEMS: LikedItem[] = [
  {
    id: 'w1',
    type: 'photo',
    author: 'Olivia Martin',
    time: '2h ago',
    text: 'Early mist over Higashiyama stone steps before the first tram.',
    meta: '1,284 likes',
    image: require('../../../assets/onboarding_01.png'),
  },
  {
    id: 'w2',
    type: 'thread',
    author: 'Daniel Smith',
    time: '1d ago',
    text: 'Design systems fail when tokens are treated as suggestions instead of contracts. Keep the spacing grid strict.',
    meta: '342 likes · 19 replies',
    avatar: require('../../../assets/user_03.jpg'),
  },
];

const EARLIER_ITEMS: LikedItem[] = [
  {
    id: 'e1',
    type: 'photo',
    author: 'Sophia Wilson',
    time: '4d ago',
    text: 'Afternoon sun across the oak bench and travertine table.',
    meta: '412 likes',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: 'e2',
    type: 'photo',
    author: 'Alex Morgan',
    time: '6d ago',
    text: 'Slow pour-over morning routine with ceramic carafe.',
    meta: '876 likes',
    image: require('../../../assets/onboarding_02.png'),
  },
];

const FILTERS = ['All', 'Photos', 'Threads'] as const;

export default function LikedPostsScreen({
  onBack,
  onToggleTheme,
}: LikedPostsScreenProps) {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>('All');
  const [unlikedIds, setUnlikedIds] = useState<string[]>([]);

  const toggleUnlike = (id: string) => {
    setUnlikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filterItem = (item: LikedItem) => {
    if (activeFilter === 'Photos') return item.type === 'photo';
    if (activeFilter === 'Threads') return item.type === 'thread';
    return true;
  };

  const renderCardGroup = (items: LikedItem[]) => {
    const visible = items.filter(filterItem);
    if (visible.length === 0) return null;

    return (
      <View style={styles.groupCard}>
        {visible.map((item, index) => {
          const isLiked = !unlikedIds.includes(item.id);
          return (
            <View
              key={item.id}
              style={[styles.itemRow, index > 0 && styles.itemDivider]}
            >
              {item.type === 'photo' ? (
                <View style={styles.thumb}>
                  <Image
                    source={item.image}
                    style={styles.fullImage}
                    resizeMode="cover"
                  />
                </View>
              ) : (
                <View style={styles.avatar}>
                  <Image
                    source={item.avatar}
                    style={styles.fullImage}
                    resizeMode="cover"
                  />
                </View>
              )}

              <View style={styles.itemBody}>
                <View style={styles.itemHeader}>
                  <Text style={styles.authorName}>{item.author}</Text>
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>
                <Text style={styles.itemText} numberOfLines={3}>
                  {item.text}
                </Text>
                <View style={styles.itemFooter}>
                  <Text style={styles.metaText}>{item.meta}</Text>
                  <TouchableOpacity
                    style={styles.likedButton}
                    onPress={() => toggleUnlike(item.id)}
                    activeOpacity={0.75}
                  >
                    <Heart
                      color={isLiked ? colors.primary : colors.textSecondary}
                      fill={isLiked ? colors.primary : 'transparent'}
                      size={16}
                    />
                    <Text
                      style={[
                        styles.likedText,
                        !isLiked && styles.unlikedText,
                      ]}
                    >
                      {isLiked ? 'Liked' : 'Like'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Secondary Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Liked Posts</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Filter likes"
          >
            <SlidersHorizontal
              color={colors.textPrimary}
              size={20}
              strokeWidth={1.75}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Filter Pills + Total Count */}
        <View style={styles.filterRow}>
          <View style={styles.pillsGroup}>
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  style={[styles.pill, isActive && styles.pillActive]}
                  onPress={() => setActiveFilter(filter)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.pillText,
                      isActive && styles.pillTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={styles.totalText}>142 total</Text>
        </View>

        {/* This Week */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>THIS WEEK</Text>
          {renderCardGroup(THIS_WEEK_ITEMS)}
        </View>

        {/* Earlier */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>EARLIER</Text>
          {renderCardGroup(EARLIER_ITEMS)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pillsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pill: {
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  pillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pillText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  pillTextActive: {
    color: colors.buttonText,
  },
  totalText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    gap: spacing.sm,
  },
  itemDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
  itemBody: {
    flex: 1,
    gap: 4,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authorName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  timeText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  itemText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  itemFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  metaText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  likedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  likedText: {
    ...typography.caption,
    color: colors.primary,
  },
  unlikedText: {
    color: colors.textSecondary,
  },
});
