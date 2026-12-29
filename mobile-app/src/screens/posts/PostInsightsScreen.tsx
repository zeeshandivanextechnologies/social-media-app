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
import { colors } from '../../theme';

interface PostInsightsScreenProps {
  onBack?: () => void;
}

const INTERACTIONS = [
  { label: 'Likes', value: '1,210' },
  { label: 'Comments', value: '86' },
  { label: 'Shares & Reposts', value: '118' },
  { label: 'Saves', value: '428' },
];

export default function PostInsightsScreen({
  onBack,
}: PostInsightsScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Post Insights</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Post Summary Card */}
        <View style={styles.summaryCard}>
          <Image
            source={require('../../../assets/feed_02.png')}
            style={styles.thumb}
            resizeMode="cover"
          />
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle} numberOfLines={1}>
              Early morning light along...
            </Text>
            <Text style={styles.summaryMeta}>Posted Oct 24 · 2 days ago</Text>
          </View>
        </View>

        {/* 2x2 KPI Grid */}
        <View style={styles.kpiGrid}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Accounts Reached</Text>
            <Text style={styles.kpiValue}>12,480</Text>
            <Text style={styles.kpiDeltaGreen}>+18% vs avg</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Accounts Engaged</Text>
            <Text style={styles.kpiValue}>1,842</Text>
            <Text style={styles.kpiDeltaGreen}>14.7% rate</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Profile Visits</Text>
            <Text style={styles.kpiValue}>314</Text>
            <Text style={styles.kpiDeltaMuted}>29 new follows</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Post Saves</Text>
            <Text style={styles.kpiValue}>428</Text>
            <Text style={styles.kpiDeltaMuted}>Top 5% of posts</Text>
          </View>
        </View>

        {/* Interactions Breakdown */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Interactions Breakdown</Text>
          <View style={styles.breakdownList}>
            {INTERACTIONS.map((item) => (
              <View key={item.label} style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>{item.label}</Text>
                <Text style={styles.breakdownValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Reach Source */}
        <View style={styles.card}>
          <View style={styles.reachHeader}>
            <Text style={styles.cardTitle}>Reach Source</Text>
            <Text style={styles.reachPct}>64% Non-followers</Text>
          </View>

          <View style={styles.splitBar}>
            <View style={styles.barFollowers} />
            <View style={styles.barNonFollowers} />
          </View>

          <View style={styles.reachLabels}>
            <Text style={styles.reachSub}>Followers (4,492)</Text>
            <Text style={styles.reachSub}>Non-followers (7,988)</Text>
          </View>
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
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18.5,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 14,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 12,
    gap: 12,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  summaryMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  kpiCard: {
    width: '48.5%',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  kpiLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  kpiValue: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.4,
  },
  kpiDeltaGreen: {
    marginTop: 4,
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1E7F34',
  },
  kpiDeltaMuted: {
    marginTop: 4,
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  breakdownList: {
    gap: 8,
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  breakdownLabel: {
    fontSize: 13.5,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  breakdownValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  reachHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  reachPct: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  splitBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    flexDirection: 'row',
    marginBottom: 10,
  },
  barFollowers: {
    width: '36%',
    backgroundColor: '#9E2F16',
  },
  barNonFollowers: {
    width: '64%',
    backgroundColor: '#1B665D',
  },
  reachLabels: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reachSub: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
