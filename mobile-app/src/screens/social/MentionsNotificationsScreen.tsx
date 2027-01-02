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
import { ArrowLeft, AtSign, Contrast, User } from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

type TabKey = 'all' | 'stories' | 'comments';

interface MentionItem {
  id: string;
  postId: string;
  category: Exclude<TabKey, 'all'>;
  actorId?: string;
  actor: string;
  text: string;
  time: string;
  avatarUrl: string | null;
  thumbUri: string | null;
  thumbIsVideo: boolean;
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

function formatRelativeTime(iso?: string): string {
  if (!iso) return '';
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

interface MentionsNotificationsScreenProps {
  onBack?: () => void;
  onAddToStory?: () => void;
  onOpenProfile?: (userId?: string) => void;
  onOpenPost?: (postId?: string) => void;
  onToggleTheme?: () => void;
}

export default function MentionsNotificationsScreen({
  onBack,
  onAddToStory,
  onOpenProfile,
  onOpenPost,
  onToggleTheme,
}: MentionsNotificationsScreenProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [items, setItems] = useState<MentionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const myHandle = (getAuthSession().user?.username || 'user').toLowerCase();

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
            caption?: string | null;
            imageUrl: string;
            imageUrls?: string[];
            createdAt?: string;
            author?: {
              id?: string;
              username?: string | null;
              fullName?: string | null;
              avatarUrl?: string | null;
            } | null;
          }>;
        }>(`/api/posts${query}`);
        if (!active) return;
        const posts = res.data?.posts || [];
        const mentionNeedle = `@${myHandle}`;
        const matched: MentionItem[] = [];
        for (const p of posts) {
          const cap = (p.caption || '').toLowerCase();
          if (!cap.includes(mentionNeedle) && !cap.includes('@')) continue;
          let uri = p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls[0] : p.imageUrl;
          if (uri && uri.trim().startsWith('{')) {
            try {
              const parsed = JSON.parse(uri) as { coverUri?: string; mediaUri?: string };
              if (parsed.coverUri) uri = parsed.coverUri;
              else if (parsed.mediaUri) uri = parsed.mediaUri;
            } catch {
              // ignore
            }
          }
          const isStory = p.type === 'story';
          matched.push({
            id: p.id,
            postId: p.id,
            category: isStory ? 'stories' : 'comments',
            actorId: p.author?.id,
            actor: p.author?.username || p.author?.fullName || 'user',
            text: p.caption || `mentioned @${myHandle}`,
            time: formatRelativeTime(p.createdAt),
            avatarUrl:
              p.author?.avatarUrl && !p.author.avatarUrl.startsWith('blob:')
                ? p.author.avatarUrl
                : null,
            thumbUri: uri && !uri.startsWith('blob:') ? uri : null,
            thumbIsVideo: uri ? isVideoUri(uri) : false,
          });
        }
        setItems(matched);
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
  }, [myHandle]);

  const visibleItems = useMemo(
    () =>
      activeTab === 'all'
        ? items
        : items.filter((i) => i.category === activeTab),
    [activeTab, items]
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
          <Text style={styles.headerTitle}>Mentions &amp; Tags</Text>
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
        {/* Segmented Tabs */}
        <View style={styles.tabBar}>
          {(['all', 'stories', 'comments'] as TabKey[]).map((tab) => {
            const isActive = activeTab === tab;
            const label =
              tab === 'all'
                ? 'All'
                : tab === 'stories'
                  ? 'Stories'
                  : 'Comments';
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabItem, isActive && styles.tabItemActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.tabText, isActive && styles.tabTextActive]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Mentions List */}
        {loading ? (
          <View style={{ paddingVertical: 56, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : visibleItems.length === 0 ? (
          <View style={{ paddingVertical: 56, alignItems: 'center', gap: 8 }}>
            <AtSign color={colors.textSecondary} size={28} strokeWidth={1.6} />
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              No mentions or tags yet
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            {visibleItems.map((item, idx) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, idx > 0 && styles.rowDivider]}
                onPress={() => onOpenPost?.(item.postId)}
                activeOpacity={0.75}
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
                  <Text style={styles.rowText}>
                    <Text style={styles.bold}>{item.actor}</Text>{' '}
                    {item.text}{' '}
                    {item.time ? (
                      <Text style={styles.timeText}>{item.time}</Text>
                    ) : null}
                  </Text>
                  {item.category === 'stories' ? (
                    <TouchableOpacity
                      style={styles.storyBtn}
                      onPress={onAddToStory}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.storyBtnText}>Add to Your Story</Text>
                    </TouchableOpacity>
                  ) : null}
                </View>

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
    paddingTop: 14,
    paddingBottom: 32,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 3,
    marginBottom: 18,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabItemActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
    fontWeight: '700',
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
  mention: {
    fontWeight: '700',
    color: colors.primary,
  },
  timeText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  storyBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginTop: 8,
  },
  storyBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  thumb: {
    width: 40,
    height: 46,
    borderRadius: 8,
    marginTop: 2,
  },
});
