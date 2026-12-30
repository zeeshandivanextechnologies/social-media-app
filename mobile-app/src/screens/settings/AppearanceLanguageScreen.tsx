import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Contrast,
  Moon,
  Sun,
  SunMoon,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface AppearanceLanguageScreenProps {
  onBack?: () => void;
  onOpenLanguage?: () => void;
}

export default function AppearanceLanguageScreen({
  onBack,
  onOpenLanguage,
}: AppearanceLanguageScreenProps) {
  const [theme, setTheme] = useState<'warm' | 'espresso' | 'system'>('warm');
  const [alwaysCaptions, setAlwaysCaptions] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Appearance & Language</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* THEME */}
        <Text style={styles.sectionLabel}>THEME</Text>
        <View style={styles.themeRow}>
          <TouchableOpacity
            style={[
              styles.themeCard,
              theme === 'warm' && styles.themeCardActive,
            ]}
            onPress={() => setTheme('warm')}
            activeOpacity={0.8}
          >
            <Sun
              color={theme === 'warm' ? colors.primary : colors.textPrimary}
              size={22}
              strokeWidth={1.9}
            />
            <Text style={styles.themeLabel}>Warm Stone</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.themeCard,
              theme === 'espresso' && styles.themeCardActive,
            ]}
            onPress={() => setTheme('espresso')}
            activeOpacity={0.8}
          >
            <Moon
              color={theme === 'espresso' ? colors.primary : colors.textPrimary}
              size={22}
              strokeWidth={1.9}
            />
            <Text style={styles.themeLabel}>Espresso</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.themeCard,
              theme === 'system' && styles.themeCardActive,
            ]}
            onPress={() => setTheme('system')}
            activeOpacity={0.8}
          >
            <SunMoon
              color={theme === 'system' ? colors.primary : colors.textPrimary}
              size={22}
              strokeWidth={1.9}
            />
            <Text style={styles.themeLabel}>System</Text>
          </TouchableOpacity>
        </View>

        {/* LANGUAGE */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>LANGUAGE</Text>
        <TouchableOpacity
          style={styles.singleCard}
          onPress={onOpenLanguage}
          activeOpacity={0.75}
        >
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>App Language</Text>
            <Text style={styles.rowSubtitle}>English (United States)</Text>
          </View>
          <ChevronRight
            color={colors.textSecondary}
            size={18}
            strokeWidth={2}
          />
        </TouchableOpacity>

        {/* ACCESSIBILITY */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          ACCESSIBILITY
        </Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setAlwaysCaptions((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Always Show Captions</Text>
              <Text style={styles.rowSubtitle}>
                Auto-captions on Reels & Stories
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                alwaysCaptions && styles.checkboxSelected,
              ]}
            >
              {alwaysCaptions && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setReduceMotion((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Reduce Motion</Text>
              <Text style={styles.rowSubtitle}>
                Minimize transitions & parallax
              </Text>
            </View>
            <View
              style={[styles.checkbox, reduceMotion && styles.checkboxSelected]}
            >
              {reduceMotion && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setHighContrast((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>High Contrast Borders</Text>
              <Text style={styles.rowSubtitle}>
                Increase outline visibility
              </Text>
            </View>
            <View
              style={[styles.checkbox, highContrast && styles.checkboxSelected]}
            >
              {highContrast && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18.5,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 10,
  },
  sectionGap: {
    marginTop: 22,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  themeCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  themeCardActive: {
    backgroundColor: '#FFFFFF',
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  themeLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  singleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowInfo: {
    flex: 1,
    marginRight: 12,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});
