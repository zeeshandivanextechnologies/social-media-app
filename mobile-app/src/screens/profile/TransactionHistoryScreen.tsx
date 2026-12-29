import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

const CHIPS = ['All', 'Payouts', 'Subscriptions', 'Ad Spend'] as const;

const TRANSACTIONS = [
  {
    id: '1',
    title: 'Brand Collab — Leica Studio',
    meta: 'Nov 10 · #TX-9042',
    amount: '+$850.00',
    incoming: true,
    status: 'Cleared',
    statusBg: '#D9F5E3',
    statusColor: '#1E8449',
  },
  {
    id: '2',
    title: 'Boost Post Campaign',
    meta: 'Nov 07 · #TX-9019',
    amount: '-$45.00',
    incoming: false,
    status: 'Paid',
    statusBg: '#EFE5DF',
    statusColor: '#58413C',
  },
  {
    id: '3',
    title: 'Bank Payout (•••• 4821)',
    meta: 'Nov 01 · #TX-8980',
    amount: '-$1,920.00',
    incoming: false,
    status: 'Transferred',
    statusBg: '#E0F2FE',
    statusColor: '#0369A1',
  },
  {
    id: '4',
    title: 'Creator Tips Batch',
    meta: 'Oct 29 · #TX-8941',
    amount: '+$142.50',
    incoming: true,
    status: 'Pending',
    statusBg: '#FFF0C2',
    statusColor: '#9C5A00',
  },
];

interface TransactionHistoryScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function TransactionHistoryScreen({
  onBack,
  onToggleTheme,
}: TransactionHistoryScreenProps) {
  const [activeChip, setActiveChip] = useState<(typeof CHIPS)[number]>('All');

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
          <Text style={styles.headerTitle}>Transactions</Text>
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
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {CHIPS.map((chip) => {
            const isActive = activeChip === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveChip(chip)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Transactions Card */}
        <View style={styles.card}>
          {TRANSACTIONS.map((tx, index) => (
            <View
              key={tx.id}
              style={[styles.row, index > 0 && styles.rowDivider]}
            >
              <View style={styles.infoCol}>
                <Text style={styles.txTitle}>{tx.title}</Text>
                <Text style={styles.txMeta}>{tx.meta}</Text>
              </View>

              <View style={styles.rightCol}>
                <Text
                  style={[styles.txAmount, tx.incoming && styles.txAmountIn]}
                >
                  {tx.amount}
                </Text>
                <View
                  style={[styles.statusPill, { backgroundColor: tx.statusBg }]}
                >
                  <Text style={[styles.statusText, { color: tx.statusColor }]}>
                    {tx.status}
                  </Text>
                </View>
              </View>
            </View>
          ))}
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
    flexWrap: 'wrap',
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
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  infoCol: {
    flex: 1,
  },
  txTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  txMeta: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  rightCol: {
    alignItems: 'flex-end',
    gap: 4,
  },
  txAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  txAmountIn: {
    color: '#1E8449',
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
});
