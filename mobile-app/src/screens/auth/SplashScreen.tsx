import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Moon } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface SplashScreenProps {
  onFinish?: () => void;
  onToggleTheme?: () => void;
}

export default function SplashScreen({ onFinish, onToggleTheme }: SplashScreenProps) {
  const logoScale = useRef(new Animated.Value(0.75)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textTranslateY = useRef(new Animated.Value(16)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const footerOpacity = useRef(new Animated.Value(0)).current;
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Staggered entrance animation (logo -> title/subtitle -> footer)
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 6,
          tension: 70,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textTranslateY, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(footerOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Continuous smooth spinner animation (Figma: Status - Loading Kanso)
    const spinAnim = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1100,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    spinAnim.start();

    // 3. Auto-advance after splash duration
    const timer = onFinish
      ? setTimeout(() => {
          onFinish();
        }, 2500)
      : undefined;

    return () => {
      spinAnim.stop();
      if (timer) clearTimeout(timer);
    };
  }, [footerOpacity, logoOpacity, logoScale, onFinish, spinValue, textOpacity, textTranslateY]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar: Theme Toggle */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.themeButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      {/* Main Center Brand */}
      <View style={styles.main}>
        <Animated.View
          style={[
            styles.logoBox,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <Feather color={colors.buttonText} size={32} strokeWidth={1.75} />
        </Animated.View>

        <Animated.View
          style={[
            styles.textGroup,
            {
              opacity: textOpacity,
              transform: [{ translateY: textTranslateY }],
            },
          ]}
        >
          <Text style={styles.title}>Kanso</Text>
          <Text style={styles.subtitle}>Visual stories &amp; calm conversations</Text>
        </Animated.View>
      </View>

      {/* Footer: Circular Ring Loader + Version */}
      <Animated.View style={[styles.footer, { opacity: footerOpacity }]}>
        <Animated.View
          style={[
            styles.loaderRing,
            { transform: [{ rotate: spin }] },
          ]}
          accessibilityLabel="Loading Kanso"
        />
        <Text style={styles.version}>v2.4.0</Text>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    alignItems: 'flex-end',
  },
  themeButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  main: {
    alignItems: 'center',
    gap: spacing.md,
  },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 5,
  },
  textGroup: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    ...typography.splashTitle,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  loaderRing: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.border,
    borderTopColor: colors.primary,
  },
  version: {
    ...typography.mono,
    color: colors.textSecondary,
  },
});
