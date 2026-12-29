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
import { ArrowLeft, ChevronRight, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

const CHIPS = ['All Formats', 'Posts', 'Reels', 'Stories'] as const;

const ITEMS = [
  {
    id: '1',
    format: 'Reel',
    formatBg: '#D9F5E3',
    formatColor: '#1E8449',
    date: 'Nov 8',
    title: 'Dawn light at Higashiyama',
    meta: '84.2K plays · 4.1K saves',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: '2',
    format: 'Carousel',
    formatBg: '#E0F2FE',
    formatColor: '#0369A1',
    date: 'Nov 4',
    title: 'Warm timber study corners',
    meta: '41.5K reach · 2.8K saves',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: '3',
    format: 'Post',
    formatBg: '#9BF0E1',
    formatColor: '#0F5C52',
    date: 'Nov 1',
    title: 'V60 morning ritual notes',
    meta: '29.8K reach · 1.9K likes',
    image: require('../../../assets/onboarding_03.png'),
  },
];

interface ContentPerformanceScreenProps {
  onBack?: () => void;
  onOpenItem?: () => void;
  onToggleTheme?: () => void;
}

export default function ContentPerformanceScreen({
  onBack,
  onOpenItem,
  onToggleTheme,
}: ContentPerformanceScreenProps) {
  const [activeChip, setActiveChip] = useState<(typeof CHIPS)[number]>('All Formats');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Content Performance</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {CHIPS.map((chip) => {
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
        </View>

        <Text style={styles.sectionTitle}>Top Performing This Month</Text>

        {/* Items List */}
        <View style={styles.list}>
          {ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={onOpenItem}
              activeOpacity={0.75}
            >
              <Image
                source={item.image}
                style={styles.thumb}
                resizeMode="cover"
              />

              <View style={styles.infoCol}>
                <View style={styles.badgeRow}>
                  <View
                    style={[
                      styles.formatBadge,
                      { backgroundColor: item.formatBg },
                    ]}
                  >
                    <Text
                      style={[styles.formatText, { color: item.formatColor }]}
                    >
                      {item.format}
                    </Text>
                  </View>
                  <Text style={styles.dateText}>{item.date}</Text>
                </View>

                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.itemMeta}>{item.meta}</Text>
              </View>

              <ChevronRight color={colors.textSecondary} size={17} />
            </TouchableOpacity>
          ))}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: '#9BF0E1',
    borderColor: '#9BF0E1',
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  list: {
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  thumb: {
    width: 58,
    height: 58,
    borderRadius: 12,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  formatBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  formatText: {
    fontSize: 10,
    fontWeight: '700',
  },
  dateText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  itemTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  itemMeta: {
    fontSize: 11,
    color: colors.textSecondary,
  },
});
