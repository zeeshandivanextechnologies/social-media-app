import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, MailCheck, Moon } from 'lucide-react-native';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import AppToast from '../../components/AppToast';

interface VerifyOtpScreenProps {
  contact?: string;
  onBack?: () => void;
  onChangeEmail?: () => void;
  onVerify?: (code: string) => void;
  onToggleTheme?: () => void;
}

const OTP_LENGTH = 6;

export default function VerifyOtpScreen({
  contact = 'sophia@studio.dk',
  onBack,
  onChangeEmail,
  onVerify,
  onToggleTheme,
}: VerifyOtpScreenProps) {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(0);
  const [secondsLeft, setSecondsLeft] = useState(42);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);

  const handleResend = async () => {
    if (resending || !contact) return;
    setResending(true);
    setError('');
    try {
      await apiRequest('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: contact.trim().toLowerCase() }),
      });
      setDigits(['', '', '', '', '', '']);
      setSecondsLeft(42);
      setToastMsg('New verification code sent.');
      inputRefs.current[0]?.focus();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not resend code.'
      );
    } finally {
      setResending(false);
    }
  };

  const handleVerify = async () => {
    const code = digits.join('');
    if (code.length !== OTP_LENGTH) {
      setError('Please enter the complete 6-digit verification code.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      await apiRequest('/api/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({
          email: contact.trim().toLowerCase(),
          otp: code,
        }),
      });
      onVerify?.(code);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Invalid verification code.'
      );
    } finally {
      setLoading(false);
    }
  };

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

  const formattedTime = `00:${secondsLeft.toString().padStart(2, '0')}`;

  return (
    <SafeAreaView style={styles.container}>
      <AppToast
        visible={Boolean(toastMsg)}
        message={toastMsg}
        onDismiss={() => setToastMsg('')}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.themeButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.main}>
          <View style={styles.headingGroup}>
            <View style={styles.iconBadge}>
              <MailCheck color={colors.textPrimary} size={20} strokeWidth={1.75} />
            </View>
            <Text style={styles.title}>Enter verification code</Text>
            <Text style={styles.subtitle}>
              We sent a 6-digit code to{' '}
              <Text style={styles.contactHighlight}>{contact}</Text>
            </Text>
          </View>

          {/* 6-Digit OTP Inputs */}
          <View style={styles.otpRow}>
            {digits.map((digit, index) => {
              const isHighlighted = focusedIndex === index || digit !== '';
              return (
                <View
                  key={index}
                  style={[
                    styles.otpBox,
                    isHighlighted && styles.otpBoxFocused,
                  ]}
                >
                  <TextInput
                    ref={(ref) => {
                      inputRefs.current[index] = ref;
                    }}
                    style={styles.otpInput}
                    value={digit}
                    onChangeText={(val) => handleChangeDigit(val, index)}
                    onKeyPress={({ nativeEvent }) =>
                      handleKeyPress(nativeEvent.key, index)
                    }
                    onFocus={() => setFocusedIndex(index)}
                    onBlur={() => setFocusedIndex(null)}
                    keyboardType="number-pad"
                    maxLength={1}
                    placeholder="•"
                    placeholderTextColor="#6B7280"
                    textAlign="center"
                    selectTextOnFocus
                  />
                </View>
              );
            })}
          </View>

          {/* Resend / Change Email Row */}
          <View style={styles.metaRow}>
            {secondsLeft > 0 ? (
              <Text style={styles.resendTimer}>Resend in {formattedTime}</Text>
            ) : (
              <TouchableOpacity
                onPress={handleResend}
                disabled={resending}
                activeOpacity={0.7}
              >
                <Text style={styles.linkText}>
                  {resending ? 'Sending...' : 'Resend code'}
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={onChangeEmail ?? onBack}
              activeOpacity={0.7}
            >
              <Text style={styles.linkText}>Change email</Text>
            </TouchableOpacity>
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {/* Verify Button */}
          <TouchableOpacity
            style={[styles.verifyButton, loading && { opacity: 0.7 }]}
            onPress={handleVerify}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color={colors.buttonText} size="small" />
            ) : (
              <Text style={styles.verifyText}>Verify &amp; continue</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Need help? Contact support</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  main: {
    gap: spacing.lg,
    justifyContent: 'center',
  },
  headingGroup: {
    gap: spacing.xs,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: '#86F2E4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  contactHighlight: {
    fontWeight: '600',
    color: colors.textPrimary,
  },
  otpRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  otpBox: {
    flex: 1,
    height: 48,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.input,
  },
  otpBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  otpInput: {
    width: '100%',
    height: '100%',
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resendTimer: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  linkText: {
    ...typography.caption,
    color: colors.primary,
  },
  verifyButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  verifyText: {
    ...typography.button,
    color: colors.buttonText,
  },
  errorText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.error,
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingTop: spacing.xs,
  },
  footerText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
