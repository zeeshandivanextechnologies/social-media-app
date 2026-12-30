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
import { ArrowLeft, Contrast, Plus } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface MySupportTicketsScreenProps {
  onBack?: () => void;
  onCreateTicket?: () => void;
  onSelectTicket?: (ticketId: string) => void;
}

const TABS = ['All (4)', 'Open (2)', 'Resolved (2)'] as const;

interface TicketItem {
  id: string;
  code: string;
  title: string;
  meta: string;
  status: 'In Progress' | 'Awaiting Reply' | 'Resolved';
}

const TICKETS: TicketItem[] = [
  {
    id: 't1',
    code: '#KNS-4821',
    title: 'Payout verification pending for December',
    meta: 'Updated 2h ago \u00B7 Payments & Payouts',
    status: 'In Progress',
  },
  {
    id: 't2',
    code: '#KNS-4790',
    title: '2FA backup codes not accepted on web',
    meta: 'Updated yesterday \u00B7 Account & Security',
    status: 'Awaiting Reply',
  },
  {
    id: 't3',
    code: '#KNS-4612',
    title: 'Live stream replay audio sync issue',
    meta: 'Closed Dec 20 \u00B7 Creator Tools',
    status: 'Resolved',
  },
  {
    id: 't4',
    code: '#KNS-4503',
    title: 'Username change cooldown inquiry',
    meta: 'Closed Dec 14 \u00B7 Account & Security',
    status: 'Resolved',
  },
];

export default function MySupportTicketsScreen({
  onBack,
  onCreateTicket,
  onSelectTicket,
}: MySupportTicketsScreenProps) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All (4)');

  const filtered = useMemo(() => {
    if (activeTab === 'Open (2)') {
      return TICKETS.filter((t) => t.status !== 'Resolved');
    }
    if (activeTab === 'Resolved (2)') {
      return TICKETS.filter((t) => t.status === 'Resolved');
    }
    return TICKETS;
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
          <Text style={styles.headerTitle}>My Support Tickets</Text>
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
        <View style={styles.segmentedBar}>
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.segmentBtn, active && styles.segmentBtnActive]}
                activeOpacity={0.8}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[
                    styles.segmentText,
                    active && styles.segmentTextActive,
                  ]}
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
              item.status === 'In Progress'
                ? styles.progressBadge
                : item.status === 'Awaiting Reply'
                  ? styles.awaitingBadge
                  : styles.resolvedBadge;
            const textStyle =
              item.status === 'In Progress'
                ? styles.progressText
                : item.status === 'Awaiting Reply'
                  ? styles.awaitingText
                  : styles.resolvedText;

            return (
              <TouchableOpacity
                key={item.id}
                style={styles.card}
                activeOpacity={0.75}
                onPress={() => onSelectTicket?.(item.id)}
              >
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
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.createBtn}
          activeOpacity={0.85}
          onPress={onCreateTicket}
        >
          <Plus color="#FFFFFF" size={18} strokeWidth={2.5} />
          <Text style={styles.createText}>Create New Ticket</Text>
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
  segmentedBar: {
    flexDirection: 'row',
    backgroundColor: '#F4EBE7',
    borderRadius: 999,
    padding: 4,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: colors.surface,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  segmentTextActive: {
    color: colors.textPrimary,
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
  progressBadge: {
    backgroundColor: '#E1F0FF',
  },
  awaitingBadge: {
    backgroundColor: '#FEF3C7',
  },
  resolvedBadge: {
    backgroundColor: '#DCFCE7',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  progressText: {
    color: '#1D4E89',
  },
  awaitingText: {
    color: '#92400E',
  },
  resolvedText: {
    color: '#166534',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  createBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  createText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
