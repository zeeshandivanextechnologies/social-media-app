import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Moon, Feather } from 'lucide-react-native';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';

interface AppConfig {
  brandName: string;
  headline: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
}

interface WelcomeScreenProps {
  onCreateAccount?: () => void;
  onSignIn?: () => void;
  onContinueGuest?: () => void;
  onToggleTheme?: () => void;
}

export default function WelcomeScreen({
  onCreateAccount,
  onSignIn,
  onContinueGuest,
  onToggleTheme,
}: WelcomeScreenProps) {
  const [config, setConfig] = useState<AppConfig | null>(null);

  useEffect(() => {
    apiRequest<AppConfig>('/api/auth/app-config')
      .then((res) => {
        if (res.data) setConfig(res.data);
      })
      .catch(() => {});
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.logoBox}>
            <Feather color={colors.buttonText} size={18} />
          </View>
          <Text style={styles.brandName}>{config?.brandName || 'Kanso'}</Text>
        </View>
        <TouchableOpacity
          style={styles.themeButton}
          onPress={onToggleTheme}
          accessibilityLabel="Toggle theme"
        >
          <Moon color={colors.textPrimary} size={20} />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.main}>
        {/* Editorial Photo Collage */}
        <View style={styles.collage}>
          <View style={styles.photoCard}>
            <Image
              source={require('../../../assets/onboarding_01.png')}
              style={styles.photoImage}
              resizeMode="cover"
            />
          </View>
          <View style={[styles.photoCard, styles.photoCardOffset]}>
            <Image
              source={require('../../../assets/onboarding_02.png')}
              style={styles.photoImage}
              resizeMode="cover"
            />
          </View>
        </View>

        <View style={styles.textGroup}>
          <Text style={styles.heading}>
            {config?.headline || 'Share moments that\nstay with people.'}
          </Text>
          <Text style={styles.subtitle}>
            {config?.subtitle ||
              'A quieter social space for photography, short reels, real-time stories, and thoughtful communities.'}
          </Text>
        </View>
      </View>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryButton} onPress={onCreateAccount}>
          <Text style={styles.primaryButtonText}>
            {config?.primaryCta || 'Create an account'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={onSignIn}>
          <Text style={styles.secondaryButtonText}>
            {config?.secondaryCta || 'Sign in'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logoBox: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    ...typography.brandHeader,
    color: colors.textPrimary,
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
    paddingVertical: spacing.md,
  },
  collage: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  photoCard: {
    flex: 1,
    aspectRatio: 3 / 4,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#F2E5DF',
    overflow: 'hidden',
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  photoCardOffset: {
    marginTop: spacing.lg,
  },
  textGroup: {
    gap: spacing.sm,
  },
  heading: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  footer: {
    gap: spacing.sm,
    width: '100%',
  },
  primaryButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    ...shadows.button,
  },
  primaryButtonText: {
    ...typography.button,
    color: colors.buttonText,
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    ...shadows.buttonSecondary,
  },
  secondaryButtonText: {
    ...typography.button,
    color: colors.textPrimary,
  },
  guestButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
  },
  guestButtonText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
