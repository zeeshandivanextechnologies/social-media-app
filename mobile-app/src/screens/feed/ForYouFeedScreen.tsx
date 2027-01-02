import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Bookmark,
  Film,
  Heart,
  MessageCircle,
  Send,
  User,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import ReelCommentsScreen from '../reels/ReelCommentsScreen';

interface ApiPost {
  id: string;
  imageUrl: string;
  imageUrls?: string[];
  caption: string | null;
  location: string | null;
  createdAt: string;
  likesCount?: number;
  commentsCount?: number;
  isLiked?: boolean;
  author: {
    id: string;
    fullName: string;
    username: string | null;
    avatarUrl: string | null;
    isVerified?: boolean;
  } | null;
}

interface SuggestedCreator {
  id: string;
  fullName: string;
  username: string | null;
  avatarUrl: string | null;
  isFollowing?: boolean;
}

function formatTimeAgo(iso: string): string {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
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

interface ForYouFeedScreenProps {
  onSeeAllCreators?: () => void;
  onOpenComments?: () => void;
  onOpenProfile?: (userId?: string) => void;
  onOpenShare?: () => void;
}

export default function ForYouFeedScreen({
  onSeeAllCreators,
  onOpenProfile,
  onOpenShare,
}: ForYouFeedScreenProps) {
  const [filters, setFilters] = useState<string[]>(['All For You']);
  const [activeFilter, setActiveFilter] = useState('All For You');
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<ApiPost[]>([]);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [commentsPost, setCommentsPost] = useState<ApiPost | null>(null);
  const [creators, setCreators] = useState<SuggestedCreator[]>([]);
  const [followedAuthorIds, setFollowedAuthorIds] = useState<string[]>([]);
  const lastTapMap = useRef<Record<string, number>>({});
  const [activeHeartId, setActiveHeartId] = useState<string | null>(null);
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});
  const [frameWidth, setFrameWidth] = useState<number>(
    Math.max(280, Dimensions.get('window').width)
  );
  const heartScale = useRef(new Animated.Value(0)).current;
  const heartOpacity = useRef(new Animated.Value(0)).current;

  const loadForYouData = useCallback(async () => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    const query = email ? `?email=${encodeURIComponent(email)}` : '';
    try {
      const [interestsRes, postsRes, creatorsRes] = await Promise.all([
        apiRequest<{ interests: Array<{ label: string }> }>('/api/auth/interests').catch(
          () => null
        ),
        apiRequest<{ posts: ApiPost[] }>(`/api/posts${query}`).catch(() => null),
        apiRequest<{ creators: SuggestedCreator[] }>(
          `/api/auth/suggested-creators${query}`
        ).catch(() => null),
      ]);

      if (interestsRes?.data?.interests?.length) {
        const labels = interestsRes.data.interests.map((i) => i.label);
        setFilters(['All For You', ...labels]);
      }

      if (postsRes?.data?.posts) {
        setPosts(postsRes.data.posts);
      }

      if (creatorsRes?.data?.creators) {
        setCreators(creatorsRes.data.creators);
        setFollowedAuthorIds(
          creatorsRes.data.creators
            .filter((c) => c.isFollowing)
            .map((c) => c.id)
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadForYouData();
  }, [loadForYouData]);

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

  const handleTogglePostLike = async (target: ApiPost) => {
    const email = getAuthSession().email || getAuthSession().user?.email;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === target.id
          ? {
            ...p,
            isLiked: !p.isLiked,
            likesCount: p.isLiked
              ? Math.max(0, (p.likesCount ?? 0) - 1)
              : (p.likesCount ?? 0) + 1,
          }
          : p
      )
    );
    if (!email) return;
    try {
      const res = await apiRequest<{ isLiked: boolean; likesCount: number }>(
        `/api/posts/${target.id}/like`,
        {
          method: 'POST',
          body: JSON.stringify({ email }),
        }
      );
      if (res.data) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === target.id
              ? {
                ...p,
                isLiked: res.data!.isLiked,
                likesCount: res.data!.likesCount,
              }
              : p
          )
        );
      }
    } catch {
      loadForYouData();
    }
  };

  const handleImagePress = (target: ApiPost) => {
    const now = Date.now();
    const prevTap = lastTapMap.current[target.id] ?? 0;
    if (now - prevTap < 300) {
      triggerHeartAnimation(target.id);
      if (!target.isLiked) {
        handleTogglePostLike(target);
      }
    }
    lastTapMap.current[target.id] = now;
  };

  const toggleCreatorFollow = async (targetUserId: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email;
    setCreators((prev) =>
      prev.map((c) =>
        c.id === targetUserId ? { ...c, isFollowing: !c.isFollowing } : c
      )
    );
    if (!email) return;
    try {
      const res = await apiRequest<{ isFollowing: boolean }>(
        '/api/auth/toggle-follow',
        {
          method: 'POST',
          body: JSON.stringify({ followerEmail: email, targetUserId }),
        }
      );
      if (res.data) {
        setCreators((prev) =>
          prev.map((c) =>
            c.id === targetUserId
              ? { ...c, isFollowing: res.data!.isFollowing }
              : c
          )
        );
      }
    } catch {
      loadForYouData();
    }
  };

  const visiblePosts = posts.filter((p) => {
    if (hiddenIds.includes(p.id)) return false;
    if (activeFilter === 'All For You') return true;
    const q = activeFilter.trim().toLowerCase();
    const haystack = [
      p.caption || '',
      p.location || '',
      p.author?.fullName || '',
      p.author?.username || '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Interest Filter Strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterStrip}
        style={styles.filterBorder}
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <TouchableOpacity
              key={filter}
              style={[styles.filterPill, isActive && styles.filterPillActive]}
              onPress={() => setActiveFilter(filter)}
              activeOpacity={0.8}
            >
              <Text
                style={[styles.filterText, isActive && styles.filterTextActive]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Suggested Posts Feed */}
      {loading ? (
        <View style={{ flex: 1, minHeight: 420, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : visiblePosts.length === 0 ? (
        <View style={styles.hiddenBox}>
          <Text style={styles.hiddenText}>No suggested posts right now.</Text>
        </View>
      ) : (
        visiblePosts.map((item) => {
          const authorAvatar =
            item.author?.avatarUrl && !item.author.avatarUrl.startsWith('blob:')
              ? item.author.avatarUrl
              : null;
          const isSaved = savedIds.includes(item.id);
          const isFollowing = item.author?.id
            ? followedAuthorIds.includes(item.author.id)
            : false;

          return (
            <View
              key={item.id}
              style={[
                styles.suggestedPost,
                { borderBottomWidth: 1, borderBottomColor: colors.border },
              ]}
            >
              <View style={styles.reasonRow}>
                <Text style={styles.reasonText}>Suggested for you</Text>
                <TouchableOpacity
                  onPress={() => setHiddenIds((prev) => [...prev, item.id])}
                  activeOpacity={0.7}
                >
                  <Text style={styles.hideText}>Hide</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.authorHeader}>
                <TouchableOpacity
                  style={styles.authorLeft}
                  onPress={() => onOpenProfile?.(item.author?.id)}
                  activeOpacity={0.75}
                >
                  <View style={styles.avatar}>
                    {authorAvatar ? (
                      <Image
                        source={{ uri: authorAvatar }}
                        style={styles.avatarImage}
                        resizeMode="cover"
                      />
                    ) : (
                      <View
                        style={{
                          flex: 1,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <User
                          color={colors.textSecondary}
                          size={18}
                          strokeWidth={1.8}
                        />
                      </View>
                    )}
                  </View>
                  <View>
                    <Text style={styles.authorName}>
                      {item.author?.fullName || 'Kanso User'}
                    </Text>
                    <Text style={styles.authorHandle}>
                      @{item.author?.username || 'user'} ·{' '}
                      {formatTimeAgo(item.createdAt)}
                    </Text>
                  </View>
                </TouchableOpacity>

                {(() => {
                  const myId = getAuthSession().user?.id;
                  const myUsername = getAuthSession().user?.username;
                  const isOwnPost =
                    (Boolean(myId) && item.author?.id === myId) ||
                    (Boolean(myUsername) && item.author?.username === myUsername);
                  if (isOwnPost) return null;
                  return (
                    <TouchableOpacity
                      style={[
                        styles.followButton,
                        isFollowing && styles.followButtonOutline,
                      ]}
                      onPress={() => {
                        const aid = item.author?.id;
                        if (!aid) return;
                        setFollowedAuthorIds((prev) =>
                          prev.includes(aid)
                            ? prev.filter((id) => id !== aid)
                            : [...prev, aid]
                        );
                        toggleCreatorFollow(aid);
                      }}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.followText,
                          isFollowing && styles.followTextOutline,
                        ]}
                      >
                        {isFollowing ? 'Following' : 'Follow'}
                      </Text>
                    </TouchableOpacity>
                  );
                })()}
              </View>

              <View
                style={styles.mediaBox}
                onLayout={(e) => {
                  const w = e.nativeEvent.layout.width;
                  if (w > 0 && Math.abs(w - frameWidth) > 1) {
                    setFrameWidth(w);
                  }
                }}
              >
                {(() => {
                  const mediaList =
                    item.imageUrls && item.imageUrls.length > 0
                      ? item.imageUrls
                      : [item.imageUrl];
                  if (mediaList.length > 1) {
                    return (
                      <>
                        <ScrollView
                          horizontal
                          pagingEnabled
                          showsHorizontalScrollIndicator={false}
                          onMomentumScrollEnd={(e) => {
                            const w = e.nativeEvent.layoutMeasurement.width || frameWidth || 1;
                            const idx = Math.round(e.nativeEvent.contentOffset.x / w);
                            setSlideMap((prev) => ({ ...prev, [item.id]: idx }));
                          }}
                          style={{ width: frameWidth, height: '100%' }}
                        >
                          {mediaList.map((uri, i) => (
                            <Pressable
                              key={`${item.id}-m-${i}`}
                              style={{ width: frameWidth, height: '100%' }}
                              onPress={() => handleImagePress(item)}
                            >
                              {isVideoUri(uri) ? (
                                Platform.OS === 'web' ? (
                                  React.createElement('video', {
                                    src: uri,
                                    autoPlay: true,
                                    loop: true,
                                    playsInline: true,
                                    muted: true,
                                    style: {
                                      width: '100%',
                                      height: '100%',
                                      objectFit: 'cover',
                                      backgroundColor: '#1F1B17',
                                    },
                                  })
                                ) : (
                                  <View
                                    style={{
                                      flex: 1,
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      backgroundColor: '#1F1B17',
                                      width: '100%',
                                    }}
                                  >
                                    <Film color="#FFFFFF" size={42} strokeWidth={1.7} />
                                  </View>
                                )
                              ) : (
                                <Image
                                  source={{ uri }}
                                  style={styles.mediaImage}
                                  resizeMode="cover"
                                />
                              )}
                            </Pressable>
                          ))}
                        </ScrollView>
                        <View
                          style={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            backgroundColor: 'rgba(31, 27, 23, 0.72)',
                            paddingHorizontal: 9,
                            paddingVertical: 4,
                            borderRadius: 999,
                          }}
                        >
                          <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '700' }}>
                            {(slideMap[item.id] ?? 0) + 1}/{mediaList.length}
                          </Text>
                        </View>
                        <View
                          style={{
                            position: 'absolute',
                            bottom: 10,
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 5,
                          }}
                        >
                          {mediaList.map((_, i) => {
                            const active = (slideMap[item.id] ?? 0) === i;
                            return (
                              <View
                                key={`${item.id}-dot-${i}`}
                                style={{
                                  width: active ? 7 : 6,
                                  height: active ? 7 : 6,
                                  borderRadius: 4,
                                  backgroundColor: active
                                    ? '#FFFFFF'
                                    : 'rgba(255, 255, 255, 0.5)',
                                }}
                              />
                            );
                          })}
                        </View>
                      </>
                    );
                  }
                  return (
                    <Pressable
                      style={{ width: '100%', height: '100%' }}
                      onPress={() => handleImagePress(item)}
                    >
                      {(() => {
                        const remix = parseRemixPayload(item.imageUrl);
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
                      })() || (isVideoUri(item.imageUrl) ? (
                        Platform.OS === 'web' ? (
                          React.createElement('video', {
                            src: item.imageUrl,
                            autoPlay: true,
                            loop: true,
                            playsInline: true,
                            muted: true,
                            style: {
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              backgroundColor: '#1F1B17',
                            },
                          })
                        ) : (
                          <View
                            style={{
                              flex: 1,
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: '#1F1B17',
                              width: '100%',
                            }}
                          >
                            <Film color="#FFFFFF" size={42} strokeWidth={1.7} />
                          </View>
                        )
                      ) : (
                        <Image
                          source={{ uri: item.imageUrl }}
                          style={styles.mediaImage}
                          resizeMode="cover"
                        />
                      ))}
                    </Pressable>
                  );
                })()}
                {activeHeartId === item.id && (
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

              <View style={styles.actionsRow}>
                <View style={styles.leftActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleTogglePostLike(item)}
                    activeOpacity={0.7}
                  >
                    <Heart
                      color={item.isLiked ? colors.primary : colors.textPrimary}
                      fill={item.isLiked ? colors.primary : 'transparent'}
                      size={22}
                      strokeWidth={1.75}
                    />
                    <Text
                      style={[
                        styles.actionCount,
                        item.isLiked && styles.actionCountActive,
                      ]}
                    >
                      {(item.likesCount ?? 0).toLocaleString()}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => setCommentsPost(item)}
                    activeOpacity={0.7}
                  >
                    <MessageCircle
                      color={colors.textPrimary}
                      size={21}
                      strokeWidth={1.75}
                    />
                    <Text style={styles.actionCount}>
                      {item.commentsCount ?? 0}
                    </Text>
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
                  onPress={() =>
                    setSavedIds((prev) =>
                      prev.includes(item.id)
                        ? prev.filter((id) => id !== item.id)
                        : [...prev, item.id]
                    )
                  }
                  activeOpacity={0.7}
                >
                  <Bookmark
                    color={isSaved ? colors.primary : colors.textPrimary}
                    fill={isSaved ? colors.primary : 'transparent'}
                    size={21}
                    strokeWidth={1.75}
                  />
                </TouchableOpacity>
              </View>
            </View>
          );
        })
      )}

      {/* Creators For You Section */}
      {creators.length > 0 ? (
        <View style={styles.creatorsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Creators for you</Text>
            <TouchableOpacity
              onPress={onSeeAllCreators}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.creatorsRow}
          >
            {creators.map((creator) => {
              const isFollowing = Boolean(creator.isFollowing);
              const avatarUri =
                creator.avatarUrl && !creator.avatarUrl.startsWith('blob:')
                  ? creator.avatarUrl
                  : null;
              return (
                <View key={creator.id} style={styles.creatorCard}>
                  <View style={styles.creatorAvatar}>
                    {avatarUri ? (
                      <Image
                        source={{ uri: avatarUri }}
                        style={styles.avatarImage}
                        resizeMode="cover"
                      />
                    ) : (
                      <View
                        style={{
                          flex: 1,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <User
                          color={colors.textSecondary}
                          size={22}
                          strokeWidth={1.8}
                        />
                      </View>
                    )}
                  </View>
                  <Text style={styles.creatorCardName} numberOfLines={1}>
                    {creator.fullName}
                  </Text>
                  <Text style={styles.creatorCardHandle} numberOfLines={1}>
                    @{creator.username || 'user'}
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.cardFollowButton,
                      isFollowing && styles.followButtonOutline,
                    ]}
                    onPress={() => toggleCreatorFollow(creator.id)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.followText,
                        isFollowing && styles.followTextOutline,
                      ]}
                    >
                      {isFollowing ? 'Following' : 'Follow'}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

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
                p.id === commentsPost.id ? { ...p, commentsCount: newCount } : p
              )
            );
          }}
        />
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  filterBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterStrip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    gap: spacing.sm,
    alignItems: 'center',
  },
  filterPill: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
  },
  filterPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  filterTextActive: {
    color: colors.buttonText,
  },
  suggestedPost: {
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  reasonText: {
    ...typography.caption,
    color: '#006A61',
  },
  hideText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  authorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  authorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  authorName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  authorHandle: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  followButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  followButtonOutline: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  followText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 14,
    color: colors.buttonText,
  },
  followTextOutline: {
    color: colors.textPrimary,
  },
  mediaBox: {
    width: '100%',
    aspectRatio: 4 / 5,
    backgroundColor: '#F6ECE6',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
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
  hiddenBox: {
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  hiddenText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  undoText: {
    ...typography.caption,
    color: colors.primary,
  },
  creatorsSection: {
    backgroundColor: '#FCF2EB',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    color: colors.textPrimary,
  },
  seeAllText: {
    ...typography.caption,
    color: colors.primary,
  },
  creatorsRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  creatorCard: {
    width: 140,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    alignItems: 'center',
    gap: 6,
  },
  creatorAvatar: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
  },
  creatorCardName: {
    ...typography.button,
    fontSize: 13,
    color: colors.textPrimary,
  },
  creatorCardHandle: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  cardFollowButton: {
    marginTop: 4,
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: 6,
    alignItems: 'center',
  },
});
