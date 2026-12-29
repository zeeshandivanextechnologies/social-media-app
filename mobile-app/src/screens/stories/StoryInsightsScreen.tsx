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
  Contrast,
  Heart,
  MessageSquare,
  Trash2,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface StoryInsightsScreenProps {
  onBack?: () => void;
  onDelete?: () => void;
  onToggleTheme?: () => void;
}

const VIEWERS = [
  {
    id: '1',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
    reaction: '❤️',
  },
  {
    id: '2',
    name: 'Daniel Smith',
    handle: '@daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
    reaction: '🔥',
  },
  {
    id: '3',
    name: 'Olivia Martin',
    handle: '@olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
    reaction: null,
  },
  {
    id: '4',
    name: 'Alex Morgan',
    handle: '@alex.morgan',
    avatar: require('../../../assets/user_01.jpg'),
    reaction: null,
  },
];

export default function StoryInsightsScreen({
  onBack,
  onDelete,
  onToggleTheme,
}: StoryInsightsScreenProps) {
  const [highlighted, setHighlighted] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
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
          <Text style={styles.headerTitle}>Story Insights</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onDelete}
            activeOpacity={0.7}
            accessibilityLabel="Delete story"
          >
            <Trash2 color="#DC2626" size={20} strokeWidth={1.75} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Active Story Card */}
        <View style={styles.activeCard}>
          <View style={styles.activeLeft}>
            <Image
              source={require('../../../assets/onboarding_01.png')}
              style={styles.storyThumb}
              resizeMode="cover"
            />
            <View style={styles.activeInfo}>
              <Text style={styles.activeTitle}>Active Story</Text>
              <Text style={styles.activeMeta}>Expires in 18h 12m</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.highlightButton,
              highlighted && styles.highlightButtonActive,
            ]}
            onPress={() => setHighlighted((prev) => !prev)}
            activeOpacity={0.85}
          >
            <Heart
              color={highlighted ? colors.primary : '#FFFFFF'}
              fill={highlighted ? colors.primary : 'transparent'}
              size={14}
              strokeWidth={2}
            />
            <Text
              style={[
                styles.highlightText,
                highlighted && styles.highlightTextActive,
              ]}
            >
              {highlighted ? 'Saved' : 'Highlight'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>384</Text>
            <Text style={styles.statLabel}>Viewers</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>29</Text>
            <Text style={styles.statLabel}>Replies</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>14</Text>
            <Text style={styles.statLabel}>Shares</Text>
          </View>
        </View>

        {/* Viewers List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Viewers (384)</Text>
            <Text style={styles.sortText}>Most recent</Text>
          </View>

          <View style={styles.listCard}>
            {VIEWERS.map((viewer, index) => (
              <View
                key={viewer.id}
                style={[styles.viewerRow, index > 0 && styles.rowDivider]}
              >
                <View style={styles.viewerLeft}>
                  <Image
                    source={viewer.avatar}
                    style={styles.avatar}
                    resizeMode="cover"
                  />
                  <View>
                    <Text style={styles.viewerName}>{viewer.name}</Text>
                    <Text style={styles.viewerHandle}>{viewer.handle}</Text>
                  </View>
                </View>

                {viewer.reaction ? (
                  <Text style={styles.reactionEmoji}>{viewer.reaction}</Text>
                ) : (
                  <TouchableOpacity activeOpacity={0.7}>
                    <MessageSquare
                      color={colors.textSecondary}
                      size={18}
                      strokeWidth={1.75}
                    />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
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
    fontWeight: '700',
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
    paddingBottom: spacing.xl,
  },
  activeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  activeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  storyThumb: {
    width: 52,
    height: 68,
    borderRadius: radius.md,
  },
  activeInfo: {
    gap: 2,
  },
  activeTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  activeMeta: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  highlightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  highlightButtonActive: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  highlightText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
  highlightTextActive: {
    color: colors.primary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 24,
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  sortText: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  listCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  viewerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  viewerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  viewerName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  viewerHandle: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  reactionEmoji: {
    fontSize: 18,
  },
});
