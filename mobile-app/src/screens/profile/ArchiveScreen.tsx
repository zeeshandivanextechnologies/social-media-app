import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface ArchiveScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

const ARCHIVE_STORIES = [
  {
    id: '1',
    date: '24 Dec',
    image: require('../../../assets/onboarding_01.png'),
  },
  {
    id: '2',
    date: '21 Dec',
    image: require('../../../assets/onboarding_02.png'),
  },
  {
    id: '3',
    date: '18 Dec',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: '4',
    date: '14 Dec',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: '5',
    date: '10 Dec',
    image: require('../../../assets/onboarding_01.png'),
  },
  {
    id: '6',
    date: '05 Dec',
    image: require('../../../assets/onboarding_02.png'),
  },
];

const TABS = ['Stories', 'Posts', 'Highlights'] as const;

export default function ArchiveScreen({
  onBack,
  onToggleTheme,
}: ArchiveScreenProps) {
  const [activeTab, setActiveTab] =
    useState<(typeof TABS)[number]>('Stories');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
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
          <Text style={styles.headerTitle}>Archive</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Segmented Tabs */}
        <View style={styles.tabTrack}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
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

        {/* 3-Column Archive Grid */}
        <View style={styles.grid}>
          {ARCHIVE_STORIES.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridCard}
              activeOpacity={0.85}
            >
              <Image
                source={item.image}
                style={styles.gridImage}
                resizeMode="cover"
              />
              <View style={styles.dateBadge}>
                <Text style={styles.dateText}>{item.date}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
    fontWeight: '700',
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
    gap: spacing.md,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  gridCard: {
    width: '32.1%',
    aspectRatio: 0.62,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  dateBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  dateText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.buttonText,
  },
});
