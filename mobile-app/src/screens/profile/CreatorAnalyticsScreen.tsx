import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  BarChart3,
  ChevronRight,
  Contrast,
  Users,
} from 'lucide-react-native';
import { colors } from '../../theme';

const RANGES = ['Last 30 Days', 'Last 7 Days', '90 Days'] as const;

const BARS = [
  { day: 'M', height: 42 },
  { day: 'T', height: 60 },
  { day: 'W', height: 84, peak: true },
  { day: 'T', height: 68 },
  { day: 'F', height: 46 },
  { day: 'S', height: 68 },
  { day: 'S', height: 56 },
];

interface CreatorAnalyticsScreenProps {
  onBack?: () => void;
  onOpenAudience?: () => void;
  onOpenContent?: () => void;
  onToggleTheme?: () => void;
}

export default function CreatorAnalyticsScreen({
  onBack,
  onOpenAudience,
  onOpenContent,
  onToggleTheme,
}: CreatorAnalyticsScreenProps) {
  const [activeRange, setActiveRange] = useState<(typeof RANGES)[number]>('Last 30 Days');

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
          <Text style={styles.headerTitle}>Creator Analytics</Text>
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
        {/* Range Chips */}
        <View style={styles.chipsRow}>
          {RANGES.map((range) => {
            const isActive = activeRange === range;
            return (
              <TouchableOpacity
                key={range}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveRange(range)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {range}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 2x2 KPI Grid */}
        <View style={styles.kpiGrid}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Accounts Reached</Text>
            <Text style={styles.kpiValue}>184.2K</Text>
            <Text style={styles.kpiDelta}>+24.6% vs prev</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Engaged Accounts</Text>
            <Text style={styles.kpiValue}>28.9K</Text>
            <Text style={styles.kpiDelta}>+12.1% vs prev</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Profile Visits</Text>
            <Text style={styles.kpiValue}>14,320</Text>
            <Text style={styles.kpiDelta}>+8.4%</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Net Followers</Text>
            <Text style={styles.kpiValue}>+2,140</Text>
            <Text style={styles.kpiMuted}>42.8K total</Text>
          </View>
        </View>

        {/* Weekly Reach Trend */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Weekly Reach Trend</Text>
            <Text style={styles.peakText}>Peak: Wed</Text>
          </View>

          <View style={styles.barsRow}>
            {BARS.map((bar, idx) => (
              <View key={idx} style={styles.barCol}>
                <View
                  style={[
                    styles.bar,
                    { height: bar.height },
                    bar.peak && styles.barPeak,
                  ]}
                />
                <Text style={styles.barLabel}>{bar.day}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Links Card */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={onOpenAudience}
            activeOpacity={0.75}
          >
            <Users color={colors.primary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Audience Insights</Text>
            <ChevronRight color={colors.textSecondary} size={17} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={onOpenContent}
            activeOpacity={0.75}
          >
            <BarChart3 color="#0F766E" size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Content Performance</Text>
            <ChevronRight color={colors.textSecondary} size={17} />
          </TouchableOpacity>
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
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginBottom: 16,
  },
  kpiCard: {
    width: '48.3%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  kpiLabel: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: 4,
  },
  kpiValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  kpiDelta: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1E8449',
  },
  kpiMuted: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  peakText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.primary,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 104,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
  },
  bar: {
    width: 24,
    borderRadius: 8,
    backgroundColor: '#D6B6AB',
  },
  barPeak: {
    backgroundColor: colors.primary,
  },
  barLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
