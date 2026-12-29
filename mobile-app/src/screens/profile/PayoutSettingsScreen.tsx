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
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Contrast,
  FileText,
  Landmark,
} from 'lucide-react-native';
import { colors } from '../../theme';

type Frequency = 'monthly' | 'biweekly';
const THRESHOLDS = ['$50.00', '$100.00', '$250.00', '$500.00'] as const;

interface PayoutSettingsScreenProps {
  onBack?: () => void;
  onSave?: () => void;
  onOpenBankDetails?: () => void;
  onToggleTheme?: () => void;
}

export default function PayoutSettingsScreen({
  onBack,
  onSave,
  onOpenBankDetails,
  onToggleTheme,
}: PayoutSettingsScreenProps) {
  const [frequency, setFrequency] = useState<Frequency>('monthly');
  const [thresholdIndex, setThresholdIndex] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);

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
          <Text style={styles.headerTitle}>Payout Settings</Text>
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
        {/* Payout Frequency */}
        <Text style={styles.sectionLabel}>Payout Frequency</Text>
        <View style={styles.card}>
          {[
            {
              id: 'monthly' as Frequency,
              title: 'Monthly (1st of month)',
              subtitle: 'No transfer fees',
            },
            {
              id: 'biweekly' as Frequency,
              title: 'Bi-weekly',
              subtitle: 'Minimum $100 threshold',
            },
          ].map((item, index) => {
            const isSelected = frequency === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={() => setFrequency(item.id)}
                activeOpacity={0.75}
              >
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                </View>
                <View
                  style={[
                    styles.radioOuter,
                    isSelected && styles.radioOuterSelected,
                  ]}
                >
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Minimum Payout Threshold */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          Minimum Payout Threshold
        </Text>
        <View style={styles.selectWrap}>
          <TouchableOpacity
            style={[styles.dropdown, dropdownOpen && styles.dropdownOpen]}
            onPress={() => setDropdownOpen((p) => !p)}
            activeOpacity={0.75}
          >
            <Text style={styles.dropdownText}>
              {THRESHOLDS[thresholdIndex]}
            </Text>
            {dropdownOpen ? (
              <ChevronUp color={colors.primary} size={18} />
            ) : (
              <ChevronDown color={colors.textSecondary} size={18} />
            )}
          </TouchableOpacity>

          {dropdownOpen && (
            <View style={styles.dropdownMenu}>
              {THRESHOLDS.map((val, idx) => {
                const isSelected = thresholdIndex === idx;
                return (
                  <TouchableOpacity
                    key={val}
                    style={[
                      styles.dropdownOption,
                      idx > 0 && styles.rowDivider,
                      isSelected && styles.dropdownOptionSelected,
                    ]}
                    onPress={() => {
                      setThresholdIndex(idx);
                      setDropdownOpen(false);
                    }}
                    activeOpacity={0.75}
                  >
                    <Text
                      style={[
                        styles.dropdownOptionText,
                        isSelected && styles.dropdownOptionTextSelected,
                      ]}
                    >
                      {val}
                    </Text>
                    {isSelected && (
                      <Check
                        color={colors.primary}
                        size={16}
                        strokeWidth={2.5}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        {/* Bank & Tax Card */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={onOpenBankDetails}
            activeOpacity={0.75}
          >
            <Landmark color={colors.primary} size={19} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Bank Account Details</Text>
              <Text style={styles.rowSubtitle}>MUFG •••• 4821</Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={17} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            activeOpacity={0.75}
          >
            <FileText color="#0F766E" size={19} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Tax Information (W-8BEN)</Text>
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={17} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={onSave ?? onBack}
          activeOpacity={0.85}
        >
          <Text style={styles.saveBtnText}>Save Payout Settings</Text>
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
    paddingBottom: 24,
  },
  sectionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 20,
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
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  verifiedText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0F766E',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  radioInner: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
  },
  selectWrap: {
    marginBottom: 20,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  dropdownOpen: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  dropdownText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  dropdownMenu: {
    marginTop: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  dropdownOptionSelected: {
    backgroundColor: '#FCEEE8',
  },
  dropdownOptionText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  dropdownOptionTextSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
