import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Image,
  Modal,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import {
  BadgeCheck,
  Bell,
  Bookmark,
  Feather,
  Film,
  Heart,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Search,
  Send,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import ForYouFeedScreen from './ForYouFeedScreen';
import LatestFeedScreen from './LatestFeedScreen';
import PostOptionsBottomSheet from '../../components/PostOptionsBottomSheet';
import ReelCommentsScreen from '../reels/ReelCommentsScreen';

interface ApiPost {
  id: string;
  imageUrl: string;
  imageUrls?: string[];
  likesCount?: number;
  commentsCount?: number;
  isLiked?: boolean;
  caption: string | null;
  location: string | null;
  createdAt: string;
  author: {
    id: string;
    fullName: string;
    username: string | null;
    avatarUrl: string | null;
    isVerified?: boolean;
  } | null;
}

interface PostItem {
  id: string;
  authorId?: string;
  author: string;
  handle: string;
  verified?: boolean;
  meta: string;
  avatarUrl: string | null;
  imageUrl: string;
  imageUrls: string[];
  likes: number;
  comments: number;
  caption: string;
  isLiked: boolean;
  isSaved: boolean;
}

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `${days}d`;
}

function parseRemixPayload(raw?: string): {
  originalUri: string;
  mediaUri: string;
  layout: 'side' | 'stack' | 'pip' | 'after';
} | null {
  if (!raw || !raw.trim().startsWith('{')) return null;
  try {
    const parsed = JSON.parse(raw) as {
      remix?: boolean;
      originalUri?: string;
      mediaUri?: string;
      layout?: 'side' | 'stack' | 'pip' | 'after';
    };
    if (parsed.remix && parsed.originalUri && parsed.mediaUri) {
      return {
        originalUri: parsed.originalUri,
        mediaUri: parsed.mediaUri,
        layout: parsed.layout || 'side',
      };
    }
  } catch {
    // ignore
  }
  return null;
}

function isVideoUri(uri: string): boolean {
  const lower = uri.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.endsWith('.mp4') ||
    lower.endsWith('.mov') ||
    lower.endsWith('.webm') ||
    lower.includes('/video/')
  );
}

const TABS = ['For You', 'Following', 'Latest'] as const;

interface FollowingFeedScreenProps {
  onSeeAllCreators?: () => void;
  onOpenProfile?: (userId?: string) => void;
  onOpenMessages?: () => void;
  onOpenNotifications?: () => void;
  onOpenSearch?: () => void;
  onOpenComments?: () => void;
  onOpenShare?: () => void;
}

export default function FollowingFeedScreen({
  onSeeAllCreators,
  onOpenProfile,
  onOpenMessages,
  onOpenNotifications,
  onOpenSearch,
  onOpenComments,
  onOpenShare,
}: FollowingFeedScreenProps) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Following');
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [optionsPost, setOptionsPost] = useState<PostItem | null>(null);
  const [commentsPost, setCommentsPost] = useState<PostItem | null>(null);
  const lastTapMap = useRef<Record<string, number>>({});
  const [activeHeartId, setActiveHeartId] = useState<string | null>(null);
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});
  const [unmutedMap, setUnmutedMap] = useState<Record<string, boolean>>({});
  const [frameWidth, setFrameWidth] = useState<number>(
    Math.max(280, Dimensions.get('window').width - 32)
  );
  const heartScale = useRef(new Animated.Value(0)).current;
  const heartOpacity = useRef(new Animated.Value(0)).current;

  const loadPosts = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const email = getAuthSession().email || getAuthSession().user?.email || '';
      const query = email ? `?email=${encodeURIComponent(email)}` : '';
      const res = await apiRequest<{ posts: ApiPost[] }>(`/api/posts${query}`);
      const mapped: PostItem[] = (res.data?.posts || []).map((p) => {
        const timeAgo = formatRelativeTime(p.createdAt);
        const meta = p.location ? `${p.location} · ${timeAgo}` : timeAgo;
        return {
          id: p.id,
          authorId: p.author?.id,
          author: p.author?.fullName || 'Kanso User',
          handle: p.author?.username || 'user',
          verified: Boolean(p.author?.isVerified),
          meta,
          avatarUrl:
            p.author?.avatarUrl && !p.author.avatarUrl.startsWith('blob:')
              ? p.author.avatarUrl
              : null,
          imageUrl: p.imageUrl,
          imageUrls:
            p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls : [p.imageUrl],
          likes: p.likesCount ?? 0,
          comments: p.commentsCount ?? 0,
          caption: p.caption || '',
          isLiked: Boolean(p.isLiked),
          isSaved: false,
        };
      });
      setPosts(mapped);
    } catch {
      // Keep current state on network error
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useFocusEffect(
    useCallback(() => {
      loadPosts();
    }, [loadPosts])
  );

  const triggerHeartAnimation = (id: string) => {
    setActiveHeartId(id);
    heartScale.setValue(0.3);
    heartOpacity.setValue(1);
    Animated.sequence([
      Animated.spring(heartScale, {
        toValue: 1,
        friction: 4,
        tension: 120,
        useNativeDriver: true,
      }),
      Animated.timing(heartOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleImagePress = (post: PostItem) => {
    const now = Date.now();
    const prevTap = lastTapMap.current[post.id] ?? 0;
    if (now - prevTap < 300) {
      triggerHeartAnimation(post.id);
      if (!post.isLiked) {
        toggleLike(post.id);
      }
    }
    lastTapMap.current[post.id] = now;
  };

  const toggleLike = async (id: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email;
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? Math.max(0, post.likes - 1) : post.likes + 1,
            }
          : post
      )
    );

    if (!email) return;
    try {
      const res = await apiRequest<{ isLiked: boolean; likesCount: number }>(
        `/api/posts/${id}/like`,
        {
          method: 'POST',
          body: JSON.stringify({ email }),
        }
      );
      if (res.data) {
        setPosts((prev) =>
          prev.map((post) =>
            post.id === id
              ? {
                  ...post,
                  isLiked: res.data!.isLiked,
                  likes: res.data!.likesCount,
                }
              : post
          )
        );
      }
    } catch {
      // Revert on failure
      loadPosts();
    }
  };

  const toggleSave = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, isSaved: !post.isSaved } : post
      )
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top App Header */}
      <View style={styles.topHeader}>
        <View style={styles.brandRow}>
          <View style={styles.logoBox}>
            <Feather color={colors.buttonText} size={16} strokeWidth={1.75} />
          </View>
          <Text style={styles.brandTitle}>Kanso</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
            <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenSearch}
            activeOpacity={0.7}
            accessibilityLabel="Search"
          >
            <Search color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenNotifications}
            activeOpacity={0.7}
            accessibilityLabel="Notifications"
          >
            <Bell color={colors.textPrimary} size={20} strokeWidth={1.75} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenMessages}
            activeOpacity={0.7}
          >
            <MessageCircle
              color={colors.textPrimary}
              size={20}
              strokeWidth={1.75}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Segmented Feed Tabs */}
      <View style={styles.tabsWrapper}>
        <View style={styles.tabTrack}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.tabText, isActive && styles.tabTextActive]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Feed Stream */}
      {activeTab === 'For You' ? (
        <ForYouFeedScreen
          onSeeAllCreators={onSeeAllCreators}
          onOpenComments={onOpenComments}
          onOpenProfile={onOpenProfile}
          onOpenShare={onOpenShare}
        />
      ) : activeTab === 'Latest' ? (
        <LatestFeedScreen
          onOpenComments={onOpenComments}
          onOpenProfile={onOpenProfile}
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.feedContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadPosts(true)}
              tintColor={colors.primary}
            />
          }
        >
          {loading ? (
            <View style={{ flex: 1, minHeight: 420, alignItems: 'center', justifyContent: 'center' }}>
              <ActivityIndicator color={colors.primary} size="large" />
            </View>
          ) : posts.length === 0 ? (
            <View style={styles.stateBox}>
              <Text style={styles.emptyTitle}>No posts yet</Text>
              <Text style={styles.emptySub}>
                Create a post to see it appear in your feed.
              </Text>
            </View>
          ) : (
            posts.map((post, index) => (
              <View
                key={post.id}
                style={[styles.postCard, index > 0 && styles.postDivider]}
              >
                {/* Post Header */}
                <View style={styles.postHeader}>
                  <TouchableOpacity
                    style={styles.authorRow}
                    onPress={() => onOpenProfile?.(post.authorId)}
                    activeOpacity={0.75}
                  >
                    <View style={styles.avatar}>
                      {post.avatarUrl ? (
                        <Image
                          source={{ uri: post.avatarUrl }}
                          style={styles.avatarImage}
                          resizeMode="cover"
                        />
                      ) : (
                        <View style={styles.avatarFallback}>
                          <User
                            color={colors.textSecondary}
                            size={18}
                            strokeWidth={1.8}
                          />
                        </View>
                      )}
                    </View>
                    <View>
                      <View style={styles.nameRow}>
                        <Text style={styles.authorName}>{post.author}</Text>
                        {post.verified && (
                          <BadgeCheck
                            color={colors.primary}
                            size={15}
                            strokeWidth={2}
                          />
                        )}
                      </View>
                      <Text style={styles.postMeta}>{post.meta}</Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.moreButton}
                    onPress={() => setOptionsPost(post)}
                    activeOpacity={0.7}
                  >
                    <MoreHorizontal
                      color={colors.textPrimary}
                      size={18}
                      strokeWidth={1.75}
                    />
                  </TouchableOpacity>
                </View>

                {/* Post Image / Carousel (Double-tap to Like) */}
                <View style={styles.mediaPadding}>
                  <View
                    style={styles.imageFrame}
                    onLayout={(e) => {
                      const w = e.nativeEvent.layout.width;
                      if (w > 0 && Math.abs(w - frameWidth) > 1) {
                        setFrameWidth(w);
                      }
                    }}
                  >
                    {post.imageUrls.length > 1 ? (
                      <>
                        <ScrollView
                          horizontal
                          pagingEnabled
                          showsHorizontalScrollIndicator={false}
                          onMomentumScrollEnd={(e) => {
                            const w = e.nativeEvent.layoutMeasurement.width || frameWidth || 1;
                            const idx = Math.round(e.nativeEvent.contentOffset.x / w);
                            setSlideMap((prev) => ({ ...prev, [post.id]: idx }));
                          }}
                          style={{ width: frameWidth, height: '100%' }}
                        >
                          {post.imageUrls.map((uri, i) => (
                            <Pressable
                              key={`${post.id}-img-${i}`}
                              style={{ width: frameWidth, height: '100%' }}
                              onPress={() => handleImagePress(post)}
                            >
                              {isVideoUri(uri) ? (
                                Platform.OS === 'web' ? (
                                  <View style={{ width: '100%', height: '100%' }}>
                                    {React.createElement('video', {
                                      src: uri,
                                      autoPlay: true,
                                      loop: true,
                                      playsInline: true,
                                      muted: !unmutedMap[post.id],
                                      style: {
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        backgroundColor: '#1F1B17',
                                      },
                                    })}
                                    <TouchableOpacity
                                      style={styles.muteBtn}
                                      onPress={() =>
                                        setUnmutedMap((prev) => ({
                                          ...prev,
                                          [post.id]: !prev[post.id],
                                        }))
                                      }
                                      activeOpacity={0.8}
                                    >
                                      {unmutedMap[post.id] ? (
                                        <Volume2 color="#FFFFFF" size={14} strokeWidth={2.2} />
                                      ) : (
                                        <VolumeX color="#FFFFFF" size={14} strokeWidth={2.2} />
                                      )}
                                    </TouchableOpacity>
                                  </View>
                                ) : (
                                  <View
                                    style={{
                                      flex: 1,
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      backgroundColor: '#1F1B17',
                                    }}
                                  >
                                    <Film color="#FFFFFF" size={40} strokeWidth={1.7} />
                                  </View>
                                )
                              ) : (
                                <Image
                                  source={{ uri }}
                                  style={styles.postImage}
                                  resizeMode="cover"
                                />
                              )}
                            </Pressable>
                          ))}
                        </ScrollView>
                        <View style={styles.carouselBadge}>
                          <Text style={styles.carouselBadgeText}>
                            {(slideMap[post.id] ?? 0) + 1}/{post.imageUrls.length}
                          </Text>
                        </View>
                        <View style={styles.carouselDots}>
                          {post.imageUrls.map((_, i) => {
                            const active = (slideMap[post.id] ?? 0) === i;
                            return (
                              <View
                                key={`${post.id}-dot-${i}`}
                                style={[
                                  styles.carouselDot,
                                  active && styles.carouselDotActive,
                                ]}
                              />
                            );
                          })}
                        </View>
                      </>
                    ) : (
                      <Pressable
                        style={{ width: '100%', height: '100%' }}
                        onPress={() => handleImagePress(post)}
                      >
                        {(() => {
                          const remix = parseRemixPayload(post.imageUrl);
                          if (!remix) return null;
                          const renderMedia = (u: string) =>
                            isVideoUri(u) ? (
                              Platform.OS === 'web' ? (
                                React.createElement('video', {
                                  src: u,
                                  autoPlay: true,
                                  loop: true,
                                  muted: true,
                                  playsInline: true,
                                  style: {
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    backgroundColor: '#161210',
                                  },
                                })
                              ) : (
                                <View
                                  style={{
                                    flex: 1,
                                    backgroundColor: '#161210',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <Film color="#FFFFFF" size={28} strokeWidth={1.7} />
                                </View>
                              )
                            ) : (
                              <Image
                                source={{ uri: u }}
                                style={{ width: '100%', height: '100%' }}
                                resizeMode="cover"
                              />
                            );
                          return (
                            <View
                              style={{
                                width: '100%',
                                height: '100%',
                                flexDirection: remix.layout === 'stack' ? 'column' : 'row',
                                backgroundColor: '#161210',
                              }}
                            >
                              <View style={{ flex: 1, minWidth: 0, minHeight: 0, overflow: 'hidden' }}>
                                {renderMedia(remix.originalUri)}
                              </View>
                              {remix.layout !== 'pip' ? (
                                <View
                                  style={{
                                    width: remix.layout === 'stack' ? '100%' : 2,
                                    height: remix.layout === 'stack' ? 2 : '100%',
                                    backgroundColor: '#161210',
                                  }}
                                />
                              ) : null}
                              <View
                                style={
                                  remix.layout === 'pip'
                                    ? {
                                        position: 'absolute',
                                        bottom: 12,
                                        right: 12,
                                        width: 96,
                                        height: 136,
                                        borderRadius: 10,
                                        overflow: 'hidden',
                                        borderWidth: 2,
                                        borderColor: '#FFFFFF',
                                      }
                                    : { flex: 1, minWidth: 0, minHeight: 0, overflow: 'hidden' }
                                }
                              >
                                {renderMedia(remix.mediaUri)}
                              </View>
                            </View>
                          );
                        })() || (isVideoUri(post.imageUrl) ? (
                          Platform.OS === 'web' ? (
                            <View style={{ width: '100%', height: '100%' }}>
                              {React.createElement('video', {
                                src: post.imageUrl,
                                autoPlay: true,
                                loop: true,
                                playsInline: true,
                                muted: !unmutedMap[post.id],
                                style: {
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  backgroundColor: '#1F1B17',
                                },
                              })}
                              <TouchableOpacity
                                style={styles.muteBtn}
                                onPress={() =>
                                  setUnmutedMap((prev) => ({
                                    ...prev,
                                    [post.id]: !prev[post.id],
                                  }))
                                }
                                activeOpacity={0.8}
                              >
                                {unmutedMap[post.id] ? (
                                  <Volume2 color="#FFFFFF" size={14} strokeWidth={2.2} />
                                ) : (
                                  <VolumeX color="#FFFFFF" size={14} strokeWidth={2.2} />
                                )}
                              </TouchableOpacity>
                            </View>
                          ) : (
                            <View
                              style={{
                                flex: 1,
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: '#1F1B17',
                              }}
                            >
                              <Film color="#FFFFFF" size={40} strokeWidth={1.7} />
                            </View>
                          )
                        ) : (
                          <Image
                            source={{ uri: post.imageUrl }}
                            style={styles.postImage}
                            resizeMode="cover"
                          />
                        ))}
                      </Pressable>
                    )}
                    {activeHeartId === post.id && (
                      <Animated.View
                        pointerEvents="none"
                        style={[
                          styles.heartOverlay,
                          {
                            opacity: heartOpacity,
                            transform: [{ scale: heartScale }],
                          },
                        ]}
                      >
                        <Heart
                          color={colors.buttonText}
                          fill={colors.primary}
                          size={84}
                          strokeWidth={1.5}
                        />
                      </Animated.View>
                    )}
                  </View>
                </View>

                {/* Action Row */}
                <View style={styles.actionsRow}>
                  <View style={styles.leftActions}>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => toggleLike(post.id)}
                      activeOpacity={0.7}
                    >
                      <Heart
                        color={post.isLiked ? colors.primary : colors.textPrimary}
                        fill={post.isLiked ? colors.primary : 'transparent'}
                        size={22}
                        strokeWidth={1.75}
                      />
                      <Text
                        style={[
                          styles.actionCount,
                          post.isLiked && styles.actionCountActive,
                        ]}
                      >
                        {post.likes}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => setCommentsPost(post)}
                      activeOpacity={0.7}
                    >
                      <MessageCircle
                        color={colors.textPrimary}
                        size={21}
                        strokeWidth={1.75}
                      />
                      <Text style={styles.actionCount}>{post.comments}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onOpenShare} activeOpacity={0.7}>
                      <Send
                        color={colors.textPrimary}
                        size={20}
                        strokeWidth={1.75}
                      />
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={() => toggleSave(post.id)}
                    activeOpacity={0.7}
                  >
                    <Bookmark
                      color={post.isSaved ? colors.primary : colors.textPrimary}
                      fill={post.isSaved ? colors.primary : 'transparent'}
                      size={21}
                      strokeWidth={1.75}
                    />
                  </TouchableOpacity>
                </View>

                {/* Caption */}
                {post.caption ? (
                  <View style={styles.captionBox}>
                    <Text style={styles.captionText}>
                      <Text style={styles.captionHandle}>{post.handle} </Text>
                      {post.caption}
                    </Text>
                  </View>
                ) : null}
              </View>
            ))
          )}
        </ScrollView>
      )}

      <PostOptionsBottomSheet
        visible={!!optionsPost}
        postId={optionsPost?.id}
        isSaved={optionsPost?.isSaved}
        handle={optionsPost ? `@${optionsPost.handle}` : undefined}
        onClose={() => setOptionsPost(null)}
        onSave={() => {
          if (optionsPost) toggleSave(optionsPost.id);
        }}
        onNotInterested={() => {
          if (optionsPost) {
            setPosts((prev) => prev.filter((p) => p.id !== optionsPost.id));
          }
        }}
        onShare={() => onOpenShare?.()}
      />

      <Modal
        visible={!!commentsPost}
        animationType="slide"
        transparent
        onRequestClose={() => setCommentsPost(null)}
      >
        <ReelCommentsScreen
          postId={commentsPost?.id}
          onClose={() => setCommentsPost(null)}
          onCommentAdded={(newCount) => {
            if (!commentsPost) return;
            setPosts((prev) =>
              prev.map((p) =>
                p.id === commentsPost.id ? { ...p, comments: newCount } : p
              )
            );
          }}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topHeader: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logoBox: {
    width: 28,
    height: 28,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
    letterSpacing: -0.5,
    color: colors.textPrimary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
  badge: {
    position: 'absolute',
    top: 3,
    right: 2,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.buttonText,
  },
  tabsWrapper: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  tabText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
  },
  feedContent: {
    paddingBottom: spacing.xl,
  },
  postCard: {
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  postDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#F6ECE6',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateBox: {
    paddingVertical: 56,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptySub: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  authorName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  postMeta: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  moreButton: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaPadding: {
    paddingHorizontal: spacing.md,
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#F6ECE6',
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  carouselSlide: {
    width: '100%',
    height: '100%',
  },
  carouselBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  carouselBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  carouselDots: {
    position: 'absolute',
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  carouselDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  carouselDotActive: {
    backgroundColor: '#FFFFFF',
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  muteBtn: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionCount: {
    ...typography.mono,
    fontSize: 13,
    color: colors.textPrimary,
  },
  actionCountActive: {
    color: colors.primary,
  },
  captionBox: {
    paddingHorizontal: spacing.md,
  },
  captionText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  captionHandle: {
    fontWeight: '600',
    color: colors.textPrimary,
  },
  captionTags: {
    color: colors.primary,
  },
});
