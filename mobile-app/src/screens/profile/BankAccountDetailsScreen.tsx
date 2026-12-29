import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Contrast,
  ShieldCheck,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CURRENCIES = ['USD ($)', 'JPY (¥)', 'EUR (€)', 'INR (₹)'] as const;

interface BankAccountDetailsScreenProps {
  onBack?: () => void;
  onUpdate?: () => void;
  onToggleTheme?: () => void;
}

export default function BankAccountDetailsScreen({
  onBack,
  onUpdate,
  onToggleTheme,
}: BankAccountDetailsScreenProps) {
  const [holderName, setHolderName] = useState('Sophia Chen');
  const [bankName, setBankName] = useState('MUFG Bank, Ltd.');
  const [swiftCode, setSwiftCode] = useState('BOTKJPJT');
  const [accountNum, setAccountNum] = useState('••••••••4821');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [currencyIndex, setCurrencyIndex] = useState(0);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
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
            <Text style={styles.headerTitle}>Bank Account</Text>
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
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Encrypted Notice */}
          <View style={styles.noticeBanner}>
            <ShieldCheck color="#1E8449" size={18} strokeWidth={2} />
            <Text style={styles.noticeText}>
              Your bank details are encrypted and verified for direct deposits.
            </Text>
          </View>

          {/* Inputs */}
          <Text style={styles.label}>Account Holder Name</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === 'holder' && styles.inputFocused,
            ]}
            value={holderName}
            onChangeText={setHolderName}
            onFocus={() => setFocusedField('holder')}
            onBlur={() => setFocusedField(null)}
          />

          <Text style={styles.label}>Bank Name</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === 'bank' && styles.inputFocused,
            ]}
            value={bankName}
            onChangeText={setBankName}
            onFocus={() => setFocusedField('bank')}
            onBlur={() => setFocusedField(null)}
          />

          <Text style={styles.label}>SWIFT / Routing Code</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === 'swift' && styles.inputFocused,
            ]}
            value={swiftCode}
            onChangeText={setSwiftCode}
            autoCapitalize="characters"
            onFocus={() => setFocusedField('swift')}
            onBlur={() => setFocusedField(null)}
          />

          <Text style={styles.label}>Account Number</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === 'account' && styles.inputFocused,
            ]}
            value={accountNum}
            onChangeText={setAccountNum}
            onFocus={() => setFocusedField('account')}
            onBlur={() => setFocusedField(null)}
          />

          {/* Currency Dropdown */}
          <Text style={styles.label}>Payout Currency</Text>
          <View style={styles.selectWrap}>
            <TouchableOpacity
              style={[styles.dropdown, currencyOpen && styles.inputFocused]}
              onPress={() => setCurrencyOpen((p) => !p)}
              activeOpacity={0.75}
            >
              <Text style={styles.dropdownText}>
                {CURRENCIES[currencyIndex]}
              </Text>
              {currencyOpen ? (
                <ChevronUp color={colors.primary} size={18} />
              ) : (
                <ChevronDown color={colors.textSecondary} size={18} />
              )}
            </TouchableOpacity>

            {currencyOpen && (
              <View style={styles.dropdownMenu}>
                {CURRENCIES.map((curr, idx) => {
                  const isSelected = currencyIndex === idx;
                  return (
                    <TouchableOpacity
                      key={curr}
                      style={[
                        styles.dropdownOption,
                        idx > 0 && styles.dropdownDivider,
                        isSelected && styles.dropdownOptionSelected,
                      ]}
                      onPress={() => {
                        setCurrencyIndex(idx);
                        setCurrencyOpen(false);
                      }}
                      activeOpacity={0.75}
                    >
                      <Text
                        style={[
                          styles.dropdownOptionText,
                          isSelected && styles.dropdownOptionTextSelected,
                        ]}
                      >
                        {curr}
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
        </ScrollView>

        {/* Bottom Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.updateBtn}
            onPress={onUpdate ?? onBack}
            activeOpacity={0.85}
          >
            <Text style={styles.updateBtnText}>Update Bank Details</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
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
    paddingTop: 16,
    paddingBottom: 24,
  },
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#E6F9EC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 18,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    color: '#145A32',
    lineHeight: 17,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 14,
  },
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  selectWrap: {
    marginBottom: 16,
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
  dropdownDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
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
  updateBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
