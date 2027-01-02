import React, { useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Bell, Camera, Check, Mic } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';

interface AppPermissionsScreenProps {
  email?: string;
  onBack?: () => void;
  onSkip?: () => void;
  onAllow?: (permissions: Record<string, boolean>) => void;
}

const PERMISSIONS = [
  {
    id: 'camera',
    title: 'Camera & Photos',
    description: 'Shoot stories, reels, and upload posts',
    Icon: Camera,
  },
  {
    id: 'microphone',
    title: 'Microphone',
    description: 'Voice notes, calls, and live audio',
    Icon: Mic,
  },
  {
    id: 'notifications',
    title: 'Push Notifications',
    description: 'Direct messages, replies, and live alerts',
    Icon: Bell,
  },
];

export default function AppPermissionsScreen({
  email,
  onBack,
  onSkip,
  onAllow,
}: AppPermissionsScreenProps) {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    camera: false,
    microphone: false,
    notifications: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const togglePermission = (id: string) => {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAllow = async () => {
    if (!email) {
      onAllow?.(enabled);
      return;
    }

    setError('');
    setLoading(true);
    try {
      await apiRequest('/api/auth/save-permissions', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          camera: Boolean(enabled.camera),
          microphone: Boolean(enabled.microphone),
          notifications: Boolean(enabled.notifications),
        }),
      });
      onAllow?.(enabled);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not save permissions.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header: Back + Step 5 of 5 + Skip */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>

        <Text style={styles.stepText}>Step 5 of 5</Text>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={onSkip ?? (() => onAllow?.(enabled))}
          activeOpacity={0.7}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.main}>
        <View style={styles.headingGroup}>
          <Text style={styles.title}>App permissions</Text>
          <Text style={styles.subtitle}>
            Allow access to get the full camera, story, and messaging
            experience.
          </Text>
        </View>

        {/* Permissions Card */}
        <View style={styles.card}>
          {PERMISSIONS.map(({ id, title, description, Icon }, index) => {
            const isChecked = enabled[id];
            return (
              <TouchableOpacity
                key={id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={() => togglePermission(id)}
                activeOpacity={0.75}
              >
                <View style={styles.rowLeft}>
                  <Icon
                    color={colors.textPrimary}
                    size={22}
                    strokeWidth={1.75}
                  />
                  <View style={styles.textGroup}>
                    <Text style={styles.rowTitle}>{title}</Text>
                    <Text style={styles.rowDescription}>{description}</Text>
                  </View>
                </View>

                <View
                  style={[styles.checkbox, isChecked && styles.checkboxChecked]}
                >
                  {isChecked && (
                    <Check
                      color={colors.buttonText}
                      size={12}
                      strokeWidth={2.5}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {error ? (
        <Text style={{ fontSize: 12, color: colors.error, textAlign: 'center', marginBottom: 8 }}>
          {error}
        </Text>
      ) : null}

      {/* Footer Button */}
      <TouchableOpacity
        style={[styles.allowButton, loading && { opacity: 0.7 }]}
        onPress={handleAllow}
        disabled={loading}
        activeOpacity={0.85}
      >
        {loading ? (
          <ActivityIndicator color={colors.buttonText} size="small" />
        ) : (
          <Text style={styles.allowText}>Allow &amp; enter Kanso</Text>
        )}
      </TouchableOpacity>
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
  stepText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  skipButton: {
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs,
  },
  skipText: {
    ...typography.caption,
    color: colors.textSecondary,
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
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  textGroup: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  rowDescription: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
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
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  allowButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  allowText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
