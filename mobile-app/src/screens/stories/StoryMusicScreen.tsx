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
import {
  AudioLines,
  Bookmark,
  Contrast,
  Pause,
  Play,
  Search,
  X,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CHIPS = ['For You', 'Trending', 'Lo-Fi', 'Acoustic', 'Jazz'];

interface TrackItem {
  id: string;
  title: string;
  artist: string;
  duration: string;
  cover: any;
}

const TRACKS: TrackItem[] = [
  {
    id: 't1',
    title: 'Kyoto Rain',
    artist: 'Ryuichi Studio',
    duration: '2:44',
    cover: require('../../../assets/feed_02.png'),
  },
  {
    id: 't2',
    title: 'Warm Espresso',
    artist: 'Nora & Tape',
    duration: '3:12',
    cover: require('../../../assets/onboarding_03.png'),
  },
  {
    id: 't3',
    title: 'Quiet Hours (Acoustic)',
    artist: 'Mina Sato',
    duration: '2:58',
    cover: require('../../../assets/feed_01.png'),
  },
  {
    id: 't4',
    title: 'First Light',
    artist: 'Kairo Beats',
    duration: '2:18',
    cover: require('../../../assets/feed_01.png'),
  },
];

const WAVE_HEIGHTS = [8, 14, 20, 12, 24, 18, 22, 14, 18, 10, 14, 8, 16, 10];

interface StoryMusicScreenProps {
  onClose?: () => void;
  onUseTrack?: (track: TrackItem) => void;
}

export default function StoryMusicScreen({
  onClose,
  onUseTrack,
}: StoryMusicScreenProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [activeChip, setActiveChip] = useState('For You');
  const [playingId, setPlayingId] = useState('t1');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TRACKS;
    return TRACKS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q),
    );
  }, [query]);

  const activeTrack = TRACKS.find((t) => t.id === playingId) ?? TRACKS[0];

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Close"
          >
            <X color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Music</Text>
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
        {/* Search Input */}
        <View
          style={[styles.searchBox, isFocused && styles.searchBoxFocused]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.85} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search songs, artists, or moods..."
            placeholderTextColor="#8F7872"
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        {/* Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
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
        </ScrollView>

        {/* Tracks List */}
        <Text style={styles.sectionLabel}>RECOMMENDED TRACKS</Text>
        <View style={styles.groupCard}>
          {filtered.map((track, idx) => {
            const isPlaying = playingId === track.id;
            const isSaved = savedIds.includes(track.id);
            const isLast = idx === filtered.length - 1;
            return (
              <TouchableOpacity
                key={track.id}
                style={[
                  styles.trackRow,
                  isPlaying && styles.trackRowActive,
                  !isLast && styles.rowBorder,
                ]}
                onPress={() => setPlayingId(track.id)}
                activeOpacity={0.8}
              >
                <Image source={track.cover} style={styles.cover} />
                <View style={styles.trackInfo}>
                  <View style={styles.titleRow}>
                    <Text
                      style={[
                        styles.trackTitle,
                        isPlaying && styles.trackTitleActive,
                      ]}
                      numberOfLines={1}
                    >
                      {track.title}
                    </Text>
                    {isPlaying && (
                      <AudioLines
                        color={colors.primary}
                        size={14}
                        strokeWidth={2.2}
                      />
                    )}
                  </View>
                  <Text style={styles.trackMeta}>
                    {track.artist} · {track.duration}
                  </Text>
                </View>

                {!isPlaying && (
                  <TouchableOpacity
                    onPress={() => toggleSave(track.id)}
                    style={styles.bookmarkBtn}
                    activeOpacity={0.7}
                  >
                    <Bookmark
                      color={isSaved ? colors.primary : colors.textSecondary}
                      fill={isSaved ? colors.primary : 'transparent'}
                      size={18}
                      strokeWidth={1.9}
                    />
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={[
                    styles.playCircle,
                    isPlaying && styles.playCircleActive,
                  ]}
                  onPress={() => setPlayingId(track.id)}
                  activeOpacity={0.85}
                >
                  {isPlaying ? (
                    <Pause color="#FFFFFF" size={16} strokeWidth={2.4} />
                  ) : (
                    <Play
                      color={colors.textPrimary}
                      size={16}
                      strokeWidth={2.2}
                    />
                  )}
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Sticky Player */}
      <View style={styles.playerBar}>
        <View style={styles.playerTop}>
          <View style={styles.playerInfo}>
            <Text style={styles.playerTitle} numberOfLines={1}>
              {activeTrack.title} — {activeTrack.artist}
            </Text>
            <Text style={styles.playerSub}>15s clip · 0:32 – 0:47</Text>
          </View>
          <TouchableOpacity
            style={styles.useBtn}
            onPress={() => onUseTrack?.(activeTrack)}
            activeOpacity={0.85}
          >
            <Text style={styles.useBtnText}>Use Track</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.waveBox}>
          {WAVE_HEIGHTS.map((h, i) => (
            <View
              key={i}
              style={[
                styles.waveBar,
                { height: h },
                i >= 9 && styles.waveBarMuted,
              ]}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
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
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18.5,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
  },
  searchBox: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    marginBottom: 12,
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
  chipsRow: {
    gap: 8,
    marginBottom: 16,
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
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  trackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 10,
  },
  trackRowActive: {
    backgroundColor: '#F5E2DA',
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  cover: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  trackInfo: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trackTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    flexShrink: 1,
  },
  trackTitleActive: {
    color: colors.primary,
  },
  trackMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  bookmarkBtn: {
    padding: 4,
  },
  playCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircleActive: {
    backgroundColor: colors.primary,
  },
  playerBar: {
    backgroundColor: '#FCF2EB',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    gap: 10,
  },
  playerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  playerInfo: {
    flex: 1,
  },
  playerTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  playerSub: {
    marginTop: 1,
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  useBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  useBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  waveBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#F3EAE5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  waveBar: {
    width: 3.5,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
  waveBarMuted: {
    backgroundColor: '#DEC8C2',
  },
});
