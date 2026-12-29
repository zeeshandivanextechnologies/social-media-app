import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface ReelInsightsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

const RETENTION_BARS = [
  { id: 'b1', height: 96, color: '#9E2F18' },
  { id: 'b2', height: 84, color: '#A6331B' },
  { id: 'b3', height: 68, color: '#A6331B' },
  { id: 'b4', height: 58, color: '#B45843' },
  { id: 'b5', height: 48, color: '#BE6E5B' },
  { id: 'b6', height: 40, color: '#C68473' },
];

const METRICS = [
  { label: 'Likes', value: '14,210' },
  { label: 'Comments', value: '318' },
  { label: 'Shares', value: '94' },
  { label: 'Saves', value: '1,402' },
];

export default function ReelInsightsScreen({
  onBack,
  onToggleTheme,
}: ReelInsightsScreenProps) {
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

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Reel Summary Card */}
        <View style={styles.summaryCard}>
          <Image
            source={require('../../../assets/feed_02.png')}
            style={styles.thumb}
            resizeMode="cover"
          />
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle} numberOfLines={2}>
              8km coastal tempo before sunrise
            </Text>
            <Text style={styles.summaryMeta}>Published Dec 24 · 0:24</Text>
          </View>
          <View style={styles.deltaBadge}>
            <Text style={styles.deltaText}>+24%</Text>
          </View>
        </View>

        {/* KPI Cards Row */}
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Total Plays</Text>
            <Text style={styles.kpiValue}>184.6K</Text>
            <Text style={styles.kpiPositive}>+32.4% vs avg</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Avg Watch Time</Text>
            <Text style={styles.kpiValue}>0:19</Text>
            <Text style={styles.kpiAccent}>79% completion</Text>
          </View>
        </View>

        {/* Audience Retention Chart */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Audience Retention</Text>
            <Text style={styles.chartRange}>0:00 – 0:24</Text>
          </View>

          <View style={styles.barsRow}>
            {RETENTION_BARS.map((bar) => (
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
          {METRICS.map((item, index) => (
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
