import React, { useState } from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Bookmark, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

type FilterChip = 'all' | 'travel' | 'coffee' | 'design';

const SAVED_REELS = [
  {
    id: '1',
    title: 'Morning walk in Gion',
    handle: '@sophia.m',
    duration: '0:24',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: '2',
    title: 'V60 bloom ritual',
    handle: '@daniel.brew',
    duration: '0:18',
    image: require('../../../assets/onboarding_03.png'),
  },
  {
    id: '3',
    title: 'Sunlit oak studio tour',
    handle: '@olivia.arch',
    duration: '0:32',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: '4',
    title: '5AM coastal ridge 10K',
    handle: '@alex.runs',
    duration: '0:45',
    image: require('../../../assets/feed_01.png'),
  },
];

interface SavedReelsScreenProps {
  onBack?: () => void;
  onOpenReel?: () => void;
  onToggleTheme?: () => void;
}

export default function SavedReelsScreen({
  onBack,
  onOpenReel,
  onToggleTheme,
}: SavedReelsScreenProps) {
  const [activeChip, setActiveChip] = useState<FilterChip>('all');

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
          <Text style={styles.headerTitle}>Saved Reels</Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>18 saved</Text>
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
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {[
            { id: 'all' as FilterChip, label: 'All Reels' },
            { id: 'travel' as FilterChip, label: 'Travel' },
            { id: 'coffee' as FilterChip, label: 'Coffee' },
            { id: 'design' as FilterChip, label: 'Design' },
          ].map((chip) => {
            const isActive = activeChip === chip.id;
            return (
              <TouchableOpacity
                key={chip.id}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveChip(chip.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 2-Column Grid */}
        <View style={styles.grid}>
          {SAVED_REELS.map((reel) => (
            <TouchableOpacity
              key={reel.id}
              style={styles.cardWrap}
              onPress={onOpenReel}
              activeOpacity={0.88}
            >
              <ImageBackground
                source={reel.image}
                style={styles.card}
                imageStyle={styles.cardImage}
                resizeMode="cover"
              >
                <View style={styles.overlay}>
                  <View style={styles.topRow}>
                    <Bookmark
                      color="#FFFFFF"
                      size={16}
                      strokeWidth={2}
                      fill="#FFFFFF"
                    />
                  </View>

                  <View>
                    <Text style={styles.reelTitle} numberOfLines={2}>
                      {reel.title}
                    </Text>
                    <View style={styles.metaRow}>
                      <Text style={styles.reelHandle}>{reel.handle}</Text>
                      <Text style={styles.reelDuration}>{reel.duration}</Text>
                    </View>
                  </View>
                </View>
              </ImageBackground>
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  countPill: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F5C52',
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
    marginBottom: 16,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  cardWrap: {
    width: '48.4%',
  },
  card: {
    aspectRatio: 0.68,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardImage: {
    borderRadius: 16,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 14, 12, 0.24)',
    justifyContent: 'space-between',
    padding: 10,
  },
  topRow: {
    alignItems: 'flex-end',
  },
  reelTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reelHandle: {
    fontSize: 10.5,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  reelDuration: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
