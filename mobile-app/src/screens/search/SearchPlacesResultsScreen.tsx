import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  ChevronRight,
  Coffee,
  Contrast,
  Landmark,
  MapPin,
  Search,
  Trees,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CATEGORIES = ['People', 'Posts', 'Hashtags', 'Audio', 'Places'] as const;

const PLACES = [
  {
    id: '1',
    name: 'Higashiyama Ward, Kyoto',
    meta: 'Historic District · 48.2K posts',
    icon: 'pin' as const,
    featured: true,
  },
  {
    id: '2',
    name: 'Kurasu Kyoto Stand',
    meta: 'Coffee Roaster · 12.6K posts',
    icon: 'coffee' as const,
  },
  {
    id: '3',
    name: 'Arashiyama Bamboo Grove',
    meta: 'Landmark · 91.4K posts',
    icon: 'tree' as const,
  },
  {
    id: '4',
    name: 'Kyoto Ceramic Center',
    meta: 'Art & Craft · 7.9K posts',
    icon: 'landmark' as const,
  },
];

interface SearchPlacesResultsScreenProps {
  onBack?: () => void;
  onOpenPeople?: () => void;
  onOpenPosts?: () => void;
  onOpenHashtags?: () => void;
  onOpenAudio?: () => void;
  onOpenLocation?: () => void;
  onToggleTheme?: () => void;
}

export default function SearchPlacesResultsScreen({
  onBack,
  onOpenPeople,
  onOpenPosts,
  onOpenHashtags,
  onOpenAudio,
  onOpenLocation,
  onToggleTheme,
}: SearchPlacesResultsScreenProps) {
  const [query, setQuery] = useState('kyoto');
  const [isFocused, setIsFocused] = useState(false);

  const renderIcon = (icon: (typeof PLACES)[number]['icon']) => {
    switch (icon) {
      case 'coffee':
        return <Coffee color={colors.textPrimary} size={18} strokeWidth={1.9} />;
      case 'tree':
        return <Trees color={colors.textPrimary} size={18} strokeWidth={1.9} />;
      case 'landmark':
        return (
          <Landmark color={colors.textPrimary} size={18} strokeWidth={1.9} />
        );
      default:
        return <MapPin color={colors.textPrimary} size={18} strokeWidth={1.9} />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onBack}
          activeOpacity={0.7}
          accessibilityLabel="Back"
        >
          <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>

        <View
          style={[styles.searchPill, isFocused && styles.searchPillFocused]}
        >
          <Search
            color={isFocused ? colors.primary : colors.textSecondary}
            size={16}
            strokeWidth={2}
          />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search..."
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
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

      {/* Category Chips */}
      <View style={styles.chipsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CATEGORIES.map((cat) => {
            const isActive = cat === 'Places';
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => {
                  if (cat === 'People') onOpenPeople?.();
                  if (cat === 'Posts') onOpenPosts?.();
                  if (cat === 'Hashtags') onOpenHashtags?.();
                  if (cat === 'Audio') onOpenAudio?.();
                }}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Places Results</Text>
          <Text style={styles.countText}>16 locations</Text>
        </View>

        {/* Places Card */}
        <View style={styles.card}>
          {PLACES.map((place, index) => (
            <TouchableOpacity
              key={place.id}
              style={[styles.row, index > 0 && styles.rowDivider]}
              onPress={onOpenLocation}
              activeOpacity={0.75}
            >
              <View
                style={[
                  styles.iconBox,
                  place.featured && styles.iconBoxFeatured,
                ]}
              >
                {renderIcon(place.icon)}
              </View>

              <View style={styles.infoCol}>
                <Text style={styles.placeName}>{place.name}</Text>
                <Text style={styles.placeMeta}>{place.meta}</Text>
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
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: colors.background,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchPillFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
    padding: 0,
  },
  chipsWrap: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 10,
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 8,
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  countText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EFE5DF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxFeatured: {
    backgroundColor: '#9BF0E1',
  },
  infoCol: {
    flex: 1,
  },
  placeName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  placeMeta: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
});
