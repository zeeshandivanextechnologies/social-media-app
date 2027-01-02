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
  Play,
} from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';

interface DynamicSavedVideo {
  id: string;
  title: string;
  meta: string;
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

interface SavedVideosScreenProps {
  onBack?: () => void;
  onOpenVideo?: (postId?: string) => void;
  onToggleTheme?: () => void;
}

export default function SavedVideosScreen({
  onBack,
  onOpenVideo,
  onToggleTheme,
}: SavedVideosScreenProps) {
  const [videos, setVideos] = useState<DynamicSavedVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: ToastType }>({
    visible: false,
    message: '',
    type: 'info',
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        const query = email ? `?email=${encodeURIComponent(email)}` : '';
        const [res, savedRes] = await Promise.all([
          apiRequest<{
            posts: Array<{
              id: string;
              type?: string;
              caption?: string | null;
              imageUrl: string;
              imageUrls?: string[];
              likesCount?: number;
              author?: { username?: string | null; fullName?: string | null } | null;
            }>;
          }>(`/api/posts${query}`),
          email
            ? apiRequest<{ postIds: string[] }>(`/api/posts/saved${query}`).catch(
                () => ({ data: { postIds: [] as string[] } })
              )
            : Promise.resolve({ data: { postIds: [] as string[] } }),
        ]);
        if (!active) return;
        const savedSet = new Set(savedRes.data?.postIds || []);
        const list = res.data?.posts || [];
        const mapped: DynamicSavedVideo[] = [];
        for (const p of list) {
          if (!savedSet.has(p.id)) continue;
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
              title: (p.caption || 'Saved Video').trim() || 'Saved Video',
              meta: `@${p.author?.username || p.author?.fullName || 'user'} · ${p.likesCount ?? 0} likes`,
              mediaUri: uri,
              isVideo: isVid,
              likesCount: p.likesCount ?? 0,
            });
          }
        }
        setVideos(mapped);
      } catch {
        // leave empty
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const handleUnsave = async (postId: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    if (!email) {
      setToast({ visible: true, message: 'Please sign in first', type: 'error' });
      return;
    }
    const prev = videos;
    setVideos((list) => list.filter((v) => v.id !== postId));
    try {
      await apiRequest(
        `/api/posts/saved?email=${encodeURIComponent(email)}&postId=${encodeURIComponent(postId)}`,
        { method: 'DELETE' }
      );
      setToast({ visible: true, message: 'Removed from saved videos', type: 'success' });
    } catch {
      setVideos(prev);
      setToast({ visible: true, message: 'Could not unsave video', type: 'error' });
    }
  };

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
          <Text style={styles.headerTitle}>Saved Videos</Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>
              {videos.length} {videos.length === 1 ? 'video' : 'videos'}
            </Text>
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
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View style={{ paddingVertical: 48, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : videos.length === 0 ? (
          <View style={{ paddingVertical: 48, alignItems: 'center', gap: 8 }}>
            <Film color={colors.textSecondary} size={30} strokeWidth={1.6} />
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              No saved videos yet
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {videos.map((video) => (
              <TouchableOpacity
                key={video.id}
                style={styles.card}
                onPress={() => onOpenVideo?.(video.id)}
                activeOpacity={0.88}
              >
                <View style={[styles.thumbnail, { backgroundColor: '#1F1B17', overflow: 'hidden' }]}>
                  {video.isVideo && Platform.OS === 'web' ? (
                    React.createElement('video', {
                      src: video.mediaUri,
                      muted: true,
                      playsInline: true,
                      style: {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      },
                    })
                  ) : video.isVideo ? (
                    <View
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Film color="#FFFFFF" size={30} strokeWidth={1.7} />
                    </View>
                  ) : (
                    <Image
                      source={{ uri: video.mediaUri }}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                      }}
                      resizeMode="cover"
                    />
                  )}
                  <View style={styles.playCircle}>
                    <Play
                      color="#FFFFFF"
                      size={22}
                      strokeWidth={2}
                      fill="#FFFFFF"
                    />
                  </View>
                  <View style={styles.durationPill}>
                    <Text style={styles.durationText}>{video.likesCount} likes</Text>
                  </View>
                </View>

                <View style={styles.cardFooter}>
                  <View style={styles.infoCol}>
                    <Text style={styles.videoTitle} numberOfLines={1}>
                      {video.title}
                    </Text>
                    <Text style={styles.videoMeta} numberOfLines={1}>
                      {video.meta}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleUnsave(video.id)}
                    activeOpacity={0.75}
                    accessibilityLabel="Unsave video"
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Bookmark
                      color={colors.primary}
                      fill={colors.primary}
                      size={18}
                      strokeWidth={2}
                    />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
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
    gap: 8,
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
  countPill: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F5C52',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 168,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  playCircle: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: 'rgba(18, 14, 12, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 3,
  },
  durationPill: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    backgroundColor: 'rgba(18, 14, 12, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  durationText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  infoCol: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  videoMeta: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
});
