import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Film, Search } from 'lucide-react-native';
import { colors } from '../../theme';

const CATEGORIES = ['For You', 'Architecture', 'Coffee', 'Kyoto', 'Running'];

interface ExploreItem {
  id: string;
  image: any;
  category: string;
  isReel?: boolean;
}

const EXPLORE_ITEMS: ExploreItem[] = [
  { id: '1', image: require('../../../assets/feed_01.png'), category: 'Architecture' },
  { id: '2', image: require('../../../assets/onboarding_03.png'), category: 'Coffee' },
  { id: '3', image: require('../../../assets/feed_02.png'), category: 'Kyoto', isReel: true },
  { id: '4', image: require('../../../assets/feed_01.png'), category: 'Running' },
  { id: '5', image: require('../../../assets/feed_02.png'), category: 'Architecture' },
  { id: '6', image: require('../../../assets/onboarding_03.png'), category: 'Coffee' },
  { id: '7', image: require('../../../assets/feed_02.png'), category: 'Kyoto' },
  { id: '8', image: require('../../../assets/onboarding_03.png'), category: 'Coffee' },
  { id: '9', image: require('../../../assets/feed_01.png'), category: 'Running' },
];

interface ExploreSearchScreenProps {
  onBack?: () => void;
  onViewPost?: () => void;
}

export default function ExploreSearchScreen({
  onBack,
  onViewPost,
}: ExploreSearchScreenProps) {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeCategory, setActiveCategory] = useState('For You');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXPLORE_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'For You' || item.category === activeCategory;
      const matchesQuery =
        !q || item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Top Search Header */}
      <View style={styles.header}>
        {onBack && (
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={2} />
          </TouchableOpacity>
        )}
        <View
          style={[
            styles.searchBox,
            isSearchFocused && styles.searchBoxFocused,
          ]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.85} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Kanso..."
            placeholderTextColor="#8F7872"
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveCategory(cat)}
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

        {/* 3-Column Photo Grid */}
        <View style={styles.grid}>
          {filteredItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridItem}
              onPress={onViewPost}
              activeOpacity={0.85}
            >
              <Image
                source={item.image}
                style={styles.gridImage}
                resizeMode="cover"
              />
              {item.isReel && (
                <View style={styles.reelBadge}>
                  <Film color="#FFFFFF" size={14} strokeWidth={2.2} />
                </View>
              )}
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
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchBox: {
    flex: 1,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  chipsRow: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 8,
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
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 4,
  },
  gridItem: {
    width: '32.4%',
    aspectRatio: 1,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: '#EAE1DC',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  reelBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.55)',
    borderRadius: 6,
    padding: 4,
  },
});
