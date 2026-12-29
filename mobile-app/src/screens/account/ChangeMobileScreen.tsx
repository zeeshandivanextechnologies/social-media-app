import React, { useState } from 'react';
import {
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
  ChevronDown,
  Contrast,
  MessageSquareText,
  Phone,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';

interface ChangeMobileScreenProps {
  onBack?: () => void;
  onSendOtp?: () => void;
}

export default function ChangeMobileScreen({
  onBack,
  onSendOtp,
}: ChangeMobileScreenProps) {
  const [phone, setPhone] = useState('(415) 742-9088');
  const [isFocused, setIsFocused] = useState(false);
  const [method, setMethod] = useState<'sms' | 'voice'>('sms');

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
          <Text style={styles.headerTitle}>Change Mobile Number</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        {/* Current Number Card */}
        <View style={styles.currentCard}>
          <View>
            <Text style={styles.currentLabel}>CURRENT NUMBER</Text>
            <Text style={styles.currentNumber}>+1 (415) 890-4412</Text>
          </View>
          <View style={styles.primaryPill}>
            <Text style={styles.primaryText}>Primary</Text>
          </View>
        </View>

        {/* New Mobile Number */}
        <Text style={styles.fieldLabel}>New Mobile Number</Text>
        <View style={styles.phoneRow}>
          <TouchableOpacity style={styles.countryPill} activeOpacity={0.8}>
            <Text style={styles.countryText}>+1</Text>
            <ChevronDown
              color={colors.textPrimary}
              size={15}
              strokeWidth={2.2}
            />
          </TouchableOpacity>

          <View
            style={[
              styles.inputBox,
              isFocused && styles.inputBoxFocused,
            ]}
          >
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="(000) 000-0000"
              placeholderTextColor="#8F7872"
              keyboardType="phone-pad"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
          </View>
        </View>

        <Text style={styles.helperText}>
          Used for login alerts, two-factor recovery, and friend discovery if
          enabled.
        </Text>

        {/* VERIFICATION METHOD */}
        <Text style={styles.sectionLabel}>VERIFICATION METHOD</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.methodRow, styles.rowBorder]}
            onPress={() => setMethod('sms')}
            activeOpacity={0.75}
          >
            <MessageSquareText
              color={method === 'sms' ? colors.primary : colors.textSecondary}
              size={20}
              strokeWidth={1.9}
            />
            <View style={styles.methodInfo}>
              <Text style={styles.methodTitle}>Text Message (SMS)</Text>
              <Text style={styles.methodSub}>
                Standard carrier rates may apply
              </Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                method === 'sms' && styles.radioOuterSelected,
              ]}
            >
              {method === 'sms' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.methodRow}
            onPress={() => setMethod('voice')}
            activeOpacity={0.75}
          >
            <Phone
              color={method === 'voice' ? colors.primary : colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <View style={styles.methodInfo}>
              <Text style={styles.methodTitle}>Automated Voice Call</Text>
              <Text style={styles.methodSub}>
                Receive a spoken 6-digit code
              </Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                method === 'voice' && styles.radioOuterSelected,
              ]}
            >
              {method === 'voice' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.sendBtn}
          onPress={onSendOtp}
          activeOpacity={0.85}
        >
          <Text style={styles.sendBtnText}>Send OTP</Text>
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
    fontSize: 18,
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
    paddingBottom: 24,
  },
  currentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 20,
  },
  currentLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  currentNumber: {
    marginTop: 3,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  primaryPill: {
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  primaryText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#14532D',
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  countryPill: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
  },
  countryText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  inputBox: {
    flex: 1,
    height: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  helperText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
    marginBottom: 22,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 10,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 15,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  methodSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderWidth: 6,
    borderColor: colors.primary,
  },
  radioInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sendBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  sendBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
