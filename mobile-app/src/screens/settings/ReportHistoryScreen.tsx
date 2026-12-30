import React, { useMemo, useState } from 'react';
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

interface ReportHistoryScreenProps {
  onBack?: () => void;
}

const TABS = ['All (4)', 'In Review', 'Resolved'] as const;

interface ReportItem {
  id: string;
  code: string;
  title: string;
  meta: string;
  status: 'In Review' | 'Action Taken' | 'Closed';
}

const REPORTS: ReportItem[] = [
  {
    id: 'r1',
    code: '#RPT-88241',
    title: 'Reported @spam_promo_bot',
    meta: 'Reason: Spam & Phishing Links \u00B7 Dec 28, 2026',
    status: 'In Review',
  },
  {
    id: 'r2',
    code: '#RPT-87910',
    title: 'Reported Comment on Post',
    meta: 'Content removed for violating Community Guidelines \u00B7 Dec 21',
    status: 'Action Taken',
  },
  {
    id: 'r3',
    code: '#RPT-87402',
    title: 'Reported Live Stream',
    meta: 'Reviewed by Safety Team \u00B7 Dec 14, 2026',
    status: 'Closed',
  },
];

export default function ReportHistoryScreen({
  onBack,
}: ReportHistoryScreenProps) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All (4)');

  const filtered = useMemo(() => {
    if (activeTab === 'In Review') {
      return REPORTS.filter((r) => r.status === 'In Review');
    }
    if (activeTab === 'Resolved') {
      return REPORTS.filter((r) => r.status !== 'In Review');
    }
    return REPORTS;
  }, [activeTab]);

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
          <Text style={styles.headerTitle}>Report History</Text>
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
        <View style={styles.tabsRow}>
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabPill, active && styles.tabPillActive]}
                activeOpacity={0.8}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[styles.tabText, active && styles.tabTextActive]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.list}>
          {filtered.map((item) => {
            const badgeStyle =
              item.status === 'In Review'
                ? styles.reviewBadge
                : item.status === 'Action Taken'
                  ? styles.actionBadge
                  : styles.closedBadge;
            const textStyle =
              item.status === 'In Review'
                ? styles.reviewText
                : item.status === 'Action Taken'
                  ? styles.actionText
                  : styles.closedText;

            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.code}>{item.code}</Text>
                  <View style={[styles.badge, badgeStyle]}>
                    <Text style={[styles.badgeText, textStyle]}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.meta}>{item.meta}</Text>
              </View>
            );
          })}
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
    paddingBottom: 32,
  },
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tabPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F4EBE7',
  },
  tabPillActive: {
    backgroundColor: '#98F5E1',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  tabTextActive: {
    color: '#0D5C54',
    fontWeight: '700',
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 6,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  code: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  reviewBadge: {
    backgroundColor: '#FEF3C7',
  },
  actionBadge: {
    backgroundColor: '#DCFCE7',
  },
  closedBadge: {
    backgroundColor: '#E1F0FF',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  reviewText: {
    color: '#92400E',
  },
  actionText: {
    color: '#166534',
  },
  closedText: {
    color: '#1D4E89',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
});
