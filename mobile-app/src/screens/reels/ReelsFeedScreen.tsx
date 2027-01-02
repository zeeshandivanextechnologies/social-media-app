import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  Bookmark,
  Camera,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Music,
  Pause,
  Play,
  Send,
  TrendingUp,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';
import ReelCommentsScreen from './ReelCommentsScreen';
import RemixReelScreen from './RemixReelScreen';
import OriginalAudioScreen from './OriginalAudioScreen';
import ReelTimelineEditorScreen from './ReelTimelineEditorScreen';
import PublishReelScreen from './PublishReelScreen';

interface ReelsFeedScreenProps {
  onOpenCamera?: () => void;
  onOpenAudio?: () => void;
  onOpenComments?: () => void;
  onOpenShare?: () => void;
  onOpenProfile?: (userId?: string) => void;
}

interface ApiPost {
  id: string;
  imageUrl: string;
  imageUrls?: string[];
  caption: string | null;
  type?: string;
  likesCount?: number;
  commentsCount?: number;
  isLiked?: boolean;
  author: {
    id: string;
    fullName: string;
    username: string | null;
    avatarUrl: string | null;
  } | null;
}

interface ReelItem {
  id: string;
  authorId?: string;
  username: string;
  avatarUrl: string | null;
  caption: string;
  audio: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  videoUrl: string;
  remixOriginalUri?: string;
  remixLayout?: 'side' | 'stack' | 'pip' | 'after';
}

function isImageUri(uri: string): boolean {
  const lower = uri.toLowerCase();
  return (
    lower.startsWith('data:image/') ||
    lower.endsWith('.jpg') ||
    lower.endsWith('.jpeg') ||
    lower.endsWith('.png') ||
    lower.endsWith('.webp') ||
    lower.endsWith('.gif')
  );
}

const OriginalFeedVideo = React.memo(function OriginalFeedVideo({
  uri,
  isActive,
  isMuted,
}: {
  uri: string;
  isActive: boolean;
  isMuted: boolean;
}) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = isMuted;
    if (isActive) p.play();
  });

  useEffect(() => {
    player.muted = isMuted;
  }, [isMuted, player]);

  useEffect(() => {
    if (isActive) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, player]);

  return (
    <VideoView
      style={{ width: '100%', height: '100%' }}
      player={player}
      contentFit="cover"
      surfaceType="textureView"
      nativeControls={false}
    />
  );
});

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

function ReelCard({
  item,
  height,
  isActive,
  isMuted,
  onToggleMute,
  onOpenCamera,
  onOpenAudio,
  onOpenComments,
  onOpenShare,
  onOpenProfile,
  onOpenMenu,
  activeTab,
  setActiveTab,
}: {
  item: ReelItem;
  height: number;
  isActive: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenCamera?: () => void;
  onOpenAudio?: () => void;
  onOpenComments?: () => void;
  onOpenShare?: () => void;
  onOpenProfile?: (userId?: string) => void;
  onOpenMenu?: () => void;
  activeTab: 'Reels' | 'Following';
  setActiveTab: (t: 'Reels' | 'Following') => void;
}) {
  const myId = getAuthSession().user?.id;
  const myUsername = getAuthSession().user?.username;
  const isOwnReel =
    (Boolean(myId) && item.authorId === myId) ||
    (Boolean(myUsername) && item.username === myUsername);

  const [isLiked, setIsLiked] = useState(item.isLiked);
  const [likesCount, setLikesCount] = useState(item.likesCount);
  const [isSaved, setIsSaved] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    let active = true;
    const checkSaved = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        if (!email) return;
        const res = await apiRequest<{ postIds: string[] }>(
          `/api/posts/saved?email=${encodeURIComponent(email)}`
        );
        if (active && res.data?.postIds) {
          setIsSaved(res.data.postIds.includes(item.id));
        }
      } catch {
        // ignore
      }
    };
    checkSaved();
    return () => {
      active = false;
    };
  }, [item.id]);

  const [toast, setToast] = useState<{ visible: boolean; message: string; type: ToastType }>({
    visible: false,
    message: '',
    type: 'info',
  });

  const handleToggleSave = async () => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    if (!email) {
      setToast({ visible: true, message: 'Please sign in first', type: 'error' });
      return;
    }
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    try {
      if (nextSaved) {
        await apiRequest('/api/posts/saved', {
          method: 'POST',
          body: JSON.stringify({ email, postId: item.id }),
        });
        setToast({ visible: true, message: 'Saved to your reels', type: 'success' });
      } else {
        await apiRequest(
          `/api/posts/saved?email=${encodeURIComponent(email)}&postId=${encodeURIComponent(item.id)}`,
          { method: 'DELETE' }
        );
        setToast({ visible: true, message: 'Removed from saved reels', type: 'info' });
      }
    } catch {
      setIsSaved(!nextSaved);
      setToast({ visible: true, message: 'Could not update saved reel', type: 'error' });
    }
  };
  const [isPaused, setIsPaused] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(false);
  const [progress, setProgress] = useState(0);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTapRef = useRef<number>(0);
  const heartScale = useRef(new Animated.Value(0)).current;
  const heartOpacity = useRef(new Animated.Value(0)).current;

  const player = useVideoPlayer(item.videoUrl, (p) => {
    p.loop = true;
    p.muted = isMuted;
    if (isActive) {
      p.play();
    }
  });

  useEffect(() => {
    player.muted = isMuted;
  }, [isMuted, player]);

  useEffect(() => {
    if (isActive && !isPaused) {
      player.play();
    } else {
      player.pause();
      if (!isActive) {
        setProgress(0);
        setIsPaused(false);
      }
    }
  }, [isActive, isPaused, player]);

  const togglePlayPause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (next) {
        setShowPlayButton(true);
      } else {
        setShowPlayButton(true);
        hideTimerRef.current = setTimeout(() => setShowPlayButton(false), 1200);
      }
      return next;
    });
  };

  // Live progress bar synced with video playback
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      if (player.duration > 0) {
        setProgress(Math.min(100, (player.currentTime / player.duration) * 100));
      }
    }, 200);
    return () => clearInterval(interval);
  }, [isActive, player]);

  const triggerHeartAnimation = () => {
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

  const handleToggleLike = async () => {
    const email = getAuthSession().email || getAuthSession().user?.email;
    const next = !isLiked;
    setIsLiked(next);
    setLikesCount((c) => (next ? c + 1 : Math.max(0, c - 1)));
    if (!email) return;
    try {
      const res = await apiRequest<{ isLiked: boolean; likesCount: number }>(
        `/api/posts/${item.id}/like`,
        {
          method: 'POST',
          body: JSON.stringify({ email }),
        }
      );
      if (res.data) {
        setIsLiked(res.data.isLiked);
        setLikesCount(res.data.likesCount);
      }
    } catch {
      // Revert on error
    }
  };

  const handleToggleFollow = async () => {
    const email = getAuthSession().email || getAuthSession().user?.email;
    if (!item.authorId || !email) return;
    const next = !isFollowing;
    setIsFollowing(next);
    try {
      const res = await apiRequest<{ isFollowing: boolean }>(
        '/api/auth/toggle-follow',
        {
          method: 'POST',
          body: JSON.stringify({
            followerEmail: email,
            targetUserId: item.authorId,
          }),
        }
      );
      if (typeof res.data?.isFollowing === 'boolean') {
        setIsFollowing(res.data.isFollowing);
      }
    } catch {
      setIsFollowing(!next);
    }
  };

  const handleReelPress = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      triggerHeartAnimation();
      if (!isLiked) handleToggleLike();
    } else {
      setShowPlayButton(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (!isPaused) {
        hideTimerRef.current = setTimeout(() => setShowPlayButton(false), 2200);
      }
    }
    lastTapRef.current = now;
  };

  return (
    <View style={[styles.reelContainer, { height }]}>
      {/* Video / Remix Player */}
      {item.remixOriginalUri && item.remixLayout !== 'after' ? (
        <View
          style={[
            styles.backgroundMedia,
            {
              height,
              flexDirection: item.remixLayout === 'stack' ? 'column' : 'row',
              backgroundColor: '#161210',
            },
          ]}
        >
          <View style={{ flex: 1, minWidth: 0, minHeight: 0, overflow: 'hidden' }}>
            {isImageUri(item.remixOriginalUri) ? (
              <Image
                source={{ uri: item.remixOriginalUri }}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            ) : (
              <OriginalFeedVideo
                uri={item.remixOriginalUri}
                isActive={isActive}
                isMuted={isMuted}
              />
            )}
          </View>
          {item.remixLayout !== 'pip' ? (
            <View
              style={{
                width: item.remixLayout === 'stack' ? '100%' : 2,
                height: item.remixLayout === 'stack' ? 2 : '100%',
                backgroundColor: '#161210',
              }}
            />
          ) : null}
          <View
            style={
              item.remixLayout === 'pip'
                ? {
                    position: 'absolute',
                    bottom: 120,
                    right: 16,
                    width: 110,
                    height: 156,
                    borderRadius: 12,
                    overflow: 'hidden',
                    borderWidth: 2,
                    borderColor: '#FFFFFF',
                  }
                : { flex: 1, minWidth: 0, minHeight: 0, overflow: 'hidden' }
            }
          >
            {isImageUri(item.videoUrl) ? (
              <Image
                source={{ uri: item.videoUrl }}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            ) : (
              <VideoView
                style={{ width: '100%', height: '100%' }}
                player={player}
                contentFit="cover"
                surfaceType="textureView"
                nativeControls={false}
              />
            )}
          </View>
        </View>
      ) : (
        <VideoView
          style={[styles.backgroundMedia, { height }]}
          player={player}
          contentFit="cover"
          nativeControls={false}
        />
      )}

      {/* Double-Tap Hit Layer */}
      <Pressable style={styles.backgroundMedia} onPress={handleReelPress} />

      {/* Center Play / Pause Button (only shown on tap or when paused) */}
      {(showPlayButton || isPaused) && (
        <TouchableOpacity
          style={styles.centerPlayButton}
          onPress={togglePlayPause}
          activeOpacity={0.8}
          accessibilityLabel={isPaused ? 'Play reel' : 'Pause reel'}
        >
          {isPaused ? (
            <Play color="#FFFFFF" fill="#FFFFFF" size={28} />
          ) : (
            <Pause color="#FFFFFF" size={26} />
          )}
        </TouchableOpacity>
      )}

      {/* Center Heart Pop */}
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
          color="#FFFFFF"
          fill={colors.primary}
          size={92}
          strokeWidth={1.5}
        />
      </Animated.View>

      {/* Full-bleed edge-to-edge overlay */}

      <SafeAreaView
        style={styles.overlay}
        edges={['top']}
        pointerEvents="box-none"
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={styles.tabsRow}>
            <TouchableOpacity
              onPress={() => setActiveTab('Reels')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'Reels' && styles.tabTextActive,
                ]}
              >
                Reels
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveTab('Following')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'Following' && styles.tabTextActive,
                ]}
              >
                Following
              </Text>
            </TouchableOpacity>

      
    </View>

          <View style={styles.topRightActions}>
            <TouchableOpacity
              style={styles.cameraButton}
              onPress={onToggleMute}
              activeOpacity={0.8}
              accessibilityLabel="Toggle sound"
            >
              {isMuted ? (
                <VolumeX color="#FFFFFF" size={18} strokeWidth={1.85} />
              ) : (
                <Volume2 color="#FFFFFF" size={18} strokeWidth={1.85} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cameraButton}
              onPress={onOpenCamera}
              activeOpacity={0.8}
              accessibilityLabel="Open camera"
            >
              <Camera color="#FFFFFF" size={20} strokeWidth={1.85} />
            </TouchableOpacity>

      
    </View>

    
    </View>

        {/* Bottom Content Row */}
        <View style={styles.bottomArea} pointerEvents="box-none">
          <View style={styles.contentRow} pointerEvents="box-none">
            <View style={styles.leftInfo}>
              <View style={styles.authorRow}>
                <TouchableOpacity
                  style={styles.authorLeft}
                  onPress={() => onOpenProfile?.(item.authorId)}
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
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: '#2B2521',
                        },
                      ]}
                    >
                      <User color="#FFFFFF" size={18} strokeWidth={1.8} />

                
    </View>
                  )}
                  <Text style={styles.username}>{item.username}</Text>
                </TouchableOpacity>

                {!isOwnReel ? (
                  <TouchableOpacity
                    style={[
                      styles.followPill,
                      isFollowing && styles.followPillActive,
                    ]}
                    onPress={handleToggleFollow}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.followText}>
                      {isFollowing ? 'Following' : 'Follow'}
                    </Text>
                  </TouchableOpacity>
                ) : null}

          
    </View>

              <Text style={styles.caption} numberOfLines={2}>
                {item.caption}
              </Text>

              <TouchableOpacity
                style={styles.audioRow}
                onPress={onOpenAudio}
                activeOpacity={0.8}
              >
                <Music color="#FFFFFF" size={14} strokeWidth={2} />
                <Text style={styles.audioText}>{item.audio}</Text>
              </TouchableOpacity>

        
    </View>

            <View style={styles.rightStack}>
              <TouchableOpacity
                style={styles.actionItem}
                onPress={handleToggleLike}
                activeOpacity={0.8}
              >
                <View style={styles.actionCircle}>
                  <Heart
                    color={isLiked ? '#FFA39E' : '#FFFFFF'}
                    fill={isLiked ? '#FFA39E' : 'transparent'}
                    size={22}
                    strokeWidth={1.85}
                  />

            
    </View>
                <Text style={styles.actionCount} numberOfLines={1}>
                  {likesCount}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={onOpenComments}
                activeOpacity={0.8}
              >
                <View style={styles.actionCircle}>
                  <MessageCircle
                    color="#FFFFFF"
                    size={21}
                    strokeWidth={1.85}
                  />

            
    </View>
                <Text style={styles.actionCount} numberOfLines={1}>
                  {item.commentsCount}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={onOpenShare}
                activeOpacity={0.8}
              >
                <View style={styles.actionCircle}>
                  <Send color="#FFFFFF" size={20} strokeWidth={1.85} />

            
    </View>
                <Text style={styles.actionCount} numberOfLines={1}>
                  Share
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={handleToggleSave}
                activeOpacity={0.8}
              >
                <View style={styles.actionCircle}>
                  <Bookmark
                    color={isSaved ? colors.primary : '#FFFFFF'}
                    fill={isSaved ? colors.primary : 'transparent'}
                    size={20}
                    strokeWidth={1.85}
                  />

            
    </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionCircle}
                onPress={onOpenMenu}
                activeOpacity={0.8}
              >
                <MoreHorizontal color="#FFFFFF" size={20} strokeWidth={2} />
              </TouchableOpacity>
    </View>

      
    </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />

      
    </View>

    
    </View>
      </SafeAreaView>

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </View>
  );
}

export default function ReelsFeedScreen({
  onOpenCamera,
  onOpenAudio,
  onOpenShare,
  onOpenProfile,
}: ReelsFeedScreenProps) {
  const [activeTab, setActiveTab] = useState<'Reels' | 'Following'>('Reels');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [reels, setReels] = useState<ReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [commentsReel, setCommentsReel] = useState<ReelItem | null>(null);
  const [aboutReel, setAboutReel] = useState<ReelItem | null>(null);
  const [originalAudioReel, setOriginalAudioReel] = useState<ReelItem | null>(null);
  const [remixReel, setRemixReel] = useState<ReelItem | null>(null);
  const [remixMediaUri, setRemixMediaUri] = useState<string | null>(null);
  const [remixOriginalUri, setRemixOriginalUri] = useState<string | null>(null);
  const [remixLayout, setRemixLayout] = useState<'side' | 'stack' | 'pip' | 'after'>('side');
  const [remixDuration, setRemixDuration] = useState<number>(30);
  const [showRemixEditor, setShowRemixEditor] = useState(false);
  const [showRemixPublish, setShowRemixPublish] = useState(false);
  const [containerHeight, setContainerHeight] = useState(
    Dimensions.get('window').height - 64
  );

  const loadReels = useCallback(async () => {
    try {
      const email = getAuthSession().email || getAuthSession().user?.email || '';
      const query = email ? `?email=${encodeURIComponent(email)}` : '';
      const res = await apiRequest<{ posts: ApiPost[] }>(`/api/posts${query}`);
      const allPosts = res.data?.posts || [];
      const mapped: ReelItem[] = [];

      for (const p of allPosts) {
        let remixOriginalUri: string | undefined;
        let remixLayout: 'side' | 'stack' | 'pip' | 'after' | undefined;
        let resolvedVideoUrl: string | undefined;

        if (p.imageUrl && p.imageUrl.trim().startsWith('{')) {
          try {
            const parsed = JSON.parse(p.imageUrl) as {
              remix?: boolean;
              originalUri?: string;
              mediaUri?: string;
              layout?: 'side' | 'stack' | 'pip' | 'after';
            };
            if (parsed.remix && parsed.mediaUri && parsed.originalUri) {
              resolvedVideoUrl = parsed.mediaUri;
              remixOriginalUri = parsed.originalUri;
              remixLayout = parsed.layout || 'side';
            }
          } catch {
            // not remix JSON
          }
        }

        if (!resolvedVideoUrl) {
          const list =
            p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls : [p.imageUrl];
          resolvedVideoUrl = list.find(
            (u) => u && !u.startsWith('blob:') && (isVideoUri(u) || p.type === 'reel')
          );
        }
        if (!resolvedVideoUrl) continue;
        mapped.push({
          id: p.id,
          authorId: p.author?.id,
          username: p.author?.username || p.author?.fullName || 'user',
          avatarUrl:
            p.author?.avatarUrl && !p.author.avatarUrl.startsWith('blob:')
              ? p.author.avatarUrl
              : null,
          caption: p.caption || '',
          audio: 'Original Audio',
          likesCount: p.likesCount ?? 0,
          commentsCount: p.commentsCount ?? 0,
          isLiked: Boolean(p.isLiked),
          videoUrl: resolvedVideoUrl,
          remixOriginalUri,
          remixLayout,
        });
      }

      setReels(mapped);
    } catch {
      // Keep current list
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReels();
  }, [loadReels]);

  const handleScrollEnd = (e: any) => {
    const offsetY = e.nativeEvent.contentOffset.y;
    const nextIndex = Math.round(offsetY / containerHeight);
    if (nextIndex >= 0 && nextIndex < reels.length) {
      setActiveIndex(nextIndex);
    }
  };

  return (
    <View
      style={styles.root}
      onLayout={(e) => {
        const h = e.nativeEvent.layout.height;
        if (h > 0 && Math.abs(h - containerHeight) > 2) {
          setContainerHeight(h);
        }
      }}
    >
      {loading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color="#FFFFFF" size="large" />

    
    </View>
      ) : reels.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 24 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '700' }}>
            No reels yet
          </Text>
          <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, textAlign: 'center' }}>
            Upload a video from Create Post to see it here.
          </Text>

    
    </View>
      ) : (
        <FlatList
          data={reels}
          keyExtractor={(item) => item.id}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={containerHeight}
          snapToAlignment="start"
          initialNumToRender={1}
          maxToRenderPerBatch={1}
          windowSize={2}
          removeClippedSubviews
          onMomentumScrollEnd={handleScrollEnd}
          renderItem={({ item, index }) => (
            <ReelCard
              item={item}
              height={containerHeight}
              isActive={index === activeIndex}
              isMuted={isMuted}
              onToggleMute={() => setIsMuted((prev) => !prev)}
              onOpenCamera={onOpenCamera}
              onOpenAudio={() => {
                if (item.audio === 'Original Audio') {
                  setOriginalAudioReel(item);
                } else {
                  onOpenAudio?.();
                }
              }}
              onOpenComments={() => setCommentsReel(item)}
              onOpenShare={onOpenShare}
              onOpenProfile={onOpenProfile}
              onOpenMenu={() => setAboutReel(item)}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          )}
        />
      )}

      <Modal
        visible={!!commentsReel}
        animationType="slide"
        transparent
        onRequestClose={() => setCommentsReel(null)}
      >
        <ReelCommentsScreen
          postId={commentsReel?.id}
          onClose={() => setCommentsReel(null)}
          onCommentAdded={(newCount) => {
            if (!commentsReel) return;
            setReels((prev) =>
              prev.map((r) =>
                r.id === commentsReel.id ? { ...r, commentsCount: newCount } : r
              )
            );
          }}
        />
      </Modal>

      <Modal
        visible={!!aboutReel}
        transparent
        animationType="slide"
        onRequestClose={() => setAboutReel(null)}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.35)',
            justifyContent: 'flex-end',
          }}
          activeOpacity={1}
          onPress={() => setAboutReel(null)}
        >
          <View
            style={{
              backgroundColor: colors.surface,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              paddingHorizontal: 18,
              paddingTop: 10,
              paddingBottom: 24,
              gap: 10,
            }}
          >
            <View
              style={{
                alignSelf: 'center',
                width: 40,
                height: 4,
                borderRadius: 2,
                backgroundColor: '#D8C7C0',
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: 10,
                borderBottomWidth: 1,
                borderBottomColor: '#F0E4DF',
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '700',
                  color: colors.textPrimary,
                }}
              >
                About this reel
              </Text>
              <TouchableOpacity onPress={() => setAboutReel(null)}>
                <X color={colors.textPrimary} size={20} />
              </TouchableOpacity>
            </View>

            <View style={{ gap: 4 }}>
              <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                Creator
              </Text>
              <Text style={{ fontSize: 15, fontWeight: '600', color: colors.textPrimary }}>
                @{aboutReel?.username}
              </Text>
            </View>

            {aboutReel?.caption ? (
              <View style={{ gap: 4 }}>
                <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                  Caption
                </Text>
                <Text style={{ fontSize: 14, color: colors.textPrimary }}>
                  {aboutReel.caption}
                </Text>
              </View>
            ) : null}

            <View style={{ gap: 4 }}>
              <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                Audio
              </Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: colors.textPrimary }}>
                {aboutReel?.audio}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                gap: 16,
                paddingTop: 8,
                borderTopWidth: 1,
                borderTopColor: '#F0E4DF',
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textPrimary }}>
                {aboutReel?.likesCount ?? 0} Likes
              </Text>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textPrimary }}>
                {aboutReel?.commentsCount ?? 0} Comments
              </Text>
            </View>

            <TouchableOpacity
              style={{
                marginTop: 4,
                height: 44,
                borderRadius: 10,
                backgroundColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => {
                const target = aboutReel;
                setAboutReel(null);
                setTimeout(() => {
                  setRemixReel(target);
                }, 150);
              }}
              activeOpacity={0.85}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>
                Remix this reel
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal
        visible={Boolean(originalAudioReel)}
        animationType="slide"
        onRequestClose={() => setOriginalAudioReel(null)}
      >
        <OriginalAudioScreen
          audioTitle="Original Audio"
          creatorUsername={originalAudioReel?.username}
          coverUri={originalAudioReel?.avatarUrl}
          sourceReelId={originalAudioReel?.id}
          onBack={() => setOriginalAudioReel(null)}
          onViewCreator={() => {
            const authorId = originalAudioReel?.authorId;
            setOriginalAudioReel(null);
            if (authorId) onOpenProfile?.(authorId);
          }}
          onOpenReel={() => setOriginalAudioReel(null)}
          onUseAudio={() => {
            setOriginalAudioReel(null);
            onOpenCamera?.();
          }}
        />
      </Modal>

      <Modal
        visible={Boolean(remixReel)}
        animationType="slide"
        onRequestClose={() => setRemixReel(null)}
      >
        <RemixReelScreen
          originalVideoUrl={remixReel?.videoUrl}
          originalUsername={remixReel?.username}
          onClose={() => setRemixReel(null)}
          onNext={(mediaUri, durationSec, selectedLayout) => {
            if (mediaUri) setRemixMediaUri(mediaUri);
            if (durationSec) setRemixDuration(durationSec);
            setRemixOriginalUri(remixReel?.videoUrl || null);
            if (selectedLayout) setRemixLayout(selectedLayout);
            setRemixReel(null);
            setShowRemixEditor(true);
          }}
        />
      </Modal>

      <Modal
        visible={showRemixEditor}
        animationType="slide"
        onRequestClose={() => setShowRemixEditor(false)}
      >
        <ReelTimelineEditorScreen
          key={remixMediaUri || 'remix-empty'}
          initialMediaUri={remixMediaUri || undefined}
          initialDuration={remixDuration}
          remixOriginalUri={remixOriginalUri}
          remixLayout={remixLayout}
          onBack={() => setShowRemixEditor(false)}
          onNext={() => {
            setShowRemixEditor(false);
            setShowRemixPublish(true);
          }}
        />
      </Modal>

      <Modal
        visible={showRemixPublish}
        animationType="slide"
        onRequestClose={() => setShowRemixPublish(false)}
      >
        <PublishReelScreen
          mediaUri={remixMediaUri || undefined}
          remixOriginalUri={remixOriginalUri}
          remixLayout={remixLayout}
          onBack={() => {
            setShowRemixPublish(false);
            setShowRemixEditor(true);
          }}
          onShare={() => {
            setShowRemixPublish(false);
            setRemixMediaUri(null);
            loadReels();
          }}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1F1B17',
  },
  reelContainer: {
    width: '100%',
    position: 'relative',
    backgroundColor: '#1F1B17',
  },
  backgroundMedia: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  heartOverlay: {
    position: 'absolute',
    top: '42%',
    alignSelf: 'center',
    zIndex: 10,
  },
  centerPlayButton: {
    position: 'absolute',
    top: '44%',
    alignSelf: 'center',
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9,
  },
  centerPlayButtonHidden: {
    opacity: 0.35,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.72)',
  },
  tabTextActive: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cameraButton: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomArea: {
    gap: spacing.sm,
  },
  contentRow: {
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  leftInfo: {
    flex: 1,
    gap: spacing.xs,
    paddingBottom: spacing.xs,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  authorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  username: {
    ...typography.button,
    color: '#FFFFFF',
  },
  followPill: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  followPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  followText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    color: '#FFFFFF',
  },
  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  audioText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  rightStack: {
    alignItems: 'center',
    gap: 10,
    minWidth: 40,
    flexShrink: 0,
  },
  actionItem: {
    alignItems: 'center',
    gap: 3,
    minWidth: 40,
  },
  actionCircle: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCount: {
    ...typography.mono,
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    flexShrink: 0,
  },
  progressTrack: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    width: '100%',
  },
  progressFill: {
    height: '100%',
    width: '32%',
    backgroundColor: colors.primary,
  },
});
