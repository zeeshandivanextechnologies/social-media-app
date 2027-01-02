import React, { useEffect, useState } from 'react';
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
import { ArrowLeft, CheckCircle2, Moon, XCircle } from 'lucide-react-native';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import AppToast from '../../components/AppToast';

interface CreateUsernameScreenProps {
  email?: string;
  onBack?: () => void;
  onClaim?: (username: string) => void;
  onToggleTheme?: () => void;
}

export default function CreateUsernameScreen({
  email,
  onBack,
  onClaim,
  onToggleTheme,
}: CreateUsernameScreenProps) {
  const [username, setUsername] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [availability, setAvailability] = useState<
    'idle' | 'checking' | 'available' | 'taken'
  >('idle');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!email) return;
    apiRequest<{ suggestions: string[] }>(
      `/api/auth/username-suggestions?email=${encodeURIComponent(email.trim().toLowerCase())}`
    )
      .then((res) => {
        if (res.data?.suggestions) {
          setSuggestions(res.data.suggestions);
        }
      })
      .catch(() => {});
  }, [email]);

  useEffect(() => {
    const clean = username.trim().toLowerCase();
    if (clean.length < 3) {
      setAvailability('idle');
      return;
    }

    setAvailability('checking');
    const timer = setTimeout(() => {
      apiRequest<{ available: boolean }>(
        `/api/auth/check-username?username=${encodeURIComponent(clean)}`
      )
        .then((res) => {
          setAvailability(res.data?.available ? 'available' : 'taken');
        })
        .catch(() => setAvailability('idle'));
    }, 350);

    return () => clearTimeout(timer);
  }, [username]);

  const isAvailable = availability === 'available';
  const isTaken = availability === 'taken';

  const handleClaim = async () => {
    const clean = username.trim().toLowerCase();
    if (clean.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (!email) {
      onClaim?.(clean);
      return;
    }

    setError('');
    setLoading(true);
    try {
      await apiRequest('/api/auth/claim-username', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          username: clean,
        }),
      });
      onClaim?.(clean);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not claim username.'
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
        onDismiss={() => setError('')}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header: Back + Step 1 of 5 + Theme Toggle */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>

          <Text style={styles.stepText}>Step 1 of 5</Text>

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
            <Text style={styles.title}>Pick your handle</Text>
            <Text style={styles.subtitle}>
              Your unique @username lets friends find and mention you across
              Kanso.
            </Text>
          </View>

          {/* Username Input */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Username</Text>
            <View
              style={[
                styles.inputBox,
                isAvailable && styles.inputBoxAvailable,
                isTaken && { borderColor: colors.error, borderWidth: 1.5 },
                isFocused && !isAvailable && !isTaken && styles.inputBoxFocused,
              ]}
            >
              <Text style={styles.atPrefix}>@</Text>
              <TextInput
                style={styles.inputInner}
                value={username}
                onChangeText={(val) =>
                  setUsername(val.replace(/\s+/g, '').toLowerCase())
                }
                placeholder="your.handle"
                placeholderTextColor="#6B7280"
                autoCapitalize="none"
                autoCorrect={false}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />
              {availability === 'checking' && (
                <ActivityIndicator color={colors.textSecondary} size="small" />
              )}
              {isAvailable && (
                <CheckCircle2 color="#15803D" size={20} strokeWidth={2} />
              )}
              {isTaken && (
                <XCircle color={colors.error} size={20} strokeWidth={2} />
              )}
            </View>
            {availability === 'checking' && (
              <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                Checking availability...
              </Text>
            )}
            {isAvailable && (
              <Text style={styles.availableText}>
                @{username} is available.
              </Text>
            )}
            {isTaken && (
              <Text style={{ fontSize: 12, color: colors.error }}>
                @{username} is already taken.
              </Text>
            )}
          </View>

          {/* Suggestions */}
          {suggestions.length > 0 && (
          <View style={styles.suggestionsGroup}>
            <Text style={styles.suggestionsLabel}>Suggestions</Text>
            <View style={styles.chipsWrap}>
              {suggestions.map((item) => {
                const isSelected = username === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.chip, isSelected && styles.chipSelected]}
                    onPress={() => setUsername(item)}
                    activeOpacity={0.75}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        isSelected && styles.chipTextSelected,
                      ]}
                    >
                      @{item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
          )}
        </View>

        {/* Footer Button */}
        <TouchableOpacity
          style={[
            styles.claimButton,
            (loading || isTaken || availability === 'checking') && { opacity: 0.6 },
          ]}
          onPress={handleClaim}
          disabled={loading || isTaken || availability === 'checking'}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color={colors.buttonText} size="small" />
          ) : (
            <Text style={styles.claimText}>Claim username</Text>
          )}
        </TouchableOpacity>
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
  stepText: {
    ...typography.mono,
    color: colors.textSecondary,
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
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  fieldGroup: {
    gap: spacing.xs,
  },
  label: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    ...shadows.input,
  },
  inputBoxAvailable: {
    borderColor: '#15803D',
    borderWidth: 1.5,
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  atPrefix: {
    ...typography.mono,
    fontSize: 14,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  inputInner: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  availableText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#15803D',
  },
  suggestionsGroup: {
    gap: spacing.sm,
  },
  suggestionsLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: '#FFF1EC',
  },
  chipText: {
    ...typography.mono,
    color: colors.textPrimary,
  },
  chipTextSelected: {
    color: colors.primary,
  },
  claimButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  claimText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
