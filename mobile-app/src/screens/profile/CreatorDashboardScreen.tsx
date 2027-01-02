import React, { useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ChevronRight, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';
import ReelInsightsScreen from '../reels/ReelInsightsScreen';

interface CreatorDashboardScreenProps {
  onBack?: () => void;
  onOpenContent?: (id: string) => void;
}

const GROWTH_BARS = [
  { height: 42, color: '#8EB3AC' },
  { height: 58, color: '#6E9F97' },
  { height: 50, color: '#78A59D' },
  { height: 66, color: '#4C8980' },
  { height: 82, color: '#1B665D' },
  { height: 92, color: '#9E2F16' },
];

const TOP_CONTENT = [
  {
    id: 'post-1',
    title: 'Higashiyama morning mist',
    meta: '34.2K reach · 1.2K likes',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: 'reel-1',
    title: '8km coastal tempo reel',
    meta: '184.6K plays · 14.2K likes',
    image: require('../../../assets/feed_01.png'),
  },
];

export default function CreatorDashboardScreen({
  onBack,
  onOpenContent,
}: CreatorDashboardScreenProps) {
  const [showReelInsights, setShowReelInsights] = useState(false);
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
          <Text style={styles.headerTitle}>Creator Dashboard</Text>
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
        {/* Overview Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.rangePill}>
            <Text style={styles.rangeText}>Last 30 days</Text>
          </View>
        </View>

        {/* 2 KPI Cards */}
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Accounts Reached</Text>
            <Text style={styles.kpiValue}>92.4K</Text>
            <Text style={styles.kpiDelta}>+18.2%</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Engaged Accounts</Text>
            <Text style={styles.kpiValue}>6.8K</Text>
            <Text style={styles.kpiDelta}>+9.4%</Text>
          </View>
        </View>

        {/* Follower Growth Card */}
        <View style={styles.growthCard}>
          <View style={styles.growthHeader}>
            <Text style={styles.growthTitle}>Follower Growth</Text>
            <Text style={styles.growthDelta}>+412 net</Text>
          </View>

          <View style={styles.barChart}>
            {GROWTH_BARS.map((bar, index) => (
              <View
                key={index}
                style={[
                  styles.bar,
                  { height: bar.height, backgroundColor: bar.color },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Top Performing Content */}
        <Text style={[styles.sectionTitle, styles.topContentTitle]}>
          Top Performing Content
        </Text>

        <View style={styles.contentCard}>
          {TOP_CONTENT.map((item, index) => {
            const isLast = index === TOP_CONTENT.length - 1;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.contentRow, !isLast && styles.contentRowBorder]}
                onPress={() => onOpenContent?.(item.id)}
                activeOpacity={0.75}
              >
                <Image
                  source={item.image}
                  style={styles.contentThumb}
                  resizeMode="cover"
                />
                <View style={styles.contentInfo}>
                  <Text style={styles.contentTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.contentMeta} numberOfLines={1}>
                    {item.meta}
                  </Text>
                </View>
                <ChevronRight
                  color={colors.textSecondary}
                  size={18}
                  strokeWidth={2}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={{
            marginTop: 14,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#FCF2EB',
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 14,
          }}
          onPress={() => setShowReelInsights(true)}
          activeOpacity={0.8}
        >
          <View>
            <Text style={styles.contentTitle}>Reel Insights</Text>
            <Text style={styles.contentMeta}>
              View live likes, comments &amp; reel engagement
            </Text>
          </View>
          <ChevronRight
            color={colors.textSecondary}
            size={18}
            strokeWidth={2}
          />
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={showReelInsights}
        animationType="slide"
        onRequestClose={() => setShowReelInsights(false)}
      >
        <ReelInsightsScreen onBack={() => setShowReelInsights(false)} />
      </Modal>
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
    fontSize: 19,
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
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rangePill: {
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  rangeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  kpiLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  kpiValue: {
    marginTop: 6,
    fontSize: 26,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  kpiDelta: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '700',
    color: '#1D7A46',
  },
  growthCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 16,
    marginBottom: 18,
  },
  growthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  growthTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  growthDelta: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D7A46',
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 98,
    gap: 8,
  },
  bar: {
    flex: 1,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  topContentTitle: {
    marginBottom: 10,
  },
  contentCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  contentRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  contentThumb: {
    width: 46,
    height: 46,
    borderRadius: 8,
    marginRight: 12,
  },
  contentInfo: {
    flex: 1,
    marginRight: 8,
  },
  contentTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  contentMeta: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
});
