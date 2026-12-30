import React from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, radius } from '../theme';

const SHIMMER = '#EAE0DA';

export default function SkeletonLoaderView() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Refresh Banner */}
        <View style={styles.syncBanner}>
          <View style={styles.syncLeft}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={styles.syncText}>Refreshing feed...</Text>
          </View>
          <Text style={styles.syncLabel}>SYNC</Text>
        </View>

        {/* Stories Row */}
        <View style={styles.storiesRow}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={styles.storyItem}>
              <View style={styles.storyCircle} />
              <View style={styles.storyBar} />
            </View>
          ))}
        </View>

        {/* Post Skeleton Card */}
        <View style={styles.postCard}>
          <View style={styles.postHeader}>
            <View style={styles.avatarCircle} />
            <View style={styles.headerBars}>
              <View style={[styles.lineBar, styles.barWide]} />
              <View style={[styles.lineBar, styles.barShort]} />
            </View>
            <View style={styles.moreSquare} />
          </View>

          <View style={styles.mediaBox} />

          <View style={styles.captionWrap}>
            <View style={[styles.lineBar, styles.barFull]} />
            <View style={[styles.lineBar, styles.barMed]} />
          </View>

          <View style={styles.actionsRow}>
            <View style={styles.actionPill} />
            <View style={styles.actionPill} />
            <View style={styles.actionPill} />
          </View>
        </View>

        {/* Bottom Suggestion Skeleton Card */}
        <View style={styles.suggestionCard}>
          <View style={styles.avatarCircle} />
          <View style={styles.headerBars}>
            <View style={[styles.lineBar, styles.barWide]} />
            <View style={[styles.lineBar, styles.barFull]} />
          </View>
          <View style={styles.buttonPill} />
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
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 18,
    paddingBottom: 32,
  },
  syncBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  syncLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  syncText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  syncLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
  },
  storiesRow: {
    flexDirection: 'row',
    gap: 16,
  },
  storyItem: {
    alignItems: 'center',
    gap: 8,
  },
  storyCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: SHIMMER,
  },
  storyBar: {
    width: 44,
    height: 10,
    borderRadius: 5,
    backgroundColor: SHIMMER,
  },
  postCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 14,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: SHIMMER,
  },
  headerBars: {
    flex: 1,
    gap: 6,
  },
  lineBar: {
    height: 10,
    borderRadius: 5,
    backgroundColor: SHIMMER,
  },
  barWide: {
    width: '52%',
  },
  barShort: {
    width: '32%',
  },
  barMed: {
    width: '68%',
  },
  barFull: {
    width: '100%',
  },
  moreSquare: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: SHIMMER,
  },
  mediaBox: {
    width: '100%',
    height: 196,
    borderRadius: 12,
    backgroundColor: SHIMMER,
  },
  captionWrap: {
    gap: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionPill: {
    width: 54,
    height: 16,
    borderRadius: 8,
    backgroundColor: SHIMMER,
  },
  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  buttonPill: {
    width: 68,
    height: 28,
    borderRadius: 14,
    backgroundColor: SHIMMER,
  },
});
