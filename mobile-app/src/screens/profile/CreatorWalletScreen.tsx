import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Landmark } from 'lucide-react-native';
import { colors } from '../../theme';

interface CreatorWalletScreenProps {
  onBack?: () => void;
  onWithdraw?: () => void;
  onEditBank?: () => void;
  onSeeAllTransfers?: () => void;
  onToggleTheme?: () => void;
}

export default function CreatorWalletScreen({
  onBack,
  onWithdraw,
  onEditBank,
  onSeeAllTransfers,
  onToggleTheme,
}: CreatorWalletScreenProps) {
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
          <Text style={styles.headerTitle}>Creator Wallet</Text>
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
        {/* Available Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available to Withdraw</Text>
          <Text style={styles.balanceValue}>$2,140.50</Text>
          <Text style={styles.pendingText}>Pending clearance: $1,340.00</Text>

          <TouchableOpacity
            style={styles.withdrawBtn}
            onPress={onWithdraw}
            activeOpacity={0.85}
          >
            <Text style={styles.withdrawBtnText}>Withdraw to Bank</Text>
          </TouchableOpacity>
        </View>

        {/* Bank Account Card */}
        <View style={styles.bankCard}>
          <View style={styles.bankIconCircle}>
            <Landmark color={colors.textPrimary} size={18} strokeWidth={1.9} />
          </View>
          <View style={styles.bankInfo}>
            <Text style={styles.bankTitle}>MUFG Checking •••• 4821</Text>
            <Text style={styles.bankStatus}>Verified · Primary</Text>
          </View>
          <TouchableOpacity onPress={onEditBank} activeOpacity={0.7}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Transfers */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transfers</Text>
          <TouchableOpacity onPress={onSeeAllTransfers} activeOpacity={0.7}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transfersList}>
          <View style={styles.transferCard}>
            <View style={styles.transferInfo}>
              <Text style={styles.transferTitle}>Monthly Payout</Text>
              <Text style={styles.transferMeta}>Nov 01 · Completed</Text>
            </View>
            <Text style={styles.amountOut}>-$1,920.00</Text>
          </View>

          <View style={styles.transferCard}>
            <View style={styles.transferInfo}>
              <Text style={styles.transferTitle}>Subscription Settlement</Text>
              <Text style={styles.transferMeta}>Oct 28 · Cleared</Text>
            </View>
            <Text style={styles.amountIn}>+$640.00</Text>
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
  balanceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 14,
  },
  balanceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 4,
  },
  balanceValue: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  pendingText: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  withdrawBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  withdrawBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 22,
  },
  bankIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: '#9BF0E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankInfo: {
    flex: 1,
  },
  bankTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 1,
  },
  bankStatus: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0F766E',
  },
  editText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  transfersList: {
    gap: 10,
  },
  transferCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  transferInfo: {
    flex: 1,
  },
  transferTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  transferMeta: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  amountOut: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  amountIn: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1E8449',
  },
});
