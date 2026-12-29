import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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
  Utensils,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface SelectInterestsScreenProps {
  onBack?: () => void;
  onSkip?: () => void;
  onContinue?: (selected: string[]) => void;
}

const INTERESTS = [
  { id: 'photography', label: 'Photography', Icon: Camera },
  { id: 'architecture', label: 'Architecture', Icon: Building2 },
  { id: 'culinary', label: 'Culinary', Icon: Utensils },
  { id: 'travel', label: 'Travel', Icon: Plane },
  { id: 'fitness', label: 'Fitness', Icon: Dumbbell },
  { id: 'technology', label: 'Technology', Icon: Cpu },
  { id: 'design', label: 'Design & Art', Icon: Palette },
  { id: 'music', label: 'Music', Icon: Music },
  { id: 'sustainability', label: 'Sustainability', Icon: Leaf },
];

export default function SelectInterestsScreen({
  onBack,
  onSkip,
  onContinue,
}: SelectInterestsScreenProps) {
  const [selected, setSelected] = useState<string[]>([
    'photography',
    'architecture',
    'travel',
  ]);

  const toggleInterest = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
        <View style={styles.chipsWrap}>
          {INTERESTS.map(({ id, label, Icon }) => {
            const isSelected = selected.includes(id);
            return (
              <TouchableOpacity
                key={id}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => toggleInterest(id)}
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
      </View>

      {/* Footer Button */}
      <TouchableOpacity
        style={[
          styles.continueButton,
          selected.length < 3 && styles.continueButtonMuted,
        ]}
        onPress={() => onContinue?.(selected)}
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
