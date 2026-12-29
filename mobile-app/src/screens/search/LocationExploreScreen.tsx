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
  ChevronRight,
  Coffee,
  Contrast,
  Crosshair,
  Landmark,
  Trees,
} from 'lucide-react-native';
import { colors } from '../../theme';

const FILTER_CHIPS = ['All Spots', 'Coffee', 'Galleries', 'Stays'];

const POPULAR_PLACES = [
  {
    id: '1',
    name: 'Kurasu Kyoto Stand',
    meta: 'Specialty Coffee · 450m away',
    posts: '3.2K posts',
    image: require('../../../assets/onboarding_03.png'),
  },
  {
    id: '2',
    name: 'Ninenzaka Stone Path',
    meta: 'Historic District · 1.1km away',
    posts: '14.8K posts',
    image: require('../../../assets/feed_02.png'),
  },
];

const RECENT_PHOTOS = [
  require('../../../assets/feed_02.png'),
  require('../../../assets/onboarding_03.png'),
  require('../../../assets/feed_01.png'),
];

interface LocationExploreScreenProps {
  onBack?: () => void;
  onOpenPost?: () => void;
}

export default function LocationExploreScreen({
  onBack,
  onOpenPost,
}: LocationExploreScreenProps) {
  const [saved, setSaved] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All Spots');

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
          <View>
            <Text style={styles.headerTitle}>Kyoto, Japan</Text>
            <Text style={styles.headerSubtitle}>Higashiyama & Nakagyo</Text>
          </View>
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
              fill={saved ? colors.primary : 'transparent'}
              size={20}
              strokeWidth={1.9}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Map Preview Card */}
        <View style={styles.mapCard}>
          <View style={styles.mapTopRow}>
            <View style={styles.mapPill}>
              <Crosshair color={colors.primary} size={13} strokeWidth={2.2} />
              <Text style={styles.mapPillText}>2.4 km radius</Text>
            </View>
            <TouchableOpacity style={styles.mapPill} activeOpacity={0.8}>
              <Text style={styles.mapPillText}>Expand Map</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.pinsRow}>
            <View style={styles.pinItem}>
              <View style={[styles.pinCircle, { backgroundColor: '#9E2F16' }]}>
                <Coffee color="#FFFFFF" size={18} strokeWidth={2} />
              </View>
              <View style={styles.pinLabelPill}>
                <Text style={styles.pinLabel}>Kurasu</Text>
              </View>
            </View>

            <View style={styles.pinItem}>
              <View
                style={[
                  styles.pinCircle,
                  styles.pinCircleLarge,
                  { backgroundColor: '#1B665D' },
                ]}
              >
                <Landmark color="#FFFFFF" size={20} strokeWidth={2} />
              </View>
              <View style={styles.pinLabelPill}>
                <Text style={styles.pinLabel}>Kiyomizu</Text>
              </View>
            </View>

            <View style={styles.pinItem}>
              <View style={[styles.pinCircle, { backgroundColor: '#1A5C7A' }]}>
                <Trees color="#FFFFFF" size={18} strokeWidth={2} />
              </View>
              <View style={styles.pinLabelPill}>
                <Text style={styles.pinLabel}>Arashiyama</Text>
              </View>
            </View>
          </View>

          <View style={styles.mapBottomRow}>
            <Text style={styles.coordsText}>35.0116° N, 135.7681° E</Text>
            <Text style={styles.spotsText}>38 spots nearby</Text>
          </View>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeFilter === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveFilter(chip)}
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

        {/* Popular Places Nearby */}
        <Text style={styles.sectionTitle}>Popular Places Nearby</Text>
        <View style={styles.placesList}>
          {POPULAR_PLACES.map((place) => (
            <TouchableOpacity
              key={place.id}
              style={styles.placeCard}
              onPress={onOpenPost}
              activeOpacity={0.8}
            >
              <Image
                source={place.image}
                style={styles.placeThumb}
                resizeMode="cover"
              />
              <View style={styles.placeInfo}>
                <Text style={styles.placeName}>{place.name}</Text>
                <Text style={styles.placeMeta}>{place.meta}</Text>
                <Text style={styles.placePosts}>{place.posts}</Text>
              </View>
              <ChevronRight
                color={colors.textSecondary}
                size={18}
                strokeWidth={2}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent from Kyoto */}
        <Text style={[styles.sectionTitle, styles.recentTitle]}>
          Recent from Kyoto
        </Text>
        <View style={styles.recentGrid}>
          {RECENT_PHOTOS.map((src, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.recentItem}
              onPress={onOpenPost}
              activeOpacity={0.85}
            >
              <Image
                source={src}
                style={styles.recentImage}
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
    height: 60,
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  mapCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  mapTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mapPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  mapPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  pinsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 22,
  },
  pinItem: {
    alignItems: 'center',
    gap: 6,
  },
  pinCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinCircleLarge: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
  pinLabelPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  pinLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  mapBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coordsText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  spotsText: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  chipsRow: {
    gap: 8,
    marginBottom: 18,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  recentTitle: {
    marginTop: 18,
  },
  placesList: {
    gap: 10,
  },
  placeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 10,
    gap: 12,
  },
  placeThumb: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  placeInfo: {
    flex: 1,
  },
  placeName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  placeMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  placePosts: {
    marginTop: 3,
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  recentGrid: {
    flexDirection: 'row',
    gap: 6,
  },
  recentItem: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  recentImage: {
    width: '100%',
    height: '100%',
  },
});
