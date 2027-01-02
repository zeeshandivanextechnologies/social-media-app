import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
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
  Contrast,
  PhoneCall,
  Smartphone,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast from '../../components/AppToast';

const OTP_LENGTH = 6;

interface VerifyMobileOtpScreenProps {
  onBack?: () => void;
  onConfirm?: () => void;
}

export default function VerifyMobileOtpScreen({
  onBack,
  onConfirm,
}: VerifyMobileOtpScreenProps) {
  const session = getAuthSession();
  const displayPhone = session.user?.phone || '';
  const email = session.email || session.user?.email || '';

  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(42);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChangeDigit = (value: string, index: number) => {
    const clean = value.replace(/[^0-9]/g, '');
    const next = [...digits];
    next[index] = clean.slice(-1);
    setDigits(next);

    if (clean && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key !== 'Backspace') return;
    const next = [...digits];
    if (next[index]) {
      next[index] = '';
      setDigits(next);
    } else if (index > 0) {
      next[index - 1] = '';
      setDigits(next);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = async () => {
    if (resending || !email) return;
    setResending(true);
    try {
      await apiRequest('/api/auth/update-phone', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          phone: displayPhone,
        }),
      });
      setDigits(['', '', '', '', '', '']);
      setSecondsLeft(42);
      setToastMsg('New OTP code sent.');
      inputRefs.current[0]?.focus();
    } catch (err) {
      setToastMsg(
        err instanceof Error ? err.message : 'Could not resend OTP.'
      );
    } finally {
      setResending(false);
    }
  };

  const handleConfirm = async () => {
    const code = digits.join('');
    if (code.length !== OTP_LENGTH) {
      setToastMsg('Please enter the complete 6-digit code.');
      return;
    }
    if (!email) {
      setToastMsg('Please sign in first.');
      return;
    }

    setLoading(true);
    try {
      await apiRequest('/api/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          otp: code,
        }),
      });
      onConfirm?.();
    } catch (err) {
      setToastMsg(
        err instanceof Error ? err.message : 'Invalid verification code.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppToast
        visible={Boolean(toastMsg)}
        message={toastMsg}
        onDismiss={() => setToastMsg('')}
      />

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
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.iconTile}>
            <Smartphone color={colors.primary} size={26} strokeWidth={2} />
          </View>
          <Text style={styles.title}>Enter SMS Code</Text>
          <Text style={styles.subtitle}>
            We sent a 6-digit verification code to{'\n'}
            <Text style={styles.phoneBold}>
              {displayPhone || 'your mobile number'}
            </Text>
          </Text>
        </View>

        {/* Editable 6-Digit OTP Boxes */}
        <View style={styles.otpRow}>
          {digits.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              value={digit}
              onChangeText={(val) => handleChangeDigit(val, index)}
              onKeyPress={({ nativeEvent }) =>
                handleKeyPress(nativeEvent.key, index)
              }
              keyboardType="number-pad"
              maxLength={1}
              placeholder="•"
              placeholderTextColor="#8F7872"
              textAlign="center"
              selectTextOnFocus
              style={[styles.otpBox, styles.otpText]}
            />
          ))}
        </View>

        {/* Resend Row */}
        <View style={styles.metaRow}>
          {secondsLeft > 0 ? (
            <Text style={styles.timerText}>
              Resend in 00:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}
            </Text>
          ) : (
            <TouchableOpacity
              onPress={handleResend}
              disabled={resending}
              activeOpacity={0.7}
            >
              <Text style={styles.callMeText}>
                {resending ? 'Sending...' : 'Resend code'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Fallback Card */}
        <View style={styles.fallbackCard}>
          <PhoneCall color={colors.textSecondary} size={19} strokeWidth={1.9} />
          <View style={styles.fallbackInfo}>
            <Text style={styles.fallbackTitle}>Didn&apos;t receive the SMS?</Text>
            <Text style={styles.fallbackSub}>Try requesting a new code</Text>
          </View>
          <TouchableOpacity
            onPress={handleResend}
            disabled={resending}
            activeOpacity={0.7}
          >
            <Text style={styles.callMeText}>
              {resending ? 'Sending...' : 'Resend'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmBtn, loading && { opacity: 0.7 }]}
          onPress={handleConfirm}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.confirmBtnText}>Confirm Mobile Number</Text>
          )}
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
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 24,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 28,
  },
  iconTile: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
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
    marginBottom: 18,
  },
  otpBox: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    textAlign: 'center',
    ...shadows.input,
  },
  otpText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  metaRow: {
    alignItems: 'center',
    marginBottom: 24,
  },
  timerText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  fallbackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  fallbackInfo: {
    flex: 1,
  },
  fallbackTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  fallbackSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  callMeText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  confirmBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
