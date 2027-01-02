import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  ScrollView,
  Share as RNShare,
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
  Film,
  Music,
  Pause,
  Play,
  Share,
  User,
  Video,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import SaveAudioScreen from './SaveAudioScreen';

interface OriginalAudioScreenProps {
  audioTitle?: string;
  creatorUsername?: string;
  coverUri?: string | null;
  durationLabel?: string;
  sourceReelId?: string;
  onBack?: () => void;
  onViewCreator?: () => void;
  onOpenReel?: () => void;
  onUseAudio?: () => void;
}

interface DynamicOriginalReel {
  id: string;
  mediaUri: string;
  isVideo: boolean;
  likesCount: number;
  isOriginal: boolean;
}

function isVideoUri(uri: string): boolean {
  const lower = uri.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.endsWith('.mp4') ||
    lower.endsWith('.mov') ||
    lower.endsWith('.webm')
  );
}

export default function OriginalAudioScreen({
  audioTitle = 'Original Audio',
  creatorUsername = 'creator',
  coverUri = null,
  durationLabel = '0:30',
  sourceReelId,
  onBack,
  onViewCreator,
  onOpenReel,
  onUseAudio,
}: OriginalAudioScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const audioKey = sourceReelId ? `original:${sourceReelId}` : `original:${creatorUsername}:${audioTitle}`;

  useEffect(() => {
    let active = true;
    const checkSaved = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        if (!email) return;
        const res = await apiRequest<{ isSaved: boolean }>(
          `/api/posts/saved-audio?email=${encodeURIComponent(email)}&audioKey=${encodeURIComponent(audioKey)}`
        );
        if (active && res.data) {
          setIsSaved(Boolean(res.data.isSaved));
        }
      } catch {
        // ignore
      }
    };
    checkSaved();
    return () => {
      active = false;
    };
  }, [audioKey]);

  const handleSavePermanent = async () => {
    setIsSaved(true);
    setShowSaveModal(false);
    try {
      const email = getAuthSession().email || getAuthSession().user?.email || '';
      if (!email) return;
      await apiRequest('/api/posts/saved-audio', {
        method: 'POST',
        body: JSON.stringify({
          email,
          audioKey,
          title: audioTitle,
          artistName: `@${creatorUsername}`,
          coverUri,
          duration: durationLabel,
        }),
      });
    } catch {
      // ignore
    }
  };

  const handleUnsavePermanent = async () => {
    setIsSaved(false);
    try {
      const email = getAuthSession().email || getAuthSession().user?.email || '';
      if (!email) return;
      await apiRequest(
        `/api/posts/saved-audio?email=${encodeURIComponent(email)}&audioKey=${encodeURIComponent(audioKey)}`,
        { method: 'DELETE' }
      );
    } catch {
      // ignore
    }
  };
  const [reels, setReels] = useState<DynamicOriginalReel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        const query = email ? `?email=${encodeURIComponent(email)}` : '';
        const res = await apiRequest<{
          posts: Array<{
            id: string;
            type?: string;
            imageUrl: string;
            imageUrls?: string[];
            likesCount?: number;
          }>;
        }>(`/api/posts${query}`);
        if (!active) return;
        const list = res.data?.posts || [];
        const mapped: DynamicOriginalReel[] = [];
        for (const p of list) {
          let uri = p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls[0] : p.imageUrl;
          if (uri && uri.trim().startsWith('{')) {
            try {
              const parsed = JSON.parse(uri) as {
                remix?: boolean;
                mediaUri?: string;
                coverUri?: string;
              };
              if (parsed.coverUri) uri = parsed.coverUri;
              else if (parsed.mediaUri) uri = parsed.mediaUri;
            } catch {
              // ignore
            }
          }
          if (!uri || uri.startsWith('blob:')) continue;
          const isVid = isVideoUri(uri);
          if (isVid || p.type === 'reel') {
            mapped.push({
              id: p.id,
              mediaUri: uri,
              isVideo: isVid,
              likesCount: p.likesCount ?? 0,
              isOriginal: sourceReelId ? p.id === sourceReelId : mapped.length === 0,
            });
          }
        }
        setReels(mapped);
      } catch {
        // leave empty on error
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [sourceReelId]);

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
            onPress={() => {
              RNShare.share({
                message: `Check out "${audioTitle}" by @${creatorUsername} on Kanso!`,
              }).catch(() => {});
            }}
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
              {coverUri ? (
                <Image
                  source={{ uri: coverUri }}
                  style={styles.coverImage}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={[
                    styles.coverImage,
                    {
                      backgroundColor: '#2A231F',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Music color="#FFFFFF" size={24} strokeWidth={1.75} />
                </View>
              )}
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
              <Text style={styles.audioTitle} numberOfLines={1}>
                {audioTitle}
              </Text>
              <Text style={styles.audioMeta} numberOfLines={1}>
                by @{creatorUsername} · {reels.length}{' '}
                {reels.length === 1 ? 'reel' : 'reels'}
              </Text>
            </View>
          </View>

          <View style={styles.heroActions}>
            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={() => {
                if (isSaved) {
                  handleUnsavePermanent();
                } else {
                  setShowSaveModal(true);
                }
              }}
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
          <Text style={styles.durationText}>{durationLabel}</Text>
        </View>

        {/* 3-Column Portrait Grid */}
        {loading ? (
          <View style={{ paddingVertical: 40, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : reels.length === 0 ? (
          <View style={{ paddingVertical: 40, alignItems: 'center', gap: 8 }}>
            <Film color={colors.textSecondary} size={28} strokeWidth={1.6} />
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              No reels using this audio yet
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {reels.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.gridItem}
                onPress={onOpenReel}
                activeOpacity={0.85}
              >
                {item.isVideo && Platform.OS === 'web' ? (
                  React.createElement('video', {
                    src: item.mediaUri,
                    muted: true,
                    playsInline: true,
                    style: {
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      backgroundColor: '#1F1B17',
                    },
                  })
                ) : item.isVideo ? (
                  <View
                    style={{
                      flex: 1,
                      backgroundColor: '#1F1B17',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Film color="#FFFFFF" size={26} strokeWidth={1.7} />
                  </View>
                ) : (
                  <Image
                    source={{ uri: item.mediaUri }}
                    style={styles.gridImage}
                    resizeMode="cover"
                  />
                )}
                {item.isOriginal && (
                  <View style={styles.origBadge}>
                    <Text style={styles.origBadgeText}>Original</Text>
                  </View>
                )}
                <View style={styles.viewsBadge}>
                  <Text style={styles.viewsText}>{item.likesCount}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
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

      <Modal
        visible={showSaveModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSaveModal(false)}
      >
        <SaveAudioScreen
          audioTitle={audioTitle}
          artistName={`@${creatorUsername}`}
          durationLabel={durationLabel}
          coverUri={coverUri}
          backgroundUri={coverUri}
          onClose={() => setShowSaveModal(false)}
          onDone={handleSavePermanent}
          onViewSaved={handleSavePermanent}
        />
      </Modal>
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
