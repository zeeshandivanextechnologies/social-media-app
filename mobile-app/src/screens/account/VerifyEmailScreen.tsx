import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Mail, MailOpen } from 'lucide-react-native';
import { colors, shadows } from '../../theme';

interface VerifyEmailScreenProps {
  onBack?: () => void;
  onVerify?: () => void;
  onEditEmail?: () => void;
}

const CODE_DIGITS = ['4', '8', '2', '9', '', ''];

export default function VerifyEmailScreen({
  onBack,
  onVerify,
  onEditEmail,
}: VerifyEmailScreenProps) {
  const [secondsLeft, setSecondsLeft] = useState(4 * 60 + 38); // 04:38

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTimer = (total: number) => {
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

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
          <Text style={styles.headerTitle}>Verify Email</Text>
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
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.mailTile}>
            <MailOpen color="#0E4E47" size={26} strokeWidth={2} />
          </View>
          <Text style={styles.title}>Check your inbox</Text>
          <Text style={styles.subtitle}>Enter the 6-digit code sent to</Text>
          <Text style={styles.emailText}>alex.design@icloud.com</Text>
        </View>

        {/* 6-Digit OTP Boxes */}
        <View style={styles.otpRow}>
          {CODE_DIGITS.map((digit, index) => {
            const filled = digit.length > 0;
            return (
              <View
                key={index}
                style={[styles.otpBox, filled && styles.otpBoxFilled]}
              >
                <Text style={[styles.otpText, !filled && styles.otpDot]}>
                  {filled ? digit : '·'}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Timer & Resend */}
        <View style={styles.metaRow}>
          <Text style={styles.timerText}>
            Expires in {formatTimer(secondsLeft)}
          </Text>
          <TouchableOpacity
            onPress={() => setSecondsLeft(5 * 60)}
            activeOpacity={0.7}
          >
            <Text style={styles.resendText}>Resend Code</Text>
          </TouchableOpacity>
        </View>

        {/* Wrong Email Card */}
        <View style={styles.wrongEmailCard}>
          <Mail color={colors.textSecondary} size={19} strokeWidth={1.9} />
          <View style={styles.wrongInfo}>
            <Text style={styles.wrongTitle}>Wrong email address?</Text>
            <Text style={styles.wrongSub}>Change before verifying</Text>
          </View>
          <TouchableOpacity onPress={onEditEmail} activeOpacity={0.7}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.verifyBtn}
          onPress={onVerify}
          activeOpacity={0.85}
        >
          <Text style={styles.verifyBtnText}>Verify & Update Email</Text>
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
    paddingTop: 28,
    paddingBottom: 24,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 24,
  },
  mailTile: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#9BF3E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13.5,
    color: colors.textSecondary,
  },
  emailText: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  otpBox: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxFilled: {
    backgroundColor: '#FFFFFF',
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  otpText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  otpDot: {
    color: colors.textSecondary,
    fontSize: 24,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  timerText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  resendText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  wrongEmailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  wrongInfo: {
    flex: 1,
  },
  wrongTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  wrongSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  editText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  verifyBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  verifyBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
