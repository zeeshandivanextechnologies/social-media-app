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
  Contrast,
  Pause,
  Play,
  Video,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface AudioScreenProps {
  onBack?: () => void;
  onUseAudio?: () => void;
  onToggleTheme?: () => void;
}

const SOUND_REELS = [
  { id: '1', views: '14.2k', image: require('../../../assets/feed_02.png') },
  {
    id: '2',
    views: '9.8k',
    image: require('../../../assets/onboarding_01.png'),
  },
  {
    id: '3',
    views: '6.4k',
    image: require('../../../assets/onboarding_02.png'),
  },
  { id: '4', views: '4.1k', image: require('../../../assets/feed_01.png') },
  {
    id: '5',
    views: '3.9k',
    image: require('../../../assets/onboarding_01.png'),
  },
  { id: '6', views: '2.7k', image: require('../../../assets/feed_02.png') },
];

export default function AudioScreen({
  onBack,
  onUseAudio,
  onToggleTheme,
}: AudioScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header */}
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
          <Text style={styles.headerTitle}>Audio</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setIsSaved((prev) => !prev)}
            activeOpacity={0.7}
            accessibilityLabel="Save audio"
          >
            <Bookmark
              color={isSaved ? colors.primary : colors.textPrimary}
              fill={isSaved ? colors.primary : 'transparent'}
              size={20}
              strokeWidth={1.75}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Audio Info Row */}
        <View style={styles.audioRow}>
          <TouchableOpacity
            style={styles.coverWrapper}
            onPress={() => setIsPlaying((prev) => !prev)}
            activeOpacity={0.85}
          >
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.coverImage}
              resizeMode="cover"
            />
            <View style={styles.playOverlay}>
              {isPlaying ? (
                <Pause color="#FFFFFF" size={18} />
              ) : (
                <Play color="#FFFFFF" fill="#FFFFFF" size={18} />
              )}
            </View>
          </TouchableOpacity>

          <View style={styles.audioMeta}>
            <View style={styles.badgeRow}>
              <View style={styles.trendingBadge}>
                <Text style={styles.trendingText}>Trending</Text>
              </View>
              <Text style={styles.durationText}>0:24</Text>
            </View>
            <Text style={styles.audioTitle}>Dawn Loop (Acoustic)</Text>
            <Text style={styles.audioSubtitle}>
              Kanso Ambient · 18.4K reels
            </Text>
          </View>
        </View>

        {/* Reels Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>REELS WITH THIS SOUND</Text>
          <View style={styles.grid}>
            {SOUND_REELS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.gridCard}
                activeOpacity={0.85}
              >
                <Image
                  source={item.image}
                  style={styles.gridImage}
                  resizeMode="cover"
                />
                <View style={styles.viewsBadge}>
                  <Text style={styles.viewsText}>{item.views}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Footer Use Audio Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.useAudioButton}
          onPress={onUseAudio}
          activeOpacity={0.85}
        >
          <Video color="#FFFFFF" size={18} strokeWidth={2} />
          <Text style={styles.useAudioText}>Use Audio</Text>
        </TouchableOpacity>
      </View>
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
    fontWeight: '700',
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
    padding: spacing.md,
    gap: spacing.lg,
  },
  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  coverWrapper: {
    width: 76,
    height: 76,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioMeta: {
    flex: 1,
    gap: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  trendingBadge: {
    backgroundColor: '#86F2E4',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  trendingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#006A61',
  },
  durationText: {
    ...typography.mono,
    fontSize: 12,
    color: colors.textSecondary,
  },
  audioTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  audioSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  gridCard: {
    width: '32.1%',
    aspectRatio: 0.62,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  viewsBadge: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  viewsText: {
    ...typography.mono,
    fontSize: 10,
    color: '#FFFFFF',
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  useAudioButton: {
    backgroundColor: colors.primary,
    minHeight: 46,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  useAudioText: {
    ...typography.button,
    color: '#FFFFFF',
  },
});
