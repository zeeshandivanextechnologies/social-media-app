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
import { useVideoPlayer, VideoView } from 'expo-video';
import { ArrowLeft, Contrast, MessageCircle, User } from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

interface CommentNotif {
  id: string;
  postId: string;
  actorId: string;
  actor: string;
  action: string;
  quote: string;
  time: string;
  avatarUrl: string | null;
  thumbUri: string | null;
  thumbIsVideo: boolean;
  isLiked: boolean;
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

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return 'now';
  const m = Math.floor(diffSec / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  return `${Math.floor(h / 24)}d`;
}

function ThumbVideoPreview({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri, (p) => {
    p.muted = true;
    p.loop = true;
    p.pause();
  });

  return (
    <VideoView
      style={styles.thumb}
      player={player}
      contentFit="cover"
      surfaceType="textureView"
      nativeControls={false}
    />
  );
}

interface CommentsNotificationsScreenProps {
  onBack?: () => void;
  onReply?: (postId?: string) => void;
  onOpenProfile?: (userId?: string) => void;
  onOpenPost?: (postId?: string) => void;
  onToggleTheme?: () => void;
}

export default function CommentsNotificationsScreen({
  onBack,
  onReply,
  onOpenProfile,
  onOpenPost,
  onToggleTheme,
}: CommentsNotificationsScreenProps) {
  const [items, setItems] = useState<CommentNotif[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        if (!email) {
          setItems([]);
          return;
        }
        const res = await apiRequest<{
          items: Array<{
            id: string;
            postId: string;
            postType: string;
            text: string;
            imageUrl: string;
            createdAt: string;
            isLiked: boolean;
            actor: { id: string; username: string; avatarUrl: string | null };
          }>;
        }>(`/api/posts/comments-notifications?email=${encodeURIComponent(email)}`);
        if (!active) return;
        const mapped: CommentNotif[] = (res.data?.items || []).map((row) => {
          let uri = row.imageUrl || '';
          if (uri.trim().startsWith('{')) {
            try {
              const parsed = JSON.parse(uri) as { coverUri?: string; mediaUri?: string };
              if (parsed.coverUri) uri = parsed.coverUri;
              else if (parsed.mediaUri) uri = parsed.mediaUri;
            } catch {
              // ignore
            }
          }
          const isReel = row.postType === 'reel' || (uri ? isVideoUri(uri) : false);
          return {
            id: row.id,
            postId: row.postId,
            actorId: row.actor.id,
            actor: row.actor.username || 'user',
            action: isReel ? 'commented on your Reel:' : 'commented on your post:',
            quote: `"${row.text}"`,
            time: formatRelativeTime(row.createdAt),
            avatarUrl:
              row.actor.avatarUrl && !row.actor.avatarUrl.startsWith('blob:')
                ? row.actor.avatarUrl
                : null,
            thumbUri: uri && !uri.startsWith('blob:') ? uri : null,
            thumbIsVideo: uri ? isVideoUri(uri) : false,
            isLiked: Boolean(row.isLiked),
          };
        });
        setItems(mapped);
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

  const toggleLike = async (commentId: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    setItems((prev) =>
      prev.map((item) =>
        item.id === commentId ? { ...item, isLiked: !item.isLiked } : item
      )
    );
    if (!email) return;
    try {
      await apiRequest(`/api/posts/comments/${commentId}/like`, {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    } catch {
      setItems((prev) =>
        prev.map((item) =>
          item.id === commentId ? { ...item, isLiked: !item.isLiked } : item
        )
      );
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
          <Text style={styles.headerTitle}>Comments</Text>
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

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>RECENT COMMENTS</Text>

        {loading ? (
          <View style={{ paddingVertical: 56, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : items.length === 0 ? (
          <View style={{ paddingVertical: 56, alignItems: 'center', gap: 8 }}>
            <MessageCircle color={colors.textSecondary} size={28} strokeWidth={1.6} />
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              No comments yet
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            {items.map((item, index) => (
              <View
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
              >
                <TouchableOpacity
                  onPress={() => onOpenProfile?.(item.actorId)}
                  activeOpacity={0.8}
                >
                  {item.avatarUrl ? (
                    <Image
                      source={{ uri: item.avatarUrl }}
                      style={styles.avatar}
                      resizeMode="cover"
                    />
                  ) : (
                    <View
                      style={[
                        styles.avatar,
                        {
                          backgroundColor: '#2A231F',
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                      ]}
                    >
                      <User color="#FFFFFF" size={18} strokeWidth={2} />
                    </View>
                  )}
                </TouchableOpacity>

                <View style={styles.bodyCol}>
                  <TouchableOpacity
                    onPress={() => onOpenPost?.(item.postId)}
                    activeOpacity={0.75}
                  >
                    <Text style={styles.rowText}>
                      <Text style={styles.bold}>{item.actor}</Text>{' '}
                      {item.action} {item.quote}{' '}
                      <Text style={styles.timeText}>{item.time}</Text>
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.actionsRow}>
                    <TouchableOpacity
                      onPress={() => onReply?.(item.postId)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.replyText}>Reply</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => toggleLike(item.id)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.likeText,
                          item.isLiked && styles.likeTextActive,
                        ]}
                      >
                        {item.isLiked ? 'Liked' : 'Like'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => onOpenPost?.(item.postId)}
                  activeOpacity={0.85}
                >
                  {item.thumbUri ? (
                    item.thumbIsVideo && Platform.OS === 'web' ? (
                      React.createElement('video', {
                        src: item.thumbUri,
                        muted: true,
                        playsInline: true,
                        style: {
                          width: 44,
                          height: 44,
                          borderRadius: 8,
                          objectFit: 'cover',
                          backgroundColor: '#F6ECE6',
                        },
                      })
                    ) : item.thumbIsVideo ? (
                      <View
                        style={[
                          styles.thumb,
                          { overflow: 'hidden', backgroundColor: '#F6ECE6' },
                        ]}
                      >
                        <ThumbVideoPreview uri={item.thumbUri} />
                      </View>
                    ) : (
                      <Image
                        source={{ uri: item.thumbUri }}
                        style={styles.thumb}
                        resizeMode="cover"
                      />
                    )
                  ) : (
                    <View style={[styles.thumb, { backgroundColor: '#F6ECE6' }]} />
                  )}
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 32,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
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
    alignItems: 'flex-start',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
    marginTop: 2,
  },
  bodyCol: {
    flex: 1,
  },
  rowText: {
    fontSize: 12.5,
    color: colors.textPrimary,
    lineHeight: 17,
  },
  bold: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  timeText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  replyText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  likeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  likeTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginTop: 2,
  },
});
