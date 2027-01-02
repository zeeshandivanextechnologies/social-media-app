import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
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
  Film,
  Music,
  Pause,
  Play,
  Video,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

interface AudioScreenProps {
  audioTitle?: string;
  artistName?: string;
  coverUri?: string | null;
  durationLabel?: string;
  onBack?: () => void;
  onUseAudio?: () => void;
  onToggleTheme?: () => void;
}

interface DynamicReelItem {
  id: string;
  mediaUri: string;
  isVideo: boolean;
  likesCount: number;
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

export default function AudioScreen({
  audioTitle = 'Original Audio',
  artistName = 'Kanso Creator',
  coverUri = null,
  durationLabel = '0:30',
  onBack,
  onUseAudio,
  onToggleTheme,
}: AudioScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [reels, setReels] = useState<DynamicReelItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        const query = email ? `?email=${encodeURIComponent(email)}` : '';
        const res = await apiRequest<{ posts: Array<{ id: string; type?: string; imageUrl: string; imageUrls?: string[]; likesCount?: number }> }>(`/api/posts${query}`);
        if (!active) return;
        const list = res.data?.posts || [];
        const mapped: DynamicReelItem[] = [];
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
          const isVid = isVideoUri(uri) || p.type === 'reel';
          if (isVid || p.type === 'reel') {
            mapped.push({
              id: p.id,
              mediaUri: uri,
              isVideo: isVideoUri(uri),
              likesCount: p.likesCount ?? 0,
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
  }, []);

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
                <Music color="#FFFFFF" size={26} strokeWidth={1.75} />
              </View>
            )}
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
                <Text style={styles.trendingText}>Audio</Text>
              </View>
              <Text style={styles.durationText}>{durationLabel}</Text>
            </View>
            <Text style={styles.audioTitle} numberOfLines={1}>
              {audioTitle}
            </Text>
            <Text style={styles.audioSubtitle} numberOfLines={1}>
              {artistName} · {reels.length} {reels.length === 1 ? 'reel' : 'reels'}
            </Text>
          </View>
        </View>

        {/* Reels Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>REELS WITH THIS SOUND</Text>
          {loading ? (
            <View style={{ paddingVertical: 40, alignItems: 'center' }}>
              <ActivityIndicator color={colors.primary} size="large" />
            </View>
          ) : reels.length === 0 ? (
            <View style={{ paddingVertical: 40, alignItems: 'center', gap: 8 }}>
              <Film color={colors.textSecondary} size={28} strokeWidth={1.6} />
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
                No reels with this audio yet
              </Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {reels.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.gridCard}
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
                  <View style={styles.viewsBadge}>
                    <Text style={styles.viewsText}>{item.likesCount}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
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
