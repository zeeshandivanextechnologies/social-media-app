import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Heart } from 'lucide-react-native';
import { colors } from '../../theme';

type FilterTab = 'all' | 'posts' | 'reels' | 'comments';

interface LikeItem {
  id: string;
  section: 'today' | 'week';
  category: Exclude<FilterTab, 'all'>;
  actor: string;
  others?: string;
  text: string;
  time: string;
  avatar: ImageSourcePropType;
  thumb: ImageSourcePropType;
  showHeartBadge?: boolean;
}

const LIKE_ITEMS: LikeItem[] = [
  {
    id: '1',
    section: 'today',
    category: 'posts',
    actor: 'sophia.studio',
    others: '24 others',
    text: ' liked your photo.',
    time: '12m',
    avatar: require('../../../assets/user_04.jpg'),
    thumb: require('../../../assets/feed_01.png'),
    showHeartBadge: true,
  },
  {
    id: '2',
    section: 'today',
    category: 'comments',
    actor: 'daniel.roast',
    text: ' liked your comment: "Best pour-over in Nakagyo!"',
    time: '2h',
    avatar: require('../../../assets/user_03.jpg'),
    thumb: require('../../../assets/onboarding_03.png'),
    showHeartBadge: true,
  },
  {
    id: '3',
    section: 'today',
    category: 'reels',
    actor: 'olivia.m',
    others: '118 others',
    text: ' liked your Reel.',
    time: '5h',
    avatar: require('../../../assets/user_02.jpg'),
    thumb: require('../../../assets/feed_02.png'),
    showHeartBadge: true,
  },
  {
    id: '4',
    section: 'week',
    category: 'comments',
    actor: 'sophia.studio',
    text: ' liked your story reply.',
    time: '3d',
    avatar: require('../../../assets/user_04.jpg'),
    thumb: require('../../../assets/feed_02.png'),
  },
];

interface LikesNotificationsScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onOpenPost?: () => void;
  onToggleTheme?: () => void;
}

export default function LikesNotificationsScreen({
  onBack,
  onOpenProfile,
  onOpenPost,
  onToggleTheme,
}: LikesNotificationsScreenProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const todayItems = useMemo(
    () =>
      LIKE_ITEMS.filter(
        (i) =>
          i.section === 'today' &&
          (activeFilter === 'all' || i.category === activeFilter)
      ),
    [activeFilter]
  );

  const weekItems = useMemo(
    () =>
      LIKE_ITEMS.filter(
        (i) =>
          i.section === 'week' &&
          (activeFilter === 'all' || i.category === activeFilter)
      ),
    [activeFilter]
  );

  const renderRow = (item: LikeItem, index: number) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.row, index > 0 && styles.rowDivider]}
      onPress={onOpenPost}
      activeOpacity={0.75}
    >
      <TouchableOpacity
        style={styles.avatarWrap}
        onPress={onOpenProfile}
        activeOpacity={0.8}
      >
        <Image source={item.avatar} style={styles.avatar} resizeMode="cover" />
        {item.showHeartBadge && (
          <View style={styles.heartBadge}>
            <Heart color="#FFFFFF" size={9} strokeWidth={2.6} />
          </View>
        )}
      </TouchableOpacity>

      <Text style={styles.rowText}>
        <Text style={styles.bold}>{item.actor}</Text>
        {item.others ? (
          <>
            {' and '}
            <Text style={styles.bold}>{item.others}</Text>
          </>
        ) : null}
        {item.text}{' '}
        <Text style={styles.timeText}>{item.time}</Text>
      </Text>

      <Image source={item.thumb} style={styles.thumb} resizeMode="cover" />
    </TouchableOpacity>
  );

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
          <Text style={styles.headerTitle}>Likes</Text>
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
            { id: 'all' as FilterTab, label: 'All Likes' },
            { id: 'posts' as FilterTab, label: 'Posts' },
            { id: 'reels' as FilterTab, label: 'Reels' },
            { id: 'comments' as FilterTab, label: 'Comments' },
          ].map((chip) => {
            const isActive = activeFilter === chip.id;
            return (
              <TouchableOpacity
                key={chip.id}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveFilter(chip.id)}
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

        {/* Today */}
        {todayItems.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>TODAY</Text>
            <View style={styles.card}>
              {todayItems.map((item, idx) => renderRow(item, idx))}
            </View>
          </>
        )}

        {/* This Week */}
        {weekItems.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
              THIS WEEK
            </Text>
            <View style={styles.card}>
              {weekItems.map((item, idx) => renderRow(item, idx))}
            </View>
          </>
        )}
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
    marginBottom: 18,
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
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 20,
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
    paddingVertical: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  heartBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 17,
    height: 17,
    borderRadius: 999,
    backgroundColor: colors.primary,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
    fontSize: 12.5,
    color: colors.textPrimary,
    lineHeight: 17,
  },
  bold: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  timeText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
});
