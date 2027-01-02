import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  ArrowLeft,
  BadgeCheck,
  Camera,
  CheckCircle2,
  Contrast,
  FileText,
  Film,
  Layers,
  LayoutGrid,
  Menu,
  Plus,
  PlusSquare,
  TrendingUp,
  User,
  UserPlus,
  UserSquare2,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import ImageViewerModal from '../../components/ImageViewerModal';
import { apiRequest } from '../../services/api';
import { getAuthSession, SessionUser, setAuthSession } from '../../services/authSession';
import AppToast from '../../components/AppToast';
import ReelsFeedScreen from '../reels/ReelsFeedScreen';

interface ProfileScreenProps {
  onCreatePost?: () => void;
  onEditProfile?: () => void;
  onShareProfile?: () => void;
  onOpenFollowers?: () => void;
  onOpenFollowing?: () => void;
  onOpenStory?: () => void;
  onCreateStory?: () => void;
  onOpenInsights?: () => void;
  onOpenMenu?: () => void;
  onToggleTheme?: () => void;
}

function FullscreenReelModal({
  uri,
  onClose,
}: {
  uri: string | null;
  onClose: () => void;
}) {
  const [muted, setMuted] = useState(false);
  const player = useVideoPlayer(uri || '', (p) => {
    p.loop = true;
    p.muted = false;
    if (uri) p.play();
  });

  useEffect(() => {
    player.muted = muted;
  }, [muted, player]);

  useEffect(() => {
    if (uri) {
      player.play();
    } else {
      try {
        player.pause();
      } catch {}
    }
  }, [uri, player]);

  return (
    <Modal visible={Boolean(uri)} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: '#000000', justifyContent: 'center' }}>
        {uri ? (
          Platform.OS === 'web' ? (
            React.createElement('video', {
              src: uri,
              autoPlay: true,
              loop: true,
              playsInline: true,
              muted,
              style: { width: '100%', height: '100%', objectFit: 'cover' },
            })
          ) : (
            <VideoView
              style={{ width: '100%', height: '100%' }}
              player={player}
              contentFit="cover"
              nativeControls={false}
            />
          )
        ) : null}

        <TouchableOpacity
          onPress={onClose}
          activeOpacity={0.8}
          style={{
            position: 'absolute',
            top: 48,
            right: 16,
            width: 38,
            height: 38,
            borderRadius: 19,
            backgroundColor: 'rgba(0,0,0,0.55)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X color="#FFFFFF" size={22} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setMuted((prev) => !prev)}
          activeOpacity={0.8}
          style={{
            position: 'absolute',
            bottom: 36,
            right: 16,
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 999,
            backgroundColor: 'rgba(0,0,0,0.55)',
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '700' }}>
            {muted ? 'Unmute' : 'Mute'}
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

export default function ProfileScreen({
  onCreatePost,
  onEditProfile,
  onShareProfile,
  onOpenFollowers,
  onOpenFollowing,
  onOpenStory,
  onCreateStory,
  onOpenInsights,
  onOpenMenu,
  onToggleTheme,
}: ProfileScreenProps) {
  const [activeTab, setActiveTab] = useState<'grid' | 'reels' | 'tagged'>(
    'grid'
  );
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [videoViewerUri, setVideoViewerUri] = useState<string | null>(null);
  const [profile, setProfile] = useState<SessionUser | null>(
    getAuthSession().user
  );
  const [loading, setLoading] = useState(!getAuthSession().user);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchProfile = async (isRefresh = false) => {
    const session = getAuthSession();
    const headers: Record<string, string> = {};
    if (session.accessToken) {
      headers.Authorization = `Bearer ${session.accessToken}`;
    }
    const query =
      !session.accessToken && session.email
        ? `?email=${encodeURIComponent(session.email)}`
        : '';

    if (!session.accessToken && !session.email) {
      setLoading(false);
      setRefreshing(false);
      return;
    }

    if (isRefresh) setRefreshing(true);
    try {
      const res = await apiRequest<{ user: SessionUser }>(
        `/api/auth/me${query}`,
        { headers }
      );
      if (res.data?.user) {
        setProfile(res.data.user);
        setAuthSession({ user: res.data.user });
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not load profile.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const displayName = profile?.fullName || '';
  const handle = profile?.username || '';
  const postsCount = profile?.postsCount ?? 0;
  const followersCount = profile?.followersCount ?? 0;
  const followingCount = profile?.followingCount ?? 0;
  const parseMediaList = (raw: string): string[] => {
    if (!raw) return [];
    if (raw.startsWith('[')) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter((u): u is string => typeof u === 'string' && u.length > 0 && !u.startsWith('blob:'));
        }
      } catch {
        // Fallback
      }
    }
    return raw.startsWith('blob:') ? [] : [raw];
  };

  const isVideoUri = (uri: string): boolean => {
    const lower = uri.toLowerCase();
    return (
      lower.startsWith('data:video/') ||
      lower.endsWith('.mp4') ||
      lower.endsWith('.mov') ||
      lower.endsWith('.webm') ||
      lower.includes('/video/')
    );
  };

  const parsedPosts = (profile?.posts ?? [])
    .filter((p) => p.type !== 'draft')
    .map((p) => {
      const media = parseMediaList(p.imageUrl);
      const cover = media[0] || '';
      return {
        id: p.id,
        type: p.type,
        uri: cover,
        mediaCount: media.length,
        isVideo: cover ? isVideoUri(cover) : false,
      };
    })
    .filter((p) => Boolean(p.uri))
    .filter((p) => {
      if (activeTab === 'reels') return p.type === 'reel' || p.isVideo;
      if (activeTab === 'tagged') return false;
      return true;
    });

  const gridPosts = parsedPosts.map((p) => ({ uri: p.uri }));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppToast
        visible={Boolean(error)}
        message={error}
        onDismiss={() => setError('')}
      />
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.username}>{handle || displayName || 'Profile'}</Text>
          {profile?.isVerified ? (
            <BadgeCheck color={colors.primary} size={17} strokeWidth={2.2} />
          ) : null}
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
            onPress={onCreatePost}
            activeOpacity={0.7}
            accessibilityLabel="Create post"
          >
            <PlusSquare
              color={colors.textPrimary}
              size={20}
              strokeWidth={1.75}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenMenu}
            activeOpacity={0.7}
            accessibilityLabel="Open menu"
          >
            <Menu color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchProfile(true)}
            tintColor={colors.primary}
          />
        }
      >
        {loading ? (
          <View style={{ paddingVertical: 48, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : (
          <>
            {/* Avatar + Stats */}
            <View style={styles.topSection}>
              <View style={styles.profileRow}>
                <View style={[styles.avatarRing, { alignItems: 'center', justifyContent: 'center' }]}>
                  {profile?.avatarUrl && !profile.avatarUrl.startsWith('blob:') ? (
                    <Image
                      source={{ uri: profile.avatarUrl }}
                      style={styles.avatarImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={[styles.avatarImage, { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card }]}>
                      <User color={colors.textSecondary} size={34} strokeWidth={1.75} />
                    </View>
                  )}
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{postsCount}</Text>
                    <Text style={styles.statLabel}>Posts</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.statItem}
                    onPress={onOpenFollowers}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.statNumber}>{followersCount}</Text>
                    <Text style={styles.statLabel}>Followers</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.statItem}
                    onPress={onOpenFollowing}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.statNumber}>{followingCount}</Text>
                    <Text style={styles.statLabel}>Following</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Bio Block */}
              <View style={styles.bioBlock}>
                {displayName ? (
                  <Text style={styles.displayName}>{displayName}</Text>
                ) : null}
                {handle ? (
                  <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: -2 }}>
                    @{handle}
                  </Text>
                ) : null}
                {profile?.bio ? (
                  <Text style={styles.bioText}>{profile.bio}</Text>
                ) : null}
                {profile?.website ? (
                  <Text style={styles.linkText}>{profile.website}</Text>
                ) : null}
              </View>

              {/* Action Buttons */}
              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={onEditProfile}
                  activeOpacity={0.8}
                >
                  <Text style={styles.actionButtonText}>Edit Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={onShareProfile}
                  activeOpacity={0.8}
                >
                  <Text style={styles.actionButtonText}>Share Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.insightsButton}
                  onPress={onOpenInsights}
                  activeOpacity={0.8}
                >
                  <TrendingUp
                    color={colors.textPrimary}
                    size={18}
                    strokeWidth={1.75}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Instagram-style Complete Your Profile Progress */}
            {/* Story Highlights */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.highlightsRow}
            >
              <TouchableOpacity
                style={styles.highlightItem}
                onPress={onCreateStory}
                activeOpacity={0.8}
              >
                <View style={styles.highlightRing}>
                  <View style={styles.highlightNew}>
                    <Plus color={colors.textPrimary} size={22} />
                  </View>
                </View>
                <Text style={styles.highlightLabel} numberOfLines={1}>
                  New
                </Text>
              </TouchableOpacity>
            </ScrollView>

            {/* Content Tabs */}
            <View style={styles.tabsRow}>
              <TouchableOpacity
                style={[styles.tabItem, activeTab === 'grid' && styles.tabActive]}
                onPress={() => setActiveTab('grid')}
                activeOpacity={0.75}
              >
                <LayoutGrid
                  color={
                    activeTab === 'grid' ? colors.primary : colors.textSecondary
                  }
                  size={20}
                  strokeWidth={1.75}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.tabItem, activeTab === 'reels' && styles.tabActive]}
                onPress={() => setActiveTab('reels')}
                activeOpacity={0.75}
              >
                <Film
                  color={
                    activeTab === 'reels' ? colors.primary : colors.textSecondary
                  }
                  size={20}
                  strokeWidth={1.75}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.tabItem, activeTab === 'tagged' && styles.tabActive]}
                onPress={() => setActiveTab('tagged')}
                activeOpacity={0.75}
              >
                <UserSquare2
                  color={
                    activeTab === 'tagged' ? colors.primary : colors.textSecondary
                  }
                  size={20}
                  strokeWidth={1.75}
                />
              </TouchableOpacity>
            </View>

            {/* 3-Column Post Grid */}
            {gridPosts.length === 0 ? (
              <View style={{ paddingVertical: 48, alignItems: 'center', gap: 6 }}>
                <Text style={{ fontSize: 15, fontWeight: '600', color: colors.textPrimary }}>
                  No posts yet
                </Text>
                <Text style={{ fontSize: 13, color: colors.textSecondary }}>
                  Share your first photo or reel to see it here.
                </Text>
              </View>
            ) : (
              <View style={styles.grid}>
                {parsedPosts.map((item, index) => (
                  <TouchableOpacity
                    key={item.id || index}
                    style={styles.gridItem}
                    onPress={() => {
                      if (item.isVideo) {
                        setVideoViewerUri(item.uri);
                      } else {
                        setViewerIndex(index);
                      }
                    }}
                    activeOpacity={0.85}
                  >
                    <View style={styles.gridInner}>
                      {item.isVideo ? (
                        Platform.OS === 'web' ? (
                          React.createElement('video', {
                            src: item.uri,
                            muted: true,
                            playsInline: true,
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
                            }}
                          >
                            <Film color="#FFFFFF" size={24} strokeWidth={1.8} />
                          </View>
                        )
                      ) : (
                        <Image
                          source={{ uri: item.uri }}
                          style={styles.gridImage}
                          resizeMode="cover"
                        />
                      )}
                      {(item.mediaCount > 1 || item.isVideo) && (
                        <View
                          style={{
                            position: 'absolute',
                            top: 6,
                            right: 6,
                            backgroundColor: 'rgba(31, 27, 23, 0.65)',
                            borderRadius: 6,
                            padding: 4,
                          }}
                        >
                          {item.isVideo ? (
                            <Film color="#FFFFFF" size={13} strokeWidth={2} />
                          ) : (
                            <Layers color="#FFFFFF" size={13} strokeWidth={2} />
                          )}
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Instagram-style Complete Your Profile Progress (Bottom) */}
            {(() => {
              const hasAvatar = Boolean(
                profile?.avatarUrl && !profile.avatarUrl.startsWith('blob:')
              );
              const hasBio = Boolean(profile?.bio?.trim());
              const hasPost = postsCount > 0;
              const hasFollowing = followingCount > 0;
              const steps = [
                {
                  id: 'photo',
                  title: 'Add profile photo',
                  done: hasAvatar,
                  cta: 'Add photo',
                  Icon: Camera,
                  onPress: onEditProfile,
                },
                {
                  id: 'bio',
                  title: 'Add your bio',
                  done: hasBio,
                  cta: 'Add bio',
                  Icon: FileText,
                  onPress: onEditProfile,
                },
                {
                  id: 'post',
                  title: 'Create first post',
                  done: hasPost,
                  cta: 'Share post',
                  Icon: PlusSquare,
                  onPress: onCreatePost,
                },
                {
                  id: 'follow',
                  title: 'Follow someone',
                  done: hasFollowing,
                  cta: 'Find people',
                  Icon: UserPlus,
                  onPress: onOpenFollowing,
                },
              ];
              const doneCount = steps.filter((s) => s.done).length;

              return (
                <View style={{ paddingTop: spacing.md, paddingBottom: spacing.xl, gap: spacing.sm }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingHorizontal: spacing.md,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 15,
                        fontWeight: '700',
                        color: colors.textPrimary,
                      }}
                    >
                      Complete your profile
                    </Text>
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '600',
                        color: '#1E7F34',
                      }}
                    >
                      {doneCount} of {steps.length} complete
                    </Text>
                  </View>

                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{
                      paddingHorizontal: spacing.md,
                      gap: spacing.sm,
                    }}
                  >
                    {steps.map(({ id, title, done, cta, Icon, onPress }) => (
                      <TouchableOpacity
                        key={id}
                        activeOpacity={0.8}
                        onPress={onPress}
                        style={{
                          width: 148,
                          backgroundColor: done ? '#ECFDF3' : colors.surface,
                          borderWidth: 1,
                          borderColor: done ? '#BFE6CC' : colors.border,
                          borderRadius: 12,
                          padding: 12,
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <View
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 22,
                            backgroundColor: done ? '#D1FAE5' : '#FCF2EB',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {done ? (
                            <CheckCircle2
                              color="#1E7F34"
                              size={22}
                              strokeWidth={2}
                            />
                          ) : (
                            <Icon
                              color={colors.primary}
                              size={20}
                              strokeWidth={1.85}
                            />
                          )}
                        </View>
                        <Text
                          style={{
                            fontSize: 13,
                            fontWeight: '700',
                            color: colors.textPrimary,
                            textAlign: 'center',
                          }}
                          numberOfLines={1}
                        >
                          {title}
                        </Text>
                        <View
                          style={{
                            width: '100%',
                            paddingVertical: 6,
                            borderRadius: 8,
                            backgroundColor: done ? '#FFFFFF' : colors.primary,
                            borderWidth: done ? 1 : 0,
                            borderColor: '#BFE6CC',
                            alignItems: 'center',
                          }}
                        >
                          <Text
                            style={{
                              fontSize: 12,
                              fontWeight: '600',
                              color: done ? '#1E7F34' : colors.buttonText,
                            }}
                          >
                            {done ? 'Done' : cta}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              );
            })()}
          </>
        )}
      </ScrollView>

      <ImageViewerModal
        visible={viewerIndex !== null}
        images={gridPosts}
        initialIndex={viewerIndex ?? 0}
        onClose={() => setViewerIndex(null)}
      />

      <Modal
        visible={Boolean(videoViewerUri)}
        animationType="slide"
        onRequestClose={() => setVideoViewerUri(null)}
      >
        <View style={{ flex: 1, backgroundColor: '#1F1B17' }}>
          <ReelsFeedScreen onOpenProfile={() => setVideoViewerUri(null)} />
          <TouchableOpacity
            onPress={() => setVideoViewerUri(null)}
            activeOpacity={0.8}
            style={{
              position: 'absolute',
              top: 48,
              left: 16,
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: 'rgba(0,0,0,0.55)',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 50,
            }}
          >
            <ArrowLeft color="#FFFFFF" size={20} strokeWidth={2.2} />
          </TouchableOpacity>
        </View>
      </Modal>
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
    gap: 6,
  },
  username: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  headerRight: {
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
  },
  topSection: {
    padding: spacing.md,
    gap: spacing.md,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  avatarRing: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.primary,
    padding: 2,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  statsRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    gap: 2,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 22,
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  bioBlock: {
    gap: 2,
  },
  displayName: {
    ...typography.button,
    fontSize: 15,
    color: colors.textPrimary,
  },
  roleText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#006A61',
  },
  bioText: {
    ...typography.body,
    color: colors.textPrimary,
    marginTop: 2,
  },
  linkText: {
    ...typography.mono,
    color: colors.primary,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
    height: 36,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  insightsButton: {
    width: 36,
    height: 36,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightsRow: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.md,
  },
  highlightItem: {
    alignItems: 'center',
    gap: 6,
    width: 64,
  },
  highlightRing: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 2,
    overflow: 'hidden',
  },
  highlightImage: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  highlightNew: {
    flex: 1,
    borderRadius: radius.full,
    backgroundColor: '#FCF2EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightLabel: {
    fontSize: 12,
    color: colors.textPrimary,
  },
  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: 0,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  tabItem: {
    flex: 1,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 0,
    paddingBottom: spacing.md,
  },
  gridItem: {
    width: '33.3333%',
    aspectRatio: 4 / 5,
    padding: 1,
  },
  gridInner: {
    flex: 1,
    backgroundColor: '#F6ECE6',
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
});
