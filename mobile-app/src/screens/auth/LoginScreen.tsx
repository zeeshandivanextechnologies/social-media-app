import React, { useState } from 'react';
import {
  ActivityIndicator,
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
  Moon,
  Eye,
  EyeOff,
  Globe,
  LayoutGrid,
  Lock,
  Mail,
  Smartphone,
} from 'lucide-react-native';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { setAuthSession, SessionUser } from '../../services/authSession';
import AppToast from '../../components/AppToast';

interface LoginScreenProps {
  onBack?: () => void;
  onSignIn?: () => void;
  onForgotPassword?: () => void;
  onCreateAccount?: () => void;
  onBrowseAsGuest?: () => void;
  onToggleTheme?: () => void;
}

export default function LoginScreen({
  onBack,
  onSignIn,
  onForgotPassword,
  onCreateAccount,
  onBrowseAsGuest,
  onToggleTheme,
}: LoginScreenProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState<
    'identifier' | 'password' | null
  >(null);

  const handleGoogleSignIn = async () => {
    const clientId = process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) {
      setError('Add EXPO_PUBLIC_GOOGLE_CLIENT_ID in mobile-app/.env to enable Google Sign-In.');
      return;
    }

    setError('');
    setGoogleLoading(true);
    try {
      const redirectUri =
        Platform.OS === 'web'
          ? window.location.origin
          : 'https://auth.expo.io';
      const nonce = Math.random().toString(36).substring(2);
      const authUrl =
        `https://accounts.google.com/o/oauth2/v2/auth` +
        `?client_id=${encodeURIComponent(clientId)}` +
        `&redirect_uri=${encodeURIComponent(redirectUri)}` +
        `&response_type=id_token` +
        `&scope=${encodeURIComponent('openid profile email')}` +
        `&nonce=${nonce}`;

      if (Platform.OS === 'web') {
        const popup = window.open(authUrl, 'google-signin', 'width=500,height=600');
        if (!popup) {
          setError('Popup blocked. Please allow popups for Google Sign-In.');
          return;
        }
        const timer = setInterval(async () => {
          try {
            if (popup.closed) {
              clearInterval(timer);
              setGoogleLoading(false);
              return;
            }
            const hash = popup.location.hash;
            if (hash && hash.includes('id_token=')) {
              clearInterval(timer);
              const params = new URLSearchParams(hash.replace(/^#/, ''));
              const idToken = params.get('id_token');
              popup.close();
              if (!idToken) {
                setError('Google did not return an ID token.');
                setGoogleLoading(false);
                return;
              }
              const res = await apiRequest<{
                accessToken: string;
                refreshToken: string;
                user: SessionUser;
              }>('/api/auth/google', {
                method: 'POST',
                body: JSON.stringify({ idToken }),
              });
              if (res.data) {
                setAuthSession({
                  accessToken: res.data.accessToken,
                  refreshToken: res.data.refreshToken,
                  email: res.data.user.email,
                  user: res.data.user,
                });
              }
              setGoogleLoading(false);
              onSignIn?.();
            }
          } catch {
            // Cross-origin until Google redirects back to our origin
          }
        }, 400);
        return;
      }

      setError('Use Web or add expo-auth-session redirect for native Google Sign-In.');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Google Sign-In failed.'
      );
    } finally {
      if (Platform.OS !== 'web') setGoogleLoading(false);
    }
  };

  const handleLogin = async () => {
    const cleanId = identifier.trim();
    if (!cleanId) {
      setError('Please enter your email or username.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const res = await apiRequest<{
        accessToken: string;
        refreshToken: string;
        user: SessionUser;
      }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          identifier: cleanId.toLowerCase(),
          password,
        }),
      });
      if (res.data) {
        setAuthSession({
          accessToken: res.data.accessToken,
          refreshToken: res.data.refreshToken,
          email: res.data.user.email,
          user: res.data.user,
        });
      }
      onSignIn?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Sign in failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppToast
        visible={Boolean(error)}
        message={error}
        type="error"
        onDismiss={() => setError('')}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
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

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Brand Logo Box */}
          <View style={styles.logoBox}>
            <LayoutGrid color={colors.buttonText} size={22} strokeWidth={1.75} />
          </View>

          {/* Heading */}
          <View style={styles.headingGroup}>
            <Text style={styles.title}>Sign in to Kanso</Text>
            <Text style={styles.subtitle}>
              Continue to your feed, saved collections, and creator communities.
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Email or username */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email or username</Text>
              <View
                style={[
                  styles.inputBox,
                  focusedField === 'identifier' && styles.inputBoxFocused,
                ]}
              >
                <Mail color={colors.textSecondary} size={18} strokeWidth={1.75} />
                <TextInput
                  style={styles.inputInner}
                  placeholder="alex@kanso.social"
                  placeholderTextColor="#6B7280"
                  value={identifier}
                  onChangeText={setIdentifier}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  onFocus={() => setFocusedField('identifier')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Password</Text>
                <TouchableOpacity
                  onPress={onForgotPassword}
                  activeOpacity={0.7}
                >
                  <Text style={styles.forgotLink}>Forgot password?</Text>
                </TouchableOpacity>
              </View>

              <View
                style={[
                  styles.inputBox,
                  focusedField === 'password' && styles.inputBoxFocused,
                ]}
              >
                <Lock color={colors.textSecondary} size={18} strokeWidth={1.75} />
                <TextInput
                  style={styles.inputInner}
                  placeholder="Enter your password"
                  placeholderTextColor="#6B7280"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.eyeButton}
                  accessibilityLabel="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff color={colors.textSecondary} size={18} />
                  ) : (
                    <Eye color={colors.textSecondary} size={18} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Primary Sign in Button */}
            <TouchableOpacity
              style={[styles.signInButton, loading && { opacity: 0.7 }]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color={colors.buttonText} size="small" />
              ) : (
                <Text style={styles.signInText}>Sign in</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Buttons */}
          <View style={styles.socialRow}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => setError('Apple Sign-In is coming soon.')}
              activeOpacity={0.8}
            >
              <Smartphone color={colors.textPrimary} size={16} strokeWidth={1.75} />
              <Text style={styles.socialText}>Apple</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.socialButton, googleLoading && { opacity: 0.7 }]}
              onPress={handleGoogleSignIn}
              disabled={googleLoading}
              activeOpacity={0.8}
            >
              {googleLoading ? (
                <ActivityIndicator color={colors.textPrimary} size="small" />
              ) : (
                <>
                  <Globe color={colors.textPrimary} size={16} strokeWidth={1.75} />
                  <Text style={styles.socialText}>Google</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>New to Kanso? </Text>
            <TouchableOpacity onPress={onCreateAccount} activeOpacity={0.7}>
              <Text style={styles.footerLink}>Create account</Text>
            </TouchableOpacity>
          </View>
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
    marginBottom: spacing.md,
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  logoBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  headingGroup: {
    gap: spacing.xs,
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
  form: {
    gap: spacing.md,
  },
  fieldGroup: {
    gap: spacing.sm,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  forgotLink: {
    ...typography.caption,
    color: colors.primary,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    ...shadows.input,
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  inputInner: {
    flex: 1,
    paddingVertical: 12,
    ...typography.body,
    color: colors.textPrimary,
  },
  eyeButton: {
    paddingVertical: 8,
  },
  signInButton: {
    backgroundColor: colors.primary,
    minHeight: 46,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xs,
  },
  signInText: {
    ...typography.button,
    color: colors.buttonText,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginVertical: spacing.xs,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  socialRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    minHeight: 44,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
  },
  socialText: {
    ...typography.button,
    color: colors.textPrimary,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
    alignItems: 'center',
    gap: spacing.sm,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  footerLink: {
    ...typography.caption,
    color: colors.primary,
  },
  guestText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
