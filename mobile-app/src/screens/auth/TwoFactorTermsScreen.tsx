import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Moon, ShieldCheck } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';

interface TwoFactorTermsScreenProps {
  email?: string;
  onBack?: () => void;
  onFinish?: () => void;
  onSkip?: () => void;
  onToggleTheme?: () => void;
}

export default function TwoFactorTermsScreen({
  email,
  onBack,
  onFinish,
  onSkip,
  onToggleTheme,
}: TwoFactorTermsScreenProps) {
  const [method, setMethod] = useState<'authenticator' | 'sms'>(
    'authenticator'
  );
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [secretKey, setSecretKey] = useState<string | null>(null);
  const [totpCode, setTotpCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePrimaryAction = async () => {
    if (!acceptedTerms) {
      setError('Please accept the Terms of Service to continue.');
      return;
    }

    if (!email) {
      onFinish?.();
      return;
    }

    setError('');
    setLoading(true);
    try {
      // Step 1: If Authenticator selected and QR not generated yet, generate real TOTP QR
      if (method === 'authenticator' && !qrCodeUrl) {
        const res = await apiRequest<{ secret: string; qrCodeUrl: string }>(
          '/api/auth/2fa/setup',
          {
            method: 'POST',
            body: JSON.stringify({ email: email.trim().toLowerCase() }),
          }
        );
        if (res.data?.qrCodeUrl && res.data?.secret) {
          setQrCodeUrl(res.data.qrCodeUrl);
          setSecretKey(res.data.secret);
        }
        return;
      }

      // Step 2: Verify real 6-digit TOTP code (or SMS preference) and enable 2FA in PostgreSQL
      await apiRequest('/api/auth/2fa/verify', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          method,
          ...(method === 'authenticator' ? { token: totpCode.trim() } : {}),
          acceptedTerms,
        }),
      });
      onFinish?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Two-factor setup failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header: Back + Theme Toggle */}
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
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
      <View style={styles.main}>
        <View style={styles.headingGroup}>
          <View style={styles.iconBadge}>
            <ShieldCheck
              color={colors.buttonText}
              size={20}
              strokeWidth={1.75}
            />
          </View>
          <Text style={styles.title}>Two-factor security</Text>
          <Text style={styles.subtitle}>
            Protect your account with an extra verification step and accept
            Kanso terms.
          </Text>
        </View>

        {/* Radio Options */}
        <View style={styles.optionsList}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              method === 'authenticator' && styles.optionCardSelected,
            ]}
            onPress={() => setMethod('authenticator')}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.radioOuter,
                method === 'authenticator' && styles.radioOuterSelected,
              ]}
            >
              {method === 'authenticator' && (
                <View style={styles.radioInner} />
              )}
            </View>
            <View style={styles.optionTextGroup}>
              <Text style={styles.optionTitle}>
                Authenticator app (Recommended)
              </Text>
              <Text style={styles.optionDescription}>
                Use Google Authenticator or 1Password for 6-digit codes.
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              method === 'sms' && styles.optionCardSelected,
            ]}
            onPress={() => setMethod('sms')}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.radioOuter,
                method === 'sms' && styles.radioOuterSelected,
              ]}
            >
              {method === 'sms' && <View style={styles.radioInner} />}
            </View>
            <View style={styles.optionTextGroup}>
              <Text style={styles.optionTitle}>SMS text message</Text>
              <Text style={styles.optionDescription}>
                Receive a one-time code on your verified phone number.
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Real Authenticator QR Setup Box */}
        {method === 'authenticator' && qrCodeUrl ? (
          <View
            style={{
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              borderRadius: radius.lg,
              padding: spacing.md,
              alignItems: 'center',
              gap: spacing.sm,
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textPrimary, textAlign: 'center' }}>
              Scan with Google Authenticator / Authy / 1Password
            </Text>
            <Image
              source={{ uri: qrCodeUrl }}
              style={{ width: 168, height: 168, borderRadius: 8 }}
              resizeMode="contain"
            />
            {secretKey ? (
              <Text style={{ fontSize: 11, color: colors.textSecondary, textAlign: 'center' }}>
                Manual key: {secretKey}
              </Text>
            ) : null}
            <TextInput
              value={totpCode}
              onChangeText={(t) => setTotpCode(t.replace(/[^0-9]/g, '').slice(0, 6))}
              placeholder="Enter 6-digit code"
              placeholderTextColor="#6B7280"
              keyboardType="number-pad"
              maxLength={6}
              style={{
                width: '100%',
                backgroundColor: colors.background,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: radius.sm,
                paddingVertical: 10,
                paddingHorizontal: 14,
                fontSize: 16,
                letterSpacing: 4,
                textAlign: 'center',
                color: colors.textPrimary,
              }}
            />
          </View>
        ) : null}

        {/* Terms Acceptance */}
        <TouchableOpacity
          style={styles.termsBox}
          onPress={() => setAcceptedTerms((prev) => !prev)}
          activeOpacity={0.8}
        >
          <View
            style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}
          >
            {acceptedTerms && (
              <Check color={colors.buttonText} size={12} strokeWidth={2.5} />
            )}
          </View>
          <Text style={styles.termsText}>
            I agree to Kanso&apos;s{' '}
            <Text style={styles.termsLink}>Terms of Service</Text>,{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>, and Community
            Guidelines.
          </Text>
        </TouchableOpacity>
      </View>
      </ScrollView>

      {error ? (
        <Text style={{ fontSize: 12, color: colors.error, textAlign: 'center', marginBottom: 8 }}>
          {error}
        </Text>
      ) : null}

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.finishButton,
            (!acceptedTerms || loading) && styles.finishButtonDisabled,
          ]}
          onPress={handlePrimaryAction}
          disabled={!acceptedTerms || loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color={colors.buttonText} size="small" />
          ) : (
            <Text style={styles.finishText}>
              {method === 'authenticator' && qrCodeUrl
                ? 'Verify & enable 2FA'
                : 'Enable 2FA & finish'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.laterButton}
          onPress={onSkip ?? onFinish}
          activeOpacity={0.7}
        >
          <Text style={styles.laterText}>Set up later</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
    backgroundColor: '#C84B31',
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
  optionsList: {
    gap: spacing.sm,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
  },
  optionCardSelected: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  radioInner: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.buttonText,
  },
  optionTextGroup: {
    flex: 1,
    gap: 2,
  },
  optionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  optionDescription: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  termsBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderRadius: radius.sm,
    padding: 12,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  termsLink: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  footer: {
    gap: spacing.xs,
    alignItems: 'center',
  },
  finishButton: {
    width: '100%',
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  finishButtonDisabled: {
    opacity: 0.5,
  },
  finishText: {
    ...typography.button,
    color: colors.buttonText,
  },
  laterButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  laterText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
