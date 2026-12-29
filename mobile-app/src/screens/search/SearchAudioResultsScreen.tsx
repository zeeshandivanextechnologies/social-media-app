import React, { useState } from 'react';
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
import {
  ArrowLeft,
  Bookmark,
  Contrast,
  Pause,
  Play,
  Search,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CATEGORIES = ['People', 'Posts', 'Hashtags', 'Audio', 'Places'] as const;

const TRACKS = [
  {
    id: '1',
    title: 'Kyoto Rain (Ambient Lo-Fi)',
    meta: 'Kazuo Beats · 42.1K reels · 0:30',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: '2',
    title: 'Original Audio — @sophia.m',
    meta: 'Sophia Wilson · 18.9K reels · 0:24',
    image: require('../../../assets/onboarding_03.png'),
  },
  {
    id: '3',
    title: 'Arashiyama Bamboo Breeze',
    meta: 'Field Recordings · 9.4K reels · 0:18',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: '4',
    title: 'Kamogawa Dawn Acoustic',
    meta: 'Haru Studio · 5.2K reels · 0:22',
    image: require('../../../assets/feed_01.png'),
  },
];

interface SearchAudioResultsScreenProps {
  onBack?: () => void;
  onOpenPeople?: () => void;
  onOpenPosts?: () => void;
  onOpenHashtags?: () => void;
  onOpenPlaces?: () => void;
  onOpenAudio?: () => void;
  onToggleTheme?: () => void;
}

export default function SearchAudioResultsScreen({
  onBack,
  onOpenPeople,
  onOpenPosts,
  onOpenHashtags,
  onOpenPlaces,
  onOpenAudio,
  onToggleTheme,
}: SearchAudioResultsScreenProps) {
  const [query, setQuery] = useState('kyoto');
  const [isFocused, setIsFocused] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>('2');
  const [savedIds, setSavedIds] = useState<string[]>(['2']);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
            const isActive = cat === 'Audio';
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => {
                  if (cat === 'People') onOpenPeople?.();
                  if (cat === 'Posts') onOpenPosts?.();
                  if (cat === 'Hashtags') onOpenHashtags?.();
                  if (cat === 'Places') onOpenPlaces?.();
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
          <Text style={styles.sectionTitle}>Audio Results</Text>
          <Text style={styles.countText}>24 tracks</Text>
        </View>

        {/* Audio Card */}
        <View style={styles.card}>
          {TRACKS.map((track, index) => {
            const isPlaying = playingId === track.id;
            const isSaved = savedIds.includes(track.id);
            return (
              <TouchableOpacity
                key={track.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={onOpenAudio}
                activeOpacity={0.75}
              >
                <Image
                  source={track.image}
                  style={styles.cover}
                  resizeMode="cover"
                />

                <View style={styles.infoCol}>
                  <Text style={styles.trackTitle} numberOfLines={1}>
                    {track.title}
                  </Text>
                  <Text style={styles.trackMeta} numberOfLines={1}>
                    {track.meta}
                  </Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.actionCircle,
                    isPlaying && styles.playCircleActive,
                  ]}
                  onPress={() =>
                    setPlayingId((prev) => (prev === track.id ? null : track.id))
                  }
                  activeOpacity={0.8}
                >
                  {isPlaying ? (
                    <Pause color="#FFFFFF" size={14} strokeWidth={2.4} />
                  ) : (
                    <Play
                      color={colors.textPrimary}
                      size={14}
                      strokeWidth={2.2}
                    />
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.actionCircle,
                    isSaved && styles.saveCircleActive,
                  ]}
                  onPress={() => toggleSave(track.id)}
                  activeOpacity={0.8}
                >
                  <Bookmark
                    color={colors.textPrimary}
                    size={14}
                    strokeWidth={2.1}
                    fill={isSaved ? colors.textPrimary : 'transparent'}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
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
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 13,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cover: {
    width: 42,
    height: 42,
    borderRadius: 10,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  trackTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  trackMeta: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  actionCircle: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: '#EFE5DF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircleActive: {
    backgroundColor: colors.primary,
  },
  saveCircleActive: {
    backgroundColor: '#9BF0E1',
  },
});
