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
  Share,
  User,
  Video,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';

const REEL_ITEMS = [
  { id: '1', views: '24.8k', original: true, image: require('../../../assets/feed_02.png') },
  { id: '2', views: '8.1k', original: false, image: require('../../../assets/onboarding_03.png') },
  { id: '3', views: '5.3k', original: false, image: require('../../../assets/feed_01.png') },
  { id: '4', views: '3.2k', original: false, image: require('../../../assets/feed_01.png') },
  { id: '5', views: '1.9k', original: false, image: require('../../../assets/feed_02.png') },
  { id: '6', views: '1.4k', original: false, image: require('../../../assets/onboarding_03.png') },
];

interface OriginalAudioScreenProps {
  onBack?: () => void;
  onViewCreator?: () => void;
  onOpenReel?: () => void;
  onUseAudio?: () => void;
}

export default function OriginalAudioScreen({
  onBack,
  onViewCreator,
  onOpenReel,
  onUseAudio,
}: OriginalAudioScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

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
          <Text style={styles.headerTitle}>Original Audio</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Share audio"
          >
            <Share color={colors.textPrimary} size={19} strokeWidth={1.9} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Audio Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <TouchableOpacity
              style={styles.coverWrap}
              onPress={() => setIsPlaying((prev) => !prev)}
              activeOpacity={0.85}
            >
              <Image
                source={require('../../../assets/user_04.jpg')}
                style={styles.coverImage}
                resizeMode="cover"
              />
              <View style={styles.playOverlay}>
                {isPlaying ? (
                  <Pause color="#FFFFFF" size={18} strokeWidth={2.4} />
                ) : (
                  <Play color="#FFFFFF" size={18} strokeWidth={2.4} />
                )}
              </View>
            </TouchableOpacity>

            <View style={styles.heroInfo}>
              <View style={styles.originalPill}>
                <Text style={styles.originalPillText}>Original Sound</Text>
              </View>
              <Text style={styles.audioTitle}>Kyoto Morning Steps</Text>
              <Text style={styles.audioMeta}>
                by @sophia.studio · 1,240 reels
              </Text>
            </View>
          </View>

          <View style={styles.heroActions}>
            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={() => setIsSaved((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Bookmark
                color={isSaved ? colors.primary : colors.textPrimary}
                fill={isSaved ? colors.primary : 'transparent'}
                size={16}
                strokeWidth={2}
              />
              <Text style={styles.outlineBtnText}>
                {isSaved ? 'Saved' : 'Save Audio'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={onViewCreator}
              activeOpacity={0.8}
            >
              <User color={colors.textPrimary} size={16} strokeWidth={2} />
              <Text style={styles.outlineBtnText}>View Creator</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>REELS USING THIS AUDIO</Text>
          <Text style={styles.durationText}>0:18</Text>
        </View>

        {/* 3-Column Portrait Grid */}
        <View style={styles.grid}>
          {REEL_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridItem}
              onPress={onOpenReel}
              activeOpacity={0.85}
            >
              <Image
                source={item.image}
                style={styles.gridImage}
                resizeMode="cover"
              />
              {item.original && (
                <View style={styles.origBadge}>
                  <Text style={styles.origBadgeText}>Original</Text>
                </View>
              )}
              <View style={styles.viewsBadge}>
                <Text style={styles.viewsText}>{item.views}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.useBtn}
          onPress={onUseAudio}
          activeOpacity={0.85}
        >
          <Video color="#FFFFFF" size={18} strokeWidth={2.2} />
          <Text style={styles.useBtnText}>Use Original Audio</Text>
        </TouchableOpacity>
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
  heroCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  coverWrap: {
    width: 68,
    height: 68,
    borderRadius: 12,
    overflow: 'hidden',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(26, 21, 18, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfo: {
    flex: 1,
  },
  originalPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#9BF3E8',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
    marginBottom: 5,
  },
  originalPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0E4E47',
  },
  audioTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  audioMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 8,
  },
  outlineBtn: {
    flex: 1,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  outlineBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  durationText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  gridItem: {
    width: '32.3%',
    aspectRatio: 0.7,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#EAE1DC',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  origBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  origBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  viewsBadge: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  viewsText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  useBtn: {
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...shadows.button,
  },
  useBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
