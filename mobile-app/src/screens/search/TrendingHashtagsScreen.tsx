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
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

type FilterChip = 'all' | 'architecture' | 'coffee' | 'travel';

const RANKINGS = [
  {
    rank: '02',
    tag: '#artisancoffee',
    meta: '89.4K posts · 2.1K new',
    delta: '+24%',
    deltaBg: '#D9F5E3',
    deltaColor: '#1E8449',
    highlightRank: true,
  },
  {
    rank: '03',
    tag: '#japandiinterior',
    meta: '64.2K posts · 1.5K new',
    delta: '+19%',
    deltaBg: '#D9F5E3',
    deltaColor: '#1E8449',
  },
  {
    rank: '04',
    tag: '#morningrunclub',
    meta: '51.9K posts · 980 new',
    delta: '+14%',
    deltaBg: '#9BF0E1',
    deltaColor: '#0F5C52',
  },
  {
    rank: '05',
    tag: '#analogfilm35mm',
    meta: '43.7K posts · 740 new',
    delta: '+11%',
    deltaBg: '#9BF0E1',
    deltaColor: '#0F5C52',
  },
  {
    rank: '06',
    tag: '#wabisabiliving',
    meta: '37.1K posts · 610 new',
    delta: '+8%',
    deltaBg: '#EFE5DF',
    deltaColor: '#58413C',
  },
];

interface TrendingHashtagsScreenProps {
  onBack?: () => void;
  onOpenHashtag?: () => void;
  onToggleTheme?: () => void;
}

export default function TrendingHashtagsScreen({
  onBack,
  onOpenHashtag,
  onToggleTheme,
}: TrendingHashtagsScreenProps) {
  const [activeChip, setActiveChip] = useState<FilterChip>('all');
  const [isFollowingHero, setIsFollowingHero] = useState(false);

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
          <Text style={styles.headerTitle}>Trending Hashtags</Text>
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
          {[
            { id: 'all' as FilterChip, label: 'All Tags' },
            { id: 'architecture' as FilterChip, label: 'Architecture' },
            { id: 'coffee' as FilterChip, label: 'Coffee' },
            { id: 'travel' as FilterChip, label: 'Travel' },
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

        {/* Hero Featured Card */}
        <TouchableOpacity onPress={onOpenHashtag} activeOpacity={0.9}>
          <ImageBackground
            source={require('../../../assets/feed_01.png')}
            style={styles.heroCard}
            imageStyle={styles.heroImage}
            resizeMode="cover"
          >
            <View style={styles.heroOverlay}>
              <View style={styles.risingPill}>
                <Text style={styles.risingText}>#1 Rising Today</Text>
              </View>

              <View style={styles.heroBottom}>
                <View>
                  <Text style={styles.heroTag}>#kyotominimal</Text>
                  <Text style={styles.heroMeta}>
                    142.8K posts · +38% today
                  </Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.followBtn,
                    isFollowingHero && styles.followBtnActive,
                  ]}
                  onPress={() => setIsFollowingHero((prev) => !prev)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.followBtnText}>
                    {isFollowingHero ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Rankings Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>TOP 24H RANKINGS</Text>
          <Text style={styles.updatedText}>Updated 5m ago</Text>
        </View>

        {/* Rankings Card */}
        <View style={styles.card}>
          {RANKINGS.map((item, index) => (
            <TouchableOpacity
              key={item.rank}
              style={[styles.rankRow, index > 0 && styles.rowDivider]}
              onPress={onOpenHashtag}
              activeOpacity={0.75}
            >
              <Text
                style={[
                  styles.rankNum,
                  item.highlightRank && styles.rankNumAccent,
                ]}
              >
                {item.rank}
              </Text>

              <View style={styles.rankInfo}>
                <Text style={styles.rankTag}>{item.tag}</Text>
                <Text style={styles.rankMeta}>{item.meta}</Text>
              </View>

              <View
                style={[styles.deltaPill, { backgroundColor: item.deltaBg }]}
              >
                <Text style={[styles.deltaText, { color: item.deltaColor }]}>
                  {item.delta}
                </Text>
              </View>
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
  heroCard: {
    height: 156,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
  },
  heroImage: {
    borderRadius: 16,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(22, 16, 12, 0.34)',
    justifyContent: 'space-between',
    padding: 14,
  },
  risingPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(22, 16, 12, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  risingText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  heroTag: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  heroMeta: {
    fontSize: 11.5,
    color: 'rgba(255, 255, 255, 0.88)',
  },
  followBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  followBtnActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  followBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
  },
  updatedText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rankNum: {
    width: 24,
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  rankNumAccent: {
    color: colors.primary,
  },
  rankInfo: {
    flex: 1,
  },
  rankTag: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 1,
  },
  rankMeta: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  deltaPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  deltaText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
});
