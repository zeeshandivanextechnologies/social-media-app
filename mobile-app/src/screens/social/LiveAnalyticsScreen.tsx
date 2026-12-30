import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface LiveAnalyticsScreenProps {
  onBack?: () => void;
  onPublishReplay?: () => void;
}

const RETENTION_BARS = [
  { label: '0m', height: 46, color: '#D6B2A8' },
  { label: '10m', height: 60, color: '#C1897A' },
  { label: '20m', height: 86, color: colors.primary },
  { label: '30m', height: 74, color: '#BA7D6E' },
  { label: '42m', height: 54, color: '#CCA297' },
];

export default function LiveAnalyticsScreen({
  onBack,
  onPublishReplay,
}: LiveAnalyticsScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stream Analytics</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summaryCard}>
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle}>Morning Pour-Over &amp; Q&amp;A</Text>
            <Text style={styles.summaryMeta}>
              Duration 42m 18s {'\u00B7'} Ended 1h ago
            </Text>
          </View>
          <View style={styles.savedBadge}>
            <Text style={styles.savedText}>Replay Saved</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <View style={styles.statRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Peak Viewers</Text>
              <Text style={styles.statValue}>412</Text>
              <Text style={styles.statPositive}>+18% vs avg</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Views</Text>
              <Text style={styles.statValue}>1,840</Text>
              <Text style={styles.statMeta}>1,210 unique</Text>
            </View>
          </View>

          <View style={styles.statRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Avg Watch Time</Text>
              <Text style={styles.statValue}>14m 05s</Text>
              <Text style={styles.statPositive}>+2m 10s</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>New Followers</Text>
              <Text style={styles.statValue}>+68</Text>
              <Text style={styles.statAccent}>$84.50 gifts</Text>
            </View>
          </View>
        </View>

        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Viewer Retention</Text>
            <Text style={styles.chartPeak}>Peak @ 18m</Text>
          </View>

          <View style={styles.barsRow}>
            {RETENTION_BARS.map((bar) => (
              <View key={bar.label} style={styles.barCol}>
                <View
                  style={[
                    styles.bar,
                    { height: bar.height, backgroundColor: bar.color },
                  ]}
                />
                <Text style={styles.barLabel}>{bar.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.publishBtn}
          activeOpacity={0.85}
          onPress={onPublishReplay ?? onBack}
        >
          <Text style={styles.publishText}>Publish Replay to Profile</Text>
        </TouchableOpacity>
      </View>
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
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 24,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  summaryInfo: {
    flex: 1,
    gap: 2,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  summaryMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  savedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#DCFCE7',
  },
  savedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
  },
  grid: {
    gap: 12,
  },
  statRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  statPositive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#166534',
    fontVariant: ['tabular-nums'],
  },
  statAccent: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  statMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  chartCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  chartPeak: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
    height: 112,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  bar: {
    width: '100%',
    borderRadius: 8,
  },
  barLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  publishBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
