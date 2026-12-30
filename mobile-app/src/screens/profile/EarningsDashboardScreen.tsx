import React from 'react';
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
  Contrast,
  Handshake,
  HeartHandshake,
  Landmark,
  ReceiptText,
  Tag,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface EarningsDashboardScreenProps {
  onBack?: () => void;
  onOpenWallet?: () => void;
  onOpenTransactions?: () => void;
  onOpenPayoutSettings?: () => void;
  onOpenSubscriptions?: () => void;
  onOpenBrandCollabs?: () => void;
  onToggleTheme?: () => void;
}

export default function EarningsDashboardScreen({
  onBack,
  onOpenWallet,
  onOpenTransactions,
  onOpenPayoutSettings,
  onOpenSubscriptions,
  onOpenBrandCollabs,
  onToggleTheme,
}: EarningsDashboardScreenProps) {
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
          <Text style={styles.headerTitle}>Earnings</Text>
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
        {/* Hero Balance Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <Text style={styles.heroLabel}>Estimated Balance (Nov)</Text>
            <View style={styles.deltaPill}>
              <Text style={styles.deltaText}>+18.4%</Text>
            </View>
          </View>

          <Text style={styles.balance}>$3,480.50</Text>

          <View style={styles.heroBottom}>
            <Text style={styles.nextPayout}>Next payout: Dec 1</Text>
            <TouchableOpacity
              style={styles.walletBtn}
              onPress={onOpenWallet}
              activeOpacity={0.85}
            >
              <Text style={styles.walletBtnText}>Open Wallet</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Revenue Breakdown */}
        <Text style={styles.sectionTitle}>Revenue Breakdown</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={onOpenSubscriptions}
            activeOpacity={0.75}
          >
            <Tag color="#0F766E" size={19} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Subscriptions</Text>
              <Text style={styles.rowSubtitle}>142 active subscribers</Text>
            </View>
            <Text style={styles.amount}>$1,890.00</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={onOpenBrandCollabs}
            activeOpacity={0.75}
          >
            <Handshake color={colors.primary} size={19} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Brand Partnerships</Text>
              <Text style={styles.rowSubtitle}>2 completed campaigns</Text>
            </View>
            <Text style={styles.amount}>$1,200.00</Text>
          </TouchableOpacity>

          <View style={[styles.row, styles.rowDivider]}>
            <HeartHandshake color="#0369A1" size={19} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Creator Tips &amp; Bonuses</Text>
              <Text style={styles.rowSubtitle}>Reels &amp; Live gifts</Text>
            </View>
            <Text style={styles.amount}>$390.50</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={onOpenTransactions}
            activeOpacity={0.8}
          >
            <ReceiptText
              color={colors.textPrimary}
              size={16}
              strokeWidth={1.9}
            />
            <Text style={styles.actionBtnText}>Transactions</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={onOpenPayoutSettings}
            activeOpacity={0.8}
          >
            <Landmark color={colors.textPrimary} size={16} strokeWidth={1.9} />
            <Text style={styles.actionBtnText}>Payout Settings</Text>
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
    paddingTop: 18,
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 16,
    marginBottom: 22,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  heroLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.88)',
  },
  deltaPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  deltaText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  balance: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 14,
  },
  heroBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nextPayout: {
    fontSize: 11.5,
    color: 'rgba(255, 255, 255, 0.88)',
  },
  walletBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  walletBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  amount: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 13,
  },
  actionBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
