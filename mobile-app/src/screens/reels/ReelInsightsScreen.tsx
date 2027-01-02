import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Film } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

interface ReelInsightsScreenProps {
  reelId?: string;
  onBack?: () => void;
  onToggleTheme?: () => void;
}

interface ReelSummary {
  id: string;
  imageUrl: string;
  caption: string | null;
  type?: string;
  createdAt: string;
  likesCount?: number;
  commentsCount?: number;
}

function isVideoUri(uri: string): boolean {
  const lower = uri.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.endsWith('.mp4') ||
    lower.endsWith('.mov') ||
    lower.endsWith('.webm') ||
    lower.startsWith('file://')
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function ReelInsightsScreen({
  reelId,
  onBack,
  onToggleTheme,
}: ReelInsightsScreenProps) {
  const [loading, setLoading] = useState(true);
  const [reel, setReel] = useState<ReelSummary | null>(null);
  const [totalLikes, setTotalLikes] = useState(0);
  const [totalComments, setTotalComments] = useState(0);
  const [reelsCount, setReelsCount] = useState(0);

  useEffect(() => {
    setLoading(true);
    setReel(null);
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    const q = email ? `?email=${encodeURIComponent(email)}` : '';
    apiRequest<{ posts: Array<ReelSummary & { author?: { username?: string | null } | null }> }>(
      `/api/posts${q}`
    )
      .then((res) => {
        const myUsername = getAuthSession().user?.username;
        const all = res.data?.posts || [];
        const myReels = all.filter(
          (p) =>
            (p.type === 'reel' || isVideoUri(p.imageUrl)) &&
            (!myUsername || p.author?.username === myUsername)
        );
        const list = myReels.length > 0 ? myReels : all;
        const target = reelId
          ? all.find((p) => p.id === reelId) || list[0]
          : list[0];
        if (target) setReel(target);
        setReelsCount(myReels.length);
        setTotalLikes(list.reduce((sum, p) => sum + (p.likesCount ?? 0), 0));
        setTotalComments(
          list.reduce((sum, p) => sum + (p.commentsCount ?? 0), 0)
        );
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [reelId]);

  const likes = reel?.likesCount ?? 0;
  const comments = reel?.commentsCount ?? 0;
  const totalEngagement = likes + comments;

  const metrics = [
    { label: 'Likes', value: likes.toLocaleString() },
    { label: 'Comments', value: comments.toLocaleString() },
    { label: 'Total Reel Likes', value: totalLikes.toLocaleString() },
    { label: 'Total Reel Comments', value: totalComments.toLocaleString() },
  ];

  const retentionBars = [
    { id: 'b1', height: Math.max(24, Math.min(96, 36 + likes * 12)), color: '#9E2F18' },
    { id: 'b2', height: Math.max(20, Math.min(84, 30 + comments * 14)), color: '#A6331B' },
    { id: 'b3', height: Math.max(18, Math.min(72, 26 + totalEngagement * 8)), color: '#A6331B' },
    { id: 'b4', height: Math.max(16, Math.min(60, 22 + reelsCount * 10)), color: '#B45843' },
    { id: 'b5', height: Math.max(14, Math.min(48, 18 + totalLikes * 5)), color: '#BE6E5B' },
    { id: 'b6', height: Math.max(12, Math.min(40, 14 + totalComments * 5)), color: '#C68473' },
  ];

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
          <Text style={styles.headerTitle}>Reel Insights</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : !reel ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 6 }}>
          <Text style={styles.summaryTitle}>No reels yet</Text>
          <Text style={styles.summaryMeta}>
            Publish a reel to start seeing real insights here.
          </Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Reel Summary Card */}
          <View style={styles.summaryCard}>
            {isVideoUri(reel.imageUrl) ? (
              Platform.OS === 'web' ? (
                React.createElement('video', {
                  src: reel.imageUrl,
                  muted: true,
                  playsInline: true,
                  style: {
                    width: 56,
                    height: 72,
                    borderRadius: 8,
                    objectFit: 'cover',
                    backgroundColor: '#1F1B17',
                  },
                })
              ) : (
                <View
                  style={[
                    styles.thumb,
                    {
                      backgroundColor: '#1F1B17',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Film color="#FFFFFF" size={20} strokeWidth={1.8} />
                </View>
              )
            ) : (
              <Image
                source={{ uri: reel.imageUrl }}
                style={styles.thumb}
                resizeMode="cover"
              />
            )}
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryTitle} numberOfLines={2}>
                {reel.caption || 'Published Reel'}
              </Text>
              <Text style={styles.summaryMeta}>
                Published {formatDate(reel.createdAt)}
              </Text>
            </View>
            <View style={styles.deltaBadge}>
              <Text style={styles.deltaText}>Live</Text>
            </View>
          </View>

          {/* KPI Cards Row */}
          <View style={styles.kpiRow}>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiLabel}>Total Engagement</Text>
              <Text style={styles.kpiValue}>{totalEngagement}</Text>
              <Text style={styles.kpiPositive}>Likes + Comments</Text>
            </View>

            <View style={styles.kpiCard}>
              <Text style={styles.kpiLabel}>Published Reels</Text>
              <Text style={styles.kpiValue}>{reelsCount}</Text>
              <Text style={styles.kpiAccent}>Active on profile</Text>
            </View>
          </View>

          {/* Engagement Trend Chart */}
          <View style={styles.chartCard}>
            <View style={styles.chartHeader}>
              <Text style={styles.chartTitle}>Engagement Activity</Text>
              <Text style={styles.chartRange}>Live DB</Text>
            </View>

            <View style={styles.barsRow}>
              {retentionBars.map((bar) => (
                <View
                  key={bar.id}
                  style={[
                    styles.bar,
                    { height: bar.height, backgroundColor: bar.color },
                  ]}
                />
              ))}
            </View>
          </View>

          {/* Engagement Metrics Card */}
          <View style={styles.metricsCard}>
            {metrics.map((item, index) => (
              <View
                key={item.label}
                style={[styles.metricRow, index > 0 && styles.rowDivider]}
              >
                <Text style={styles.metricLabel}>{item.label}</Text>
                <Text style={styles.metricValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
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
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  thumb: {
    width: 52,
    height: 64,
    borderRadius: radius.md,
  },
  summaryInfo: {
    flex: 1,
    gap: 3,
  },
  summaryTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  summaryMeta: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  deltaBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  deltaText: {
    ...typography.mono,
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  kpiRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    gap: 4,
  },
  kpiLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  kpiValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  kpiPositive: {
    ...typography.mono,
    fontSize: 11,
    color: '#15803D',
  },
  kpiAccent: {
    ...typography.mono,
    fontSize: 11,
    color: colors.primary,
  },
  chartCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    gap: spacing.md,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chartTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  chartRange: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    height: 100,
  },
  bar: {
    flex: 1,
    borderRadius: 6,
  },
  metricsCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  metricLabel: {
    ...typography.body,
    color: colors.textPrimary,
  },
  metricValue: {
    ...typography.mono,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
