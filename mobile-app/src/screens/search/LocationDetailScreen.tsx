import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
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
  Contrast,
  Navigation,
} from 'lucide-react-native';
import { colors } from '../../theme';

type TabKey = 'top' | 'recent' | 'reels';

const GRID_IMAGES = [
  require('../../../assets/feed_01.png'),
  require('../../../assets/onboarding_03.png'),
  require('../../../assets/feed_02.png'),
  require('../../../assets/feed_01.png'),
  require('../../../assets/feed_02.png'),
  require('../../../assets/onboarding_03.png'),
];

interface LocationDetailScreenProps {
  onBack?: () => void;
  onOpenPost?: () => void;
  onOpenMap?: () => void;
  onToggleTheme?: () => void;
}

export default function LocationDetailScreen({
  onBack,
  onOpenPost,
  onOpenMap,
  onToggleTheme,
}: LocationDetailScreenProps) {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('top');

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
          <Text style={styles.headerTitle}>Location Detail</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setSaved((prev) => !prev)}
            activeOpacity={0.7}
            accessibilityLabel="Save location"
          >
            <Bookmark
              color={saved ? colors.primary : colors.textPrimary}
              size={19}
              strokeWidth={1.85}
              fill={saved ? colors.primary : 'transparent'}
            />
          </TouchableOpacity>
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
        {/* Hero Card */}
        <View style={styles.heroCard}>
          <ImageBackground
            source={require('../../../assets/feed_01.png')}
            style={styles.heroBanner}
            resizeMode="cover"
          >
            <View style={styles.heroOverlay}>
              <View style={styles.ratingPill}>
                <Text style={styles.ratingText}>
                  4.9 ★ · Historic District
                </Text>
              </View>
              <Text style={styles.heroTitle}>Higashiyama Ward, Kyoto</Text>
            </View>
          </ImageBackground>

          <View style={styles.heroFooter}>
            <View style={styles.heroInfo}>
              <Text style={styles.locationMeta}>
                Kyoto Prefecture, Japan · 48.2K posts
              </Text>
              <Text style={styles.openText}>
                Open · Popular 07:00 – 10:00
              </Text>
            </View>

            <TouchableOpacity
              style={styles.mapBtn}
              onPress={onOpenMap}
              activeOpacity={0.85}
            >
              <Navigation color="#FFFFFF" size={13} strokeWidth={2.2} />
              <Text style={styles.mapBtnText}>Map</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tab Chips */}
        <View style={styles.chipsRow}>
          {[
            { id: 'top' as TabKey, label: 'Top Posts' },
            { id: 'recent' as TabKey, label: 'Recent' },
            { id: 'reels' as TabKey, label: 'Reels' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveTab(tab.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 3-Column Photo Grid */}
        <View style={styles.grid}>
          {GRID_IMAGES.map((img, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.gridItem}
              onPress={onOpenPost}
              activeOpacity={0.85}
            >
              <Image
                source={img}
                style={styles.gridImage}
                resizeMode="cover"
              />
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
    gap: 6,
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
    paddingTop: 16,
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  heroBanner: {
    height: 142,
    width: '100%',
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 14, 12, 0.3)',
    justifyContent: 'flex-end',
    padding: 14,
    gap: 6,
  },
  ratingPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(18, 14, 12, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  ratingText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  heroInfo: {
    flex: 1,
  },
  locationMeta: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  openText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0F766E',
  },
  mapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  mapBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: '#9BF0E1',
    borderColor: '#9BF0E1',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridItem: {
    width: '31.5%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
});
