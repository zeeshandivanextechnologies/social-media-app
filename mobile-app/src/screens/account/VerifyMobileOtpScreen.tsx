import React, { useEffect, useState } from 'react';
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
  CheckCircle2,
  Contrast,
  PhoneCall,
  Smartphone,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';

const OTP_DIGITS = ['7', '1', '9', '3', '0', '5'];

interface VerifyMobileOtpScreenProps {
  onBack?: () => void;
  onConfirm?: () => void;
}

export default function VerifyMobileOtpScreen({
  onBack,
  onConfirm,
}: VerifyMobileOtpScreenProps) {
  const [secondsLeft, setSecondsLeft] = useState(42);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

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
          <Text style={styles.headerTitle}>Verify Mobile OTP</Text>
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
          <View style={styles.iconTile}>
            <Smartphone color={colors.primary} size={26} strokeWidth={2} />
          </View>
          <Text style={styles.title}>Enter SMS Code</Text>
          <Text style={styles.subtitle}>
            We sent a 6-digit verification code via SMS to +1{'\n'}
            <Text style={styles.phoneBold}>(415) 742-9088</Text>
          </Text>
        </View>

        {/* 6-Digit OTP Boxes */}
        <View style={styles.otpRow}>
          {OTP_DIGITS.map((digit, index) => (
            <View key={index} style={styles.otpBox}>
              <Text style={styles.otpText}>{digit}</Text>
            </View>
          ))}
        </View>

        {/* Auto-detected & Resend */}
        <View style={styles.metaRow}>
          <View style={styles.detectedRow}>
            <CheckCircle2 color="#1E7F34" size={15} strokeWidth={2.2} />
            <Text style={styles.detectedText}>Auto-detected from SMS</Text>
          </View>
          <Text style={styles.timerText}>
            Resend in 00:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}
          </Text>
        </View>

        {/* Fallback Card */}
        <View style={styles.fallbackCard}>
          <PhoneCall color={colors.textSecondary} size={19} strokeWidth={1.9} />
          <View style={styles.fallbackInfo}>
            <Text style={styles.fallbackTitle}>Didn't receive the SMS?</Text>
            <Text style={styles.fallbackSub}>Try a voice call instead</Text>
          </View>
          <TouchableOpacity
            onPress={() => setSecondsLeft(42)}
            activeOpacity={0.7}
          >
            <Text style={styles.callMeText}>Call Me</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={onConfirm}
          activeOpacity={0.85}
        >
          <Text style={styles.confirmBtnText}>Confirm Mobile Number</Text>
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
  iconTile: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#F3DDD6',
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
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  phoneBold: {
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
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  detectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detectedText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1E7F34',
  },
  timerText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  fallbackCard: {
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
  fallbackInfo: {
    flex: 1,
  },
  fallbackTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  fallbackSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  callMeText: {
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
  confirmBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  confirmBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
