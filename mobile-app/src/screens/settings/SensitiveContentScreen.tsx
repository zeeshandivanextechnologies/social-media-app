import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface SensitiveContentScreenProps {
  onBack?: () => void;
  onConfirm?: () => void;
}

const LEVELS = [
  {
    id: 'more',
    title: 'More',
    subtitle: 'See more potentially sensitive posts and reels',
  },
  {
    id: 'standard',
    title: 'Standard',
    badge: 'Default',
    subtitle: 'Filter out some sensitive content and graphic media',
  },
  {
    id: 'less',
    title: 'Less',
    subtitle: 'See minimal sensitive content across your feeds',
  },
] as const;

export default function SensitiveContentScreen({
  onBack,
  onConfirm,
}: SensitiveContentScreenProps) {
  const [selected, setSelected] = useState<'more' | 'standard' | 'less'>(
    'standard',
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Sensitive Content</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.description}>
          Choose how much sensitive or mature content you want to see from
          accounts you don&apos;t follow across Explore, Reels, and Search.
        </Text>

        <View style={styles.list}>
          {LEVELS.map((level) => {
            const isSelected = selected === level.id;
            return (
              <TouchableOpacity
                key={level.id}
                style={[styles.card, isSelected && styles.cardSelected]}
                activeOpacity={0.75}
                onPress={() => setSelected(level.id)}
              >
                <View style={styles.cardInfo}>
                  <View style={styles.titleRow}>
                    <Text style={styles.title}>{level.title}</Text>
                    {'badge' in level && level.badge && (
                      <View style={styles.defaultBadge}>
                        <Text style={styles.defaultText}>{level.badge}</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.subtitle}>{level.subtitle}</Text>
                </View>

                <View
                  style={[
                    styles.radioOuter,
                    isSelected && styles.radioOuterSelected,
                  ]}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.confirmBtn}
          activeOpacity={0.85}
          onPress={onConfirm ?? onBack}
        >
          <Text style={styles.confirmText}>Confirm Preference</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 24,
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  list: {
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
  },
  cardSelected: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  defaultBadge: {
    backgroundColor: '#98F5E1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  defaultText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0D5C54',
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    borderWidth: 5,
    backgroundColor: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  confirmBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
