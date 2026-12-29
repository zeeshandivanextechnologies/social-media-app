import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Moon, ShieldCheck } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface TwoFactorTermsScreenProps {
  onBack?: () => void;
  onFinish?: () => void;
  onSkip?: () => void;
  onToggleTheme?: () => void;
}

export default function TwoFactorTermsScreen({
  onBack,
  onFinish,
  onSkip,
  onToggleTheme,
}: TwoFactorTermsScreenProps) {
  const [method, setMethod] = useState<'authenticator' | 'sms'>(
    'authenticator'
  );
  const [acceptedTerms, setAcceptedTerms] = useState(true);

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

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.finishButton,
            !acceptedTerms && styles.finishButtonDisabled,
          ]}
          onPress={onFinish}
          disabled={!acceptedTerms}
          activeOpacity={0.85}
        >
          <Text style={styles.finishText}>Enable 2FA &amp; finish</Text>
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
