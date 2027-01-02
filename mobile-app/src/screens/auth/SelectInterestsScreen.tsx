import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Building2,
  Camera,
  Cpu,
  Dumbbell,
  Leaf,
  Music,
  Palette,
  Plane,
  Sparkles,
  Utensils,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';

interface SelectInterestsScreenProps {
  email?: string;
  onBack?: () => void;
  onSkip?: () => void;
  onContinue?: (selected: string[]) => void;
}

interface InterestItem {
  slug: string;
  label: string;
  iconName: string;
}

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Camera,
  Building2,
  Utensils,
  Plane,
  Dumbbell,
  Cpu,
  Palette,
  Music,
  Leaf,
};

export default function SelectInterestsScreen({
  email,
  onBack,
  onSkip,
  onContinue,
}: SelectInterestsScreenProps) {
  const [interests, setInterests] = useState<InterestItem[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [fetching, setFetching] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest<{ interests: InterestItem[] }>('/api/auth/interests')
      .then((res) => {
        if (res.data?.interests) {
          setInterests(res.data.interests);
        }
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Could not load interests.');
      })
      .finally(() => setFetching(false));
  }, []);

  const toggleInterest = (slug: string) => {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleContinue = async () => {
    if (selected.length < 3) {
      setError('Please select at least 3 topics to continue.');
      return;
    }
    if (!email) {
      onContinue?.(selected);
      return;
    }

    setError('');
    setSaving(true);
    try {
      await apiRequest('/api/auth/save-interests', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          interests: selected,
        }),
      });
      onContinue?.(selected);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save interests.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header: Back + Step 3 of 5 + Skip */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>

        <Text style={styles.stepText}>Step 3 of 5</Text>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={onSkip ?? (() => onContinue?.(selected))}
          activeOpacity={0.7}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.main}>
        <View style={styles.headingGroup}>
          <Text style={styles.title}>What inspires you?</Text>
          <Text style={styles.subtitle}>
            Choose at least 3 topics to tailor your For You feed.
          </Text>
        </View>

        {/* Interest Chips */}
        {fetching ? (
          <ActivityIndicator color={colors.primary} size="large" />
        ) : (
        <View style={styles.chipsWrap}>
          {interests.map(({ slug, label, iconName }) => {
            const Icon = ICON_MAP[iconName] || Sparkles;
            const isSelected = selected.includes(slug);
            return (
              <TouchableOpacity
                key={slug}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => toggleInterest(slug)}
                activeOpacity={0.8}
              >
                <Icon
                  color={isSelected ? colors.buttonText : colors.textPrimary}
                  size={16}
                  strokeWidth={1.75}
                />
                <Text
                  style={[
                    styles.chipText,
                    isSelected && styles.chipTextSelected,
                  ]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        )}
        {error ? (
          <Text style={{ fontSize: 12, color: colors.error, textAlign: 'center', marginTop: 12 }}>
            {error}
          </Text>
        ) : null}
      </View>

      {/* Footer Button */}
      <TouchableOpacity
        style={[
          styles.continueButton,
          (selected.length < 3 || saving) && styles.continueButtonMuted,
        ]}
        onPress={handleContinue}
        disabled={saving}
        activeOpacity={0.85}
      >
        <Text style={styles.continueText}>
          Continue ({selected.length} selected)
        </Text>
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
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  chipTextSelected: {
    color: colors.buttonText,
  },
  continueButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  continueButtonMuted: {
    opacity: 0.75,
  },
  continueText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
