import React, { useEffect, useRef } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Compass,
  EyeOff,
  Flag,
  Sparkles,
  VolumeX,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface FeedStatesScreenProps {
  onBack?: () => void;
  onExplore?: () => void;
}

export default function FeedStatesScreen({
  onBack,
  onExplore,
}: FeedStatesScreenProps) {
  const pulse = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0.45,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onBack}
          activeOpacity={0.7}
          accessibilityLabel="Back"
        >
          <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Feed States</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. Skeleton State */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>LOADING SKELETON</Text>
          <Animated.View style={[styles.skeletonCard, { opacity: pulse }]}>
            <View style={styles.skeletonHeader}>
              <View style={styles.skeletonAvatar} />
              <View style={styles.skeletonLines}>
                <View style={[styles.skeletonLine, { width: '50%' }]} />
                <View style={[styles.skeletonLine, { width: '30%' }]} />
              </View>
            </View>
            <View style={styles.skeletonMedia} />
            <View style={[styles.skeletonLine, { width: '75%' }]} />
          </Animated.View>
        </View>

        {/* 2. Empty State */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>EMPTY STATE</Text>
          <View style={styles.emptyCard}>
            <View style={styles.emptyBadge}>
              <Sparkles color={colors.primary} size={24} strokeWidth={1.75} />
            </View>
            <Text style={styles.emptyTitle}>You&apos;re all caught up</Text>
            <Text style={styles.emptySubtitle}>
              You&apos;ve seen all new posts from people you follow.
            </Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={onExplore}
              activeOpacity={0.85}
            >
              <Compass color={colors.buttonText} size={16} />
              <Text style={styles.primaryButtonText}>Explore trending</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. Hide Post Bottom Sheet Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>HIDE POST SHEET</Text>
          <View style={styles.sheetCard}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Post options</Text>

            <TouchableOpacity style={styles.sheetRow} activeOpacity={0.7}>
              <EyeOff color={colors.textPrimary} size={18} />
              <Text style={styles.sheetText}>Hide this post</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.sheetRow, styles.rowDivider]}
              activeOpacity={0.7}
            >
              <VolumeX color={colors.textPrimary} size={18} />
              <Text style={styles.sheetText}>Mute creator</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.sheetRow, styles.rowDivider]}
              activeOpacity={0.7}
            >
              <Flag color={colors.primary} size={18} />
              <Text style={[styles.sheetText, { color: colors.primary }]}>
                Report post
              </Text>
            </TouchableOpacity>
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
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  skeletonCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    gap: spacing.sm,
  },
  skeletonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  skeletonAvatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  skeletonLines: {
    flex: 1,
    gap: 6,
  },
  skeletonLine: {
    height: 12,
    borderRadius: radius.sm,
    backgroundColor: '#F6ECE6',
  },
  skeletonMedia: {
    width: '100%',
    height: 160,
    borderRadius: radius.sm,
    backgroundColor: '#F6ECE6',
  },
  emptyCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  emptyBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  emptyTitle: {
    ...typography.brandHeader,
    color: colors.textPrimary,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  primaryButton: {
    marginTop: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  primaryButtonText: {
    ...typography.button,
    color: colors.buttonText,
  },
  sheetCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    overflow: 'hidden',
    paddingTop: spacing.sm,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    marginBottom: spacing.xs,
  },
  sheetTitle: {
    ...typography.button,
    color: colors.textPrimary,
    textAlign: 'center',
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sheetText: {
    ...typography.body,
    color: colors.textPrimary,
  },
});
