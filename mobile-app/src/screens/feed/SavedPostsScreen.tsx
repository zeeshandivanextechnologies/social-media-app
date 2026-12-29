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
import {
  ArrowLeft,
  Bookmark,
  FolderPlus,
  Lock,
  Moon,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface SavedPostsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
  onCreateCollection?: () => void;
}

const FILTER_CHIPS = [
  'All Saved (28)',
  'Interiors (12)',
  'Kyoto Trip (9)',
  'Coffee Craft (7)',
];

const COLLECTIONS = [
  {
    id: 'col1',
    title: 'Calm Spaces',
    count: '12 items',
    imgLeft: require('../../../assets/feed_01.png'),
    imgRight: require('../../../assets/onboarding_02.png'),
  },
  {
    id: 'col2',
    title: 'Autumn Route',
    count: '9 items',
    imgLeft: require('../../../assets/onboarding_01.png'),
    imgRight: require('../../../assets/feed_02.png'),
  },
];

const SAVED_ITEMS = [
  {
    id: 's1',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_01.jpg'),
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: 's2',
    handle: '@daniel.eats',
    avatar: require('../../../assets/user_03.jpg'),
    image: require('../../../assets/onboarding_02.png'),
  },
  {
    id: 's3',
    handle: '@alex.morgan',
    avatar: require('../../../assets/user_02.jpg'),
    image: require('../../../assets/onboarding_01.png'),
  },
  {
    id: 's4',
    handle: '@olivia.moves',
    avatar: require('../../../assets/user_04.jpg'),
    image: require('../../../assets/feed_02.png'),
  },
];

export default function SavedPostsScreen({
  onBack,
  onToggleTheme,
  onCreateCollection,
}: SavedPostsScreenProps) {
  const [activeChip, setActiveChip] = useState(FILTER_CHIPS[0]);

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
          <Text style={styles.headerTitle}>Saved Posts</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onCreateCollection}
            activeOpacity={0.7}
            accessibilityLabel="Create collection"
          >
            <FolderPlus
              color={colors.textPrimary}
              size={20}
              strokeWidth={1.75}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Collection Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeChip === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveChip(chip)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Collections Strip */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Collections</Text>
            <Text style={styles.privateText}>3 private</Text>
          </View>

          <View style={styles.collectionsRow}>
            {COLLECTIONS.map((col) => (
              <TouchableOpacity
                key={col.id}
                style={styles.collectionCard}
                activeOpacity={0.85}
              >
                <View style={styles.previewRow}>
                  <Image
                    source={col.imgLeft}
                    style={styles.previewImage}
                    resizeMode="cover"
                  />
                  <Image
                    source={col.imgRight}
                    style={styles.previewImage}
                    resizeMode="cover"
                  />
                </View>
                <View style={styles.collectionFooter}>
                  <View>
                    <Text style={styles.collectionTitle}>{col.title}</Text>
                    <Text style={styles.collectionCount}>{col.count}</Text>
                  </View>
                  <Lock color={colors.textSecondary} size={15} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Saved Items Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recently Saved</Text>
          <View style={styles.grid}>
            {SAVED_ITEMS.map((item) => (
              <View key={item.id} style={styles.gridCard}>
                <View style={styles.gridImageBox}>
                  <Image
                    source={item.image}
                    style={styles.gridImage}
                    resizeMode="cover"
                  />
                </View>
                <View style={styles.gridFooter}>
                  <View style={styles.gridAuthor}>
                    <Image
                      source={item.avatar}
                      style={styles.gridAvatar}
                      resizeMode="cover"
                    />
                    <Text style={styles.gridHandle} numberOfLines={1}>
                      {item.handle}
                    </Text>
                  </View>
                  <Bookmark
                    color={colors.primary}
                    fill={colors.primary}
                    size={16}
                  />
                </View>
              </View>
            ))}
          </View>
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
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
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  chipsRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  chip: {
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.buttonText,
  },
  section: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  privateText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  collectionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  collectionCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  previewRow: {
    flexDirection: 'row',
    height: 96,
    gap: 2,
    backgroundColor: '#F6ECE6',
  },
  previewImage: {
    flex: 1,
    height: '100%',
  },
  collectionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
  },
  collectionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  collectionCount: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  gridCard: {
    width: '48.5%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  gridImageBox: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#F6ECE6',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  gridFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
    gap: 4,
  },
  gridAuthor: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  gridAvatar: {
    width: 20,
    height: 20,
    borderRadius: radius.full,
  },
  gridHandle: {
    flex: 1,
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
});
