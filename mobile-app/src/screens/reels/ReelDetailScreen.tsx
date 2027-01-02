import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  ArrowLeft,
  Bookmark,
  Heart,
  Link2,
  MessageCircle,
  MoreVertical,
  Music,
  Pause,
  Play,
  Send,
  Trash2,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';
import SharePostScreen from '../posts/SharePostScreen';
import ReelCommentsScreen from './ReelCommentsScreen';

interface ReelDetailScreenProps {
  reelId?: string;
  onBack?: () => void;
  onOpenComments?: () => void;
  onOpenAudio?: () => void;
  onOpenShare?: () => void;
  onOpenProfile?: (userId?: string) => void;
}

interface DynamicReelDetail {
  id: string;
  authorId?: string;
  username: string;
  avatarUrl: string | null;
  caption: string;
  audioLabel: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  mediaUri: string;
  isVideo: boolean;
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

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

function DetailVideoPlayer({
  uri,
  isMuted,
  isPaused,
  onProgress,
}: {
  uri: string;
  isMuted: boolean;
  isPaused: boolean;
  onProgress?: (current: number, total: number) => void;
}) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = isMuted;
    if (!isPaused) p.play();
  });

  useEffect(() => {
    player.muted = isMuted;
  }, [isMuted, player]);

  useEffect(() => {
    if (isPaused) {
      player.pause();
    } else {
      player.play();
    }
  }, [isPaused, player]);

  useEffect(() => {
    if (!onProgress) return;
    const id = setInterval(() => {
      onProgress(player.currentTime || 0, player.duration || 0);
    }, 250);
    return () => clearInterval(id);
  }, [onProgress, player]);

  return (
    <VideoView
      style={styles.bgMedia}
      player={player}
      contentFit="cover"
      surfaceType="textureView"
      nativeControls={false}
    />
  );
}

export default function ReelDetailScreen({
  reelId,
  onBack,
  onOpenComments,
  onOpenAudio,
  onOpenShare,
  onOpenProfile,
}: ReelDetailScreenProps) {
  const [reel, setReel] = useState<DynamicReelDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const hideIconTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const webVideoRef = useRef<any>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [showMoreModal, setShowMoreModal] = useState(false);

  const myId = getAuthSession().user?.id;
  const myUsername = getAuthSession().user?.username;
  const isOwnReel =
    (Boolean(myId) && reel?.authorId === myId) ||
    (Boolean(myUsername) && reel?.username === myUsername);

  const handleCopyLink = async () => {
    setShowMoreModal(false);
    const link = `https://kanso.app/reel/${reel?.id || ''}`;
    try {
      const nav = typeof navigator !== 'undefined' ? (navigator as any) : null;
      if (nav?.clipboard?.writeText) {
        await nav.clipboard.writeText(link);
      }
    } catch {
      // ignore
    }
    setToast({ visible: true, message: 'Link copied!', type: 'success' });
  };

  const handleDeleteReel = async () => {
    if (!reel) return;
    setShowMoreModal(false);
    try {
      await apiRequest(`/api/posts/${reel.id}`, { method: 'DELETE' });
      setToast({ visible: true, message: 'Reel deleted', type: 'info' });
      setTimeout(() => onBack?.(), 400);
    } catch {
      setToast({ visible: true, message: 'Could not delete reel', type: 'error' });
    }
  };
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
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
              commentsCount?: number;
              isLiked?: boolean;
              author?: {
                id?: string;
                username?: string | null;
                fullName?: string | null;
                avatarUrl?: string | null;
              } | null;
            }>;
          }>(`/api/posts${query}`),
          email
            ? apiRequest<{ postIds: string[] }>(`/api/posts/saved${query}`).catch(
                () => ({ data: { postIds: [] as string[] } })
              )
            : Promise.resolve({ data: { postIds: [] as string[] } }),
        ]);
        if (!active) return;
        const list = res.data?.posts || [];
        const picked =
          (reelId ? list.find((p) => p.id === reelId) : undefined) ||
          list.find((p) => p.type === 'reel') ||
          list[0];
        if (!picked) {
          setReel(null);
          return;
        }
        let uri =
          picked.imageUrls && picked.imageUrls.length > 0
            ? picked.imageUrls[0]
            : picked.imageUrl;
        let audioLabel = 'Original Audio';
        if (uri && uri.trim().startsWith('{')) {
          try {
            const parsed = JSON.parse(uri) as {
              remix?: boolean;
              mediaUri?: string;
              audioName?: string;
            };
            if (parsed.remix && parsed.mediaUri) uri = parsed.mediaUri;
            if (parsed.audioName) audioLabel = parsed.audioName;
          } catch {
            // ignore
          }
        }
        const detail: DynamicReelDetail = {
          id: picked.id,
          authorId: picked.author?.id,
          username: picked.author?.username || picked.author?.fullName || 'user',
          avatarUrl:
            picked.author?.avatarUrl && !picked.author.avatarUrl.startsWith('blob:')
              ? picked.author.avatarUrl
              : null,
          caption: picked.caption || '',
          audioLabel,
          likesCount: picked.likesCount ?? 0,
          commentsCount: picked.commentsCount ?? 0,
          isLiked: Boolean(picked.isLiked),
          mediaUri: uri || '',
          isVideo: uri ? isVideoUri(uri) : false,
        };
        setReel(detail);
        setIsLiked(detail.isLiked);
        setLikesCount(detail.likesCount);
        setIsSaved((savedRes.data?.postIds || []).includes(detail.id));
      } catch {
        // leave null
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [reelId]);

  const handleToggleLike = async () => {
    if (!reel) return;
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    if (!email) {
      setToast({ visible: true, message: 'Please sign in first', type: 'error' });
      return;
    }
    const next = !isLiked;
    setIsLiked(next);
    setLikesCount((c) => Math.max(0, c + (next ? 1 : -1)));
    try {
      await apiRequest(`/api/posts/${reel.id}/like`, {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    } catch {
      setIsLiked(!next);
      setLikesCount((c) => Math.max(0, c + (next ? -1 : 1)));
    }
  };

  const handleToggleSave = async () => {
    if (!reel) return;
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    if (!email) {
      setToast({ visible: true, message: 'Please sign in first', type: 'error' });
      return;
    }
    const next = !isSaved;
    setIsSaved(next);
    try {
      if (next) {
        await apiRequest('/api/posts/saved', {
          method: 'POST',
          body: JSON.stringify({ email, postId: reel.id }),
        });
        setToast({ visible: true, message: 'Saved to your reels', type: 'success' });
      } else {
        await apiRequest(
          `/api/posts/saved?email=${encodeURIComponent(email)}&postId=${encodeURIComponent(reel.id)}`,
          { method: 'DELETE' }
        );
        setToast({ visible: true, message: 'Removed from saved reels', type: 'info' });
      }
    } catch {
      setIsSaved(!next);
      setToast({ visible: true, message: 'Could not update saved reel', type: 'error' });
    }
  };

  return (
    <View style={styles.root}>
      {/* Full-bleed Reel Media */}
      {loading ? (
        <View
          style={[
            styles.bgMedia,
            { backgroundColor: '#161210', alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          <ActivityIndicator color="#FFFFFF" size="large" />
        </View>
      ) : reel?.mediaUri && reel.isVideo ? (
        Platform.OS === 'web' ? (
          React.createElement('video', {
            ref: webVideoRef,
            src: reel.mediaUri,
            autoPlay: true,
            loop: true,
            muted: isMuted,
            playsInline: true,
            onTimeUpdate: (e: any) => {
              const el = e?.currentTarget;
              if (el) {
                setCurrentTime(el.currentTime || 0);
                if (el.duration && isFinite(el.duration)) setDuration(el.duration);
              }
            },
            style: {
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              backgroundColor: '#161210',
            },
          })
        ) : (
          <DetailVideoPlayer
            uri={reel.mediaUri}
            isMuted={isMuted}
            isPaused={isPaused}
            onProgress={(cur, tot) => {
              setCurrentTime(cur);
              if (tot > 0) setDuration(tot);
            }}
          />
        )
      ) : reel?.mediaUri ? (
        <Image
          source={{ uri: reel.mediaUri }}
          style={styles.bgMedia}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.bgMedia, { backgroundColor: '#161210' }]} />
      )}

      <SafeAreaView
        style={styles.overlay}
        edges={['top', 'bottom']}
        pointerEvents="box-none"
      >
        {reel?.isVideo ? (
          <Pressable
            onPress={() => {
              if (hideIconTimerRef.current) clearTimeout(hideIconTimerRef.current);
              setIsPaused((prev) => {
                const next = !prev;
                if (Platform.OS === 'web' && webVideoRef.current) {
                  if (next) webVideoRef.current.pause?.();
                  else webVideoRef.current.play?.();
                }
                setShowPlayIcon(true);
                if (!next) {
                  hideIconTimerRef.current = setTimeout(() => {
                    setShowPlayIcon(false);
                  }, 900);
                }
                return next;
              });
            }}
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
            {isPaused || showPlayIcon ? (
              <View
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: 'rgba(0,0,0,0.52)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {isPaused ? (
                  <Play color="#FFFFFF" fill="#FFFFFF" size={28} />
                ) : (
                  <Pause color="#FFFFFF" fill="#FFFFFF" size={28} />
                )}
              </View>
            ) : null}
          </Pressable>
        ) : null}
        {/* Top Bar */}
        <View style={styles.topBar} pointerEvents="box-none">
          <View style={styles.topLeft}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={onBack}
              activeOpacity={0.75}
              accessibilityLabel="Go back"
            >
              <ArrowLeft color="#FFFFFF" size={20} strokeWidth={2.2} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Reel</Text>
          </View>

          <View style={styles.topRight}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => setIsMuted((prev) => !prev)}
              activeOpacity={0.75}
              accessibilityLabel="Toggle mute"
            >
              {isMuted ? (
                <VolumeX color="#FFFFFF" size={19} strokeWidth={2} />
              ) : (
                <Volume2 color="#FFFFFF" size={19} strokeWidth={2} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => setShowMoreModal(true)}
              activeOpacity={0.75}
              accessibilityLabel="More options"
            >
              <MoreVertical color="#FFFFFF" size={19} strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Overlay Area */}
        <View style={styles.bottomArea} pointerEvents="box-none">
          <View style={styles.contentRow} pointerEvents="box-none">
            {/* Left Creator & Caption */}
            <View style={styles.leftCol}>
              <View style={styles.creatorRow}>
                <TouchableOpacity
                  style={styles.authorTap}
                  onPress={() => onOpenProfile?.(reel?.authorId)}
                  activeOpacity={0.8}
                >
                  {reel?.avatarUrl ? (
                    <Image source={{ uri: reel.avatarUrl }} style={styles.avatar} />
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
                      <User color="#FFFFFF" size={16} strokeWidth={2} />
                    </View>
                  )}
                  <Text style={styles.handle}>{reel?.username || 'user'}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.followPill,
                    isFollowing && styles.followingPill,
                  ]}
                  onPress={() => setIsFollowing((prev) => !prev)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.followText}>
                    {isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </View>

              {reel?.caption ? (
                <Text style={styles.caption} numberOfLines={3}>
                  {reel.caption}
                </Text>
              ) : null}

              <TouchableOpacity
                style={styles.audioPill}
                onPress={onOpenAudio}
                activeOpacity={0.8}
              >
                <Music color="#FFFFFF" size={13} strokeWidth={2.2} />
                <Text style={styles.audioText} numberOfLines={1}>
                  {reel?.audioLabel || 'Original Audio'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Right Actions Column */}
            <View style={styles.rightCol}>
              <TouchableOpacity
                style={styles.actionItem}
                onPress={handleToggleLike}
                activeOpacity={0.8}
              >
                <Heart
                  color={isLiked ? '#E5482E' : '#FFFFFF'}
                  fill={isLiked ? '#E5482E' : 'transparent'}
                  size={27}
                  strokeWidth={2}
                />
                <Text style={styles.actionCount} numberOfLines={1}>
                  {likesCount}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setShowCommentsModal(true)}
                activeOpacity={0.8}
              >
                <MessageCircle color="#FFFFFF" size={26} strokeWidth={2} />
                <Text style={styles.actionCount} numberOfLines={1}>
                  {reel?.commentsCount ?? 0}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setShowShareModal(true)}
                activeOpacity={0.8}
              >
                <Send color="#FFFFFF" size={24} strokeWidth={2} />
                <Text style={styles.actionCount} numberOfLines={1}>
                  Share
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={handleToggleSave}
                activeOpacity={0.8}
              >
                <Bookmark
                  color="#FFFFFF"
                  fill={isSaved ? '#FFFFFF' : 'transparent'}
                  size={24}
                  strokeWidth={2}
                />
                <Text style={styles.actionCount} numberOfLines={1}>
                  {isSaved ? 'Saved' : 'Save'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.audioCoverWrap}
                onPress={onOpenAudio}
                activeOpacity={0.85}
              >
                {reel?.avatarUrl ? (
                  <Image
                    source={{ uri: reel.avatarUrl }}
                    style={styles.audioCover}
                  />
                ) : (
                  <View
                    style={[
                      styles.audioCover,
                      {
                        backgroundColor: '#2A231F',
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                    ]}
                  >
                    <Music color="#FFFFFF" size={14} strokeWidth={2} />
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Progress Bar Row */}
          <View style={styles.progressRow}>
            <Text style={styles.timeText}>{formatSec(currentTime)}</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
            </View>
            <Text style={styles.timeText}>{formatSec(duration)}</Text>
          </View>
        </View>
      </SafeAreaView>

      <Modal
        visible={showMoreModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMoreModal(false)}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.45)',
            justifyContent: 'flex-end',
          }}
          onPress={() => setShowMoreModal(false)}
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFF8F5',
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              paddingHorizontal: 16,
              paddingTop: 10,
              paddingBottom: 24,
              gap: 12,
            }}
          >
            <View
              style={{
                alignSelf: 'center',
                width: 40,
                height: 4,
                borderRadius: 2,
                backgroundColor: '#D9B8B0',
                marginBottom: 2,
              }}
            />

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 17, fontWeight: '700', color: '#1F1B17' }}>
                More options
              </Text>
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#7A6B63' }}>
                @{reel?.username || 'user'}
              </Text>
            </View>

            <View
              style={{
                backgroundColor: '#FCF2EB',
                borderWidth: 1,
                borderColor: '#EBDCD5',
                borderRadius: 14,
                overflow: 'hidden',
              }}
            >
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingHorizontal: 14,
                  paddingVertical: 13,
                  borderBottomWidth: 1,
                  borderBottomColor: '#EBDCD5',
                }}
                onPress={() => {
                  setShowMoreModal(false);
                  handleToggleSave();
                }}
                activeOpacity={0.75}
              >
                <Bookmark
                  color={isSaved ? '#A6331B' : '#1F1B17'}
                  fill={isSaved ? '#A6331B' : 'transparent'}
                  size={18}
                  strokeWidth={2}
                />
                <Text style={{ flex: 1, fontSize: 14.5, fontWeight: '600', color: '#1F1B17' }}>
                  {isSaved ? 'Unsave reel' : 'Save reel'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingHorizontal: 14,
                  paddingVertical: 13,
                  borderBottomWidth: 1,
                  borderBottomColor: '#EBDCD5',
                }}
                onPress={handleCopyLink}
                activeOpacity={0.75}
              >
                <Link2 color="#1F1B17" size={18} strokeWidth={2} />
                <Text style={{ flex: 1, fontSize: 14.5, fontWeight: '600', color: '#1F1B17' }}>
                  Copy link
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingHorizontal: 14,
                  paddingVertical: 13,
                  borderBottomWidth: 1,
                  borderBottomColor: '#EBDCD5',
                }}
                onPress={() => {
                  setShowMoreModal(false);
                  setShowShareModal(true);
                }}
                activeOpacity={0.75}
              >
                <Send color="#1F1B17" size={18} strokeWidth={2} />
                <Text style={{ flex: 1, fontSize: 14.5, fontWeight: '600', color: '#1F1B17' }}>
                  Share to...
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingHorizontal: 14,
                  paddingVertical: 13,
                }}
                onPress={() => {
                  setShowMoreModal(false);
                  onOpenAudio?.();
                }}
                activeOpacity={0.75}
              >
                <Music color="#1F1B17" size={18} strokeWidth={2} />
                <Text style={{ flex: 1, fontSize: 14.5, fontWeight: '600', color: '#1F1B17' }}>
                  View audio
                </Text>
              </TouchableOpacity>
            </View>

            {isOwnReel ? (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: '#FEE2E2',
                  borderWidth: 1,
                  borderColor: '#FECACA',
                }}
                onPress={handleDeleteReel}
                activeOpacity={0.8}
              >
                <Trash2 color="#B8321A" size={17} strokeWidth={2.2} />
                <Text style={{ fontSize: 14.5, fontWeight: '700', color: '#B8321A' }}>
                  Delete reel
                </Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              style={{
                height: 46,
                borderRadius: 12,
                backgroundColor: '#FCF2EB',
                borderWidth: 1,
                borderColor: '#EBDCD5',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => setShowMoreModal(false)}
              activeOpacity={0.8}
            >
              <Text style={{ fontSize: 14.5, fontWeight: '700', color: '#1F1B17' }}>
                Cancel
              </Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal
        visible={showCommentsModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCommentsModal(false)}
      >
        <ReelCommentsScreen
          postId={reel?.id}
          onClose={() => setShowCommentsModal(false)}
          onCommentAdded={() =>
            setReel((prev) =>
              prev ? { ...prev, commentsCount: prev.commentsCount + 1 } : prev
            )
          }
        />
      </Modal>

      <Modal
        visible={showShareModal}
        animationType="slide"
        onRequestClose={() => setShowShareModal(false)}
      >
        <SharePostScreen
          onClose={() => setShowShareModal(false)}
        />
      </Modal>

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1A1512',
  },
  bgMedia: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 10,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(26, 21, 18, 0.52)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomArea: {
    paddingHorizontal: 14,
    paddingBottom: 12,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  leftCol: {
    flex: 1,
    marginRight: 12,
    gap: 8,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  authorTap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  handle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  followPill: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.75)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 3,
    backgroundColor: 'rgba(26, 21, 18, 0.3)',
  },
  followingPill: {
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  followText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  audioPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(26, 21, 18, 0.52)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  audioText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  rightCol: {
    alignItems: 'center',
    gap: 16,
    minWidth: 40,
    flexShrink: 0,
  },
  actionItem: {
    alignItems: 'center',
    gap: 3,
    minWidth: 40,
    flexShrink: 0,
  },
  actionCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  audioCoverWrap: {
    width: 38,
    height: 38,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
  },
  audioCover: {
    width: '100%',
    height: '100%',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timeText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  progressTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.35)',
    overflow: 'hidden',
  },
  progressFill: {
    width: '58%',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});
