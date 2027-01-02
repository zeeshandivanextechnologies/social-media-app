import React, { useRef, useState } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Moon } from 'lucide-react-native';
import { colors, radius, shadows, spacing, typography } from '../../theme';

interface OnboardingScreenProps {
  onFinish?: () => void;
  onSkip?: () => void;
  onToggleTheme?: () => void;
}

const SLIDES = [
  {
    id: '1',
    eyebrow: '01 / STORIES & REELS',
    title: 'Publish crisp photography\nand vertical reels',
    description:
      'Built-in film filters, multi-track audio, 24-hour stories, and curated highlights without visual noise.',
    image: require('../../../assets/onboarding_01.png'),
  },
  {
    id: '2',
    eyebrow: '02 / CALM CONVERSATIONS',
    title: 'Thoughtful chats and\nclose-knit communities',
    description:
      'Share voice notes, polls, and editorial threads with people who care about the same craft.',
    image: require('../../../assets/onboarding_02.png'),
  },
  {
    id: '3',
    eyebrow: '03 / CURATED DISCOVERY',
    title: 'Follow creators who\ninspire your daily feed',
    description:
      'No cluttered noise—just intentional visual storytelling, saved collections, and quiet focus.',
    image: require('../../../assets/onboarding_03.png'),
  },
];

export default function OnboardingScreen({
  onFinish,
  onSkip,
  onToggleTheme,
}: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const current = SLIDES[step];

  const handleNext = () => {
    if (step < SLIDES.length - 1) {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start(() => {
        setStep((prev) => prev + 1);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }).start();
      });
    } else {
      onFinish?.();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header: Progress Dots + Theme Toggle + Skip */}
      <View style={styles.header}>
        <View style={styles.dotsRow}>
          {SLIDES.map((slide, index) => (
            <View
              key={slide.id}
              style={[
                styles.dot,
                index === step ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.themeButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Moon color={colors.textPrimary} size={18} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={onSkip ?? onFinish}
            activeOpacity={0.7}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <Animated.View style={[styles.main, { opacity: fadeAnim }]}>
        <View style={styles.imageCard}>
          <Image
            source={current.image}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        <View style={styles.textGroup}>
          <Text style={styles.eyebrow}>{current.eyebrow}</Text>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.description}>{current.description}</Text>
        </View>
      </Animated.View>

      {/* Footer: Continue Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={styles.continueText}>
            {step === SLIDES.length - 1 ? 'Get Started' : 'Continue'}
          </Text>
          <ArrowRight color={colors.buttonText} size={18} strokeWidth={2} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: radius.full,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
  dotInactive: {
    width: 8,
    backgroundColor: colors.border,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  themeButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButton: {
    paddingHorizontal: spacing.sm,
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
  imageCard: {
    width: '100%',
    aspectRatio: 4 / 5,
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textGroup: {
    gap: spacing.xs,
  },
  eyebrow: {
    ...typography.mono,
    color: colors.primary,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
  },
  footer: {
    paddingTop: spacing.md,
    width: '100%',
  },
  continueButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    ...shadows.button,
  },
  continueText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
