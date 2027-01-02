import React, { useEffect, useMemo, useState } from 'react';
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
import { ArrowLeft, Contrast, Heart, User } from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

type FilterTab = 'all' | 'posts' | 'reels' | 'comments';

interface LikeItem {
  id: string;
  postId: string;
  section: 'today' | 'week';
  category: Exclude<FilterTab, 'all'>;
  actorId: string;
  actor: string;
  text: string;
  time: string;
  avatarUrl: string | null;
  thumbUri: string | null;
  thumbIsVideo: boolean;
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
  const d = Math.floor(h / 24);
  return `${d}d`;
}

interface LikesNotificationsScreenProps {
  onBack?: () => void;
  onOpenProfile?: (userId?: string) => void;
  onOpenPost?: (postId?: string) => void;
  onToggleTheme?: () => void;
}

export default function LikesNotificationsScreen({
  onBack,
  onOpenProfile,
  onOpenPost,
  onToggleTheme,
}: LikesNotificationsScreenProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [items, setItems] = useState<LikeItem[]>([]);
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
            kind?: 'post' | 'comment';
            postId: string;
            postType: string;
            commentText?: string | null;
            imageUrl: string;
            createdAt: string;
            actor: {
              id: string;
              username: string;
              avatarUrl: string | null;
            };
          }>;
        }>(`/api/posts/likes-notifications?email=${encodeURIComponent(email)}`);
        if (!active) return;
        const mapped: LikeItem[] = (res.data?.items || []).map((row) => {
          let uri = row.imageUrl || '';
          if (uri.trim().startsWith('{')) {
            try {
              const parsed = JSON.parse(uri) as {
                coverUri?: string;
                mediaUri?: string;
              };
              if (parsed.coverUri) uri = parsed.coverUri;
              else if (parsed.mediaUri) uri = parsed.mediaUri;
            } catch {
              // ignore
            }
          }
          const ageHours =
            (Date.now() - new Date(row.createdAt).getTime()) / (1000 * 60 * 60);
          const isComment = row.kind === 'comment';
          const isReel = !isComment && (row.postType === 'reel' || (uri ? isVideoUri(uri) : false));
          return {
            id: row.id,
            postId: row.postId,
            section: ageHours <= 24 ? 'today' : 'week',
            category: isComment ? 'comments' : isReel ? 'reels' : 'posts',
            actorId: row.actor.id,
            actor: row.actor.username || 'user',
            text: isComment
              ? ` liked your comment${row.commentText ? `: "${row.commentText}"` : '.'}`
              : isReel
                ? ' liked your Reel.'
                : ' liked your post.',
            time: formatRelativeTime(row.createdAt),
            avatarUrl:
              row.actor.avatarUrl && !row.actor.avatarUrl.startsWith('blob:')
                ? row.actor.avatarUrl
                : null,
            thumbUri: uri && !uri.startsWith('blob:') ? uri : null,
            thumbIsVideo: uri ? isVideoUri(uri) : false,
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

  const todayItems = useMemo(
    () =>
      items.filter(
        (i) =>
          i.section === 'today' &&
          (activeFilter === 'all' || i.category === activeFilter)
      ),
    [activeFilter, items]
  );

  const weekItems = useMemo(
    () =>
      items.filter(
        (i) =>
          i.section === 'week' &&
          (activeFilter === 'all' || i.category === activeFilter)
      ),
    [activeFilter, items]
  );

  const renderRow = (item: LikeItem, index: number) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.row, index > 0 && styles.rowDivider]}
      onPress={() => onOpenPost?.(item.postId)}
      activeOpacity={0.75}
    >
      <TouchableOpacity
        style={styles.avatarWrap}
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
        <View style={styles.heartBadge}>
          <Heart color="#FFFFFF" size={9} strokeWidth={2.6} />
        </View>
      </TouchableOpacity>

      <Text style={styles.rowText}>
        <Text style={styles.bold}>{item.actor}</Text>
        {item.text}{' '}
        <Text style={styles.timeText}>{item.time}</Text>
      </Text>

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
          <View style={[styles.thumb, { overflow: 'hidden', backgroundColor: '#F6ECE6' }]}>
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
  );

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
          <Text style={styles.headerTitle}>Likes</Text>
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
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {[
            { id: 'all' as FilterTab, label: 'All Likes' },
            { id: 'posts' as FilterTab, label: 'Posts' },
            { id: 'reels' as FilterTab, label: 'Reels' },
            { id: 'comments' as FilterTab, label: 'Comments' },
          ].map((chip) => {
            const isActive = activeFilter === chip.id;
            return (
              <TouchableOpacity
                key={chip.id}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveFilter(chip.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {loading ? (
          <View style={{ paddingVertical: 56, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : todayItems.length === 0 && weekItems.length === 0 ? (
          <View style={{ paddingVertical: 56, alignItems: 'center', gap: 8 }}>
            <Heart color={colors.textSecondary} size={28} strokeWidth={1.6} />
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              No likes yet
            </Text>
          </View>
        ) : (
          <>
            {/* Today */}
            {todayItems.length > 0 && (
              <>
                <Text style={styles.sectionLabel}>TODAY</Text>
                <View style={styles.card}>
                  {todayItems.map((item, idx) => renderRow(item, idx))}
                </View>
              </>
            )}

            {/* This Week */}
            {weekItems.length > 0 && (
              <>
                <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
                  THIS WEEK
                </Text>
                <View style={styles.card}>
                  {weekItems.map((item, idx) => renderRow(item, idx))}
                </View>
              </>
            )}
          </>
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
    paddingTop: 14,
    paddingBottom: 32,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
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
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 20,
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
    paddingVertical: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  heartBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 17,
    height: 17,
    borderRadius: 999,
    backgroundColor: colors.primary,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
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
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
});
