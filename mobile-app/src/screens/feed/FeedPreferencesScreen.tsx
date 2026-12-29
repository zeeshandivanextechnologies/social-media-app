import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Moon } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface FeedPreferencesScreenProps {
  onBack?: () => void;
  onSave?: () => void;
  onToggleTheme?: () => void;
}

export default function FeedPreferencesScreen({
  onBack,
  onSave,
  onToggleTheme,
}: FeedPreferencesScreenProps) {
  const [defaultTab, setDefaultTab] = useState<'For You' | 'Following' | 'Latest'>(
    'Following'
  );
  const [showSuggested, setShowSuggested] = useState(true);
  const [autoplayReels, setAutoplayReels] = useState(false);
  const [hideSensitive, setHideSensitive] = useState(true);
  const [chronological, setChronological] = useState(true);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Secondary Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Feed Preferences</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Default Feed Tab */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DEFAULT HOME TAB</Text>
          <View style={styles.tabTrack}>
            {(['For You', 'Following', 'Latest'] as const).map((tab) => {
              const isActive = defaultTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[styles.tab, isActive && styles.tabActive]}
                  onPress={() => setDefaultTab(tab)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[styles.tabText, isActive && styles.tabTextActive]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Toggles Card */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>CONTENT &amp; RANKING</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Suggested posts</Text>
                <Text style={styles.rowSubtitle}>
                  Show recommended posts based on your interests.
                </Text>
              </View>
              <Switch
                value={showSuggested}
                onValueChange={setShowSuggested}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={[styles.row, styles.rowDivider]}>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Strict chronological order</Text>
                <Text style={styles.rowSubtitle}>
                  Keep Following and Latest sorted newest first.
                </Text>
              </View>
              <Switch
                value={chronological}
                onValueChange={setChronological}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={[styles.row, styles.rowDivider]}>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Autoplay reels</Text>
                <Text style={styles.rowSubtitle}>
                  Automatically play short videos on Wi-Fi.
                </Text>
              </View>
              <Switch
                value={autoplayReels}
                onValueChange={setAutoplayReels}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={[styles.row, styles.rowDivider]}>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Sensitive content filter</Text>
                <Text style={styles.rowSubtitle}>
                  Blur or hide potentially sensitive media.
                </Text>
              </View>
              <Switch
                value={hideSensitive}
                onValueChange={setHideSensitive}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer Save Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={onSave ?? onBack}
          activeOpacity={0.85}
        >
          <Text style={styles.saveText}>Save preferences</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.lg,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  tabText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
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
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  saveButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  saveText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
