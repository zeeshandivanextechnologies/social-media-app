import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  Modal,
  Platform,
  ScrollView,
  Share as RNShare,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  Contrast,
  Film,
  Layers,
  LayoutGrid,
  Link2,
  Mail,
  MoreHorizontal,
  Phone,
  Share,
  ShieldBan,
  Flag,
  User,
  UserPlus,
  UserSquare2,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import UnfollowModal from '../../components/UnfollowModal';
import ImageViewerModal from '../../components/ImageViewerModal';

interface OtherUserProfileScreenProps {
  userId?: string;
  username?: string;
  onBack?: () => void;
  onMessage?: () => void;
  onOpenStory?: () => void;
  onOpenMutualFriends?: () => void;
  onToggleTheme?: () => void;
}

interface PublicProfileResponse {
  user: {
    id: string;
    fullName: string;
    username: string | null;
    email?: string | null;
    phone?: string | null;
    bio: string | null;
    website: string | null;
    avatarUrl: string | null;
    isVerified?: boolean;
  };
  followersCount: number;
  followingCount: number;
  postsCount: number;
  isFollowing: boolean;
  posts: Array<{
    id: string;
    imageUrl: string;
    caption: string | null;
    location: string | null;
    type: string;
    createdAt: string;
  }>;
}

function parseMediaList(raw: string): string[] {
  if (!raw) return [];
  if (raw.startsWith('[')) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (u): u is string =>
            typeof u === 'string' && u.length > 0 && !u.startsWith('blob:')
        );
      }
    } catch {
      // Fallback
    }
  }
  return raw.startsWith('blob:') ? [] : [raw];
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

export default function OtherUserProfileScreen({
  userId,
  username,
  onBack,
  onMessage,
  onToggleTheme,
}: OtherUserProfileScreenProps) {
  const [profile, setProfile] = useState<PublicProfileResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [showUnfollowModal, setShowUnfollowModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showMoreModal, setShowMoreModal] = useState(false);
  const [showAvatarPreview, setShowAvatarPreview] = useState(false);
  const [activeTab, setActiveTab] = useState<'grid' | 'reels' | 'tagged'>(
    'grid'
  );
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const loadProfile = useCallback(async () => {
    const viewerEmail =
      getAuthSession().email || getAuthSession().user?.email || '';
    const params = new URLSearchParams();
    if (userId) params.set('userId', userId);
    else if (username) params.set('username', username);
    if (viewerEmail) params.set('viewerEmail', viewerEmail);

    try {
      const res = await apiRequest<PublicProfileResponse>(
        `/api/auth/public-profile?${params.toString()}`
      );
      if (res.data) {
        setProfile(res.data);
        setIsFollowing(Boolean(res.data.isFollowing));
        setFollowersCount(res.data.followersCount ?? 0);
      }
    } catch {
      // Keep current state
    } finally {
      setLoading(false);
    }
  }, [userId, username]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleToggleFollow = async () => {
    const targetId = profile?.user?.id;
    const viewerEmail = getAuthSession().email || getAuthSession().user?.email;
    if (!targetId || !viewerEmail) return;

    const next = !isFollowing;
    setIsFollowing(next);
    setFollowersCount((c) => (next ? c + 1 : Math.max(0, c - 1)));

    try {
      const res = await apiRequest<{ isFollowing: boolean }>(
        '/api/auth/toggle-follow',
        {
          method: 'POST',
          body: JSON.stringify({
            followerEmail: viewerEmail,
            targetUserId: targetId,
          }),
        }
      );
      if (typeof res.data?.isFollowing === 'boolean') {
        setIsFollowing(res.data.isFollowing);
      }
    } catch {
      loadProfile();
    }
  };

  const user = profile?.user;
  const avatarUri =
    user?.avatarUrl && !user.avatarUrl.startsWith('blob:')
      ? user.avatarUrl
      : null;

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

  const viewerImages = parsedPosts.map((p) => ({ uri: p.uri }));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header */}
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
          <Text style={styles.username}>
            {user?.username || user?.fullName || 'Profile'}
          </Text>
          {user?.isVerified ? (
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
            activeOpacity={0.7}
            accessibilityLabel="Notifications"
          >
            <Bell color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setShowMoreModal(true)}
            activeOpacity={0.7}
            accessibilityLabel="More options"
          >
            <MoreHorizontal
              color={colors.textPrimary}
              size={20}
              strokeWidth={1.75}
            />
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.topSection}>
            {/* Avatar + Stats */}
            <View style={styles.profileRow}>
              <TouchableOpacity
                style={styles.avatarRing}
                activeOpacity={0.85}
                onPress={() => avatarUri && setShowAvatarPreview(true)}
              >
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
                      backgroundColor: '#F6ECE6',
                      borderRadius: radius.full,
                    }}
                  >
                    <User
                      color={colors.textSecondary}
                      size={34}
                      strokeWidth={1.7}
                    />
                  </View>
                )}
              </TouchableOpacity>

              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>
                    {profile?.postsCount ?? 0}
                  </Text>
                  <Text style={styles.statLabel}>Posts</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{followersCount}</Text>
                  <Text style={styles.statLabel}>Followers</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>
                    {profile?.followingCount ?? 0}
                  </Text>
                  <Text style={styles.statLabel}>Following</Text>
                </View>
              </View>
            </View>

            {/* Bio Block */}
            <View style={styles.bioBlock}>
              <Text style={styles.displayName}>
                {user?.fullName || 'Kanso User'}
              </Text>
              {user?.username ? (
                <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: -2 }}>
                  @{user.username}
                </Text>
              ) : null}
              {user?.bio ? (
                <Text style={styles.bioText}>{user.bio}</Text>
              ) : null}
              {user?.website ? (
                <Text style={[styles.bioText, { color: colors.primary }]}>
                  {user.website}
                </Text>
              ) : null}
            </View>

            {/* Action Buttons */}
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={[
                  styles.followButton,
                  isFollowing && styles.followButtonOutline,
                ]}
                onPress={() => {
                  if (isFollowing) {
                    setShowUnfollowModal(true);
                  } else {
                    handleToggleFollow();
                  }
                }}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.followButtonText,
                    isFollowing && styles.followButtonTextOutline,
                  ]}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </Text>
              </TouchableOpacity>

              <UnfollowModal
                visible={showUnfollowModal}
                username={user?.username || user?.fullName || ''}
                displayName={user?.fullName || ''}
                avatar={avatarUri ? { uri: avatarUri } : undefined}
                onConfirm={() => {
                  setShowUnfollowModal(false);
                  handleToggleFollow();
                }}
                onCancel={() => setShowUnfollowModal(false)}
              />

              <TouchableOpacity
                style={styles.messageButton}
                onPress={onMessage}
                activeOpacity={0.8}
              >
                <Text style={styles.messageButtonText}>Message</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.messageButton}
                onPress={() => setShowContactModal(true)}
                activeOpacity={0.8}
              >
                <Text style={styles.messageButtonText}>Contact</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.addFriendButton} activeOpacity={0.8}>
                <UserPlus
                  color={colors.textPrimary}
                  size={18}
                  strokeWidth={1.75}
                />
              </TouchableOpacity>
            </View>
          </View>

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

          {/* 3-Column Instagram-Style Grid */}
          {parsedPosts.length === 0 ? (
            <View style={{ paddingVertical: 48, alignItems: 'center', gap: 6 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: colors.textPrimary }}>
                No posts yet
              </Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {parsedPosts.map((item, index) => (
                <TouchableOpacity
                  key={item.id || index}
                  style={styles.gridItem}
                  onPress={() => setViewerIndex(index)}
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
        </ScrollView>
      )}

      <ImageViewerModal
        visible={viewerIndex !== null}
        images={viewerImages}
        initialIndex={viewerIndex ?? 0}
        onClose={() => setViewerIndex(null)}
      />

      {/* Instagram-style Fullscreen Avatar Preview */}
      <Modal
        visible={showAvatarPreview && Boolean(avatarUri)}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAvatarPreview(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowAvatarPreview(false)}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0, 0, 0, 0.82)',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 32,
            }}
          >
            {avatarUri ? (
              <Image
                source={{ uri: avatarUri }}
                style={{
                  width: 260,
                  height: 260,
                  borderRadius: 130,
                  borderWidth: 2,
                  borderColor: 'rgba(255,255,255,0.25)',
                }}
                resizeMode="cover"
              />
            ) : null}
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Instagram-style Contact Bottom Sheet */}
      <Modal
        visible={showContactModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowContactModal(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowContactModal(false)}>
          <View style={styles.contactBackdrop}>
            <TouchableWithoutFeedback>
              <View style={styles.contactSheet}>
                <View style={styles.contactHandle} />
                <View style={styles.contactHeader}>
                  <Text style={styles.contactTitle}>Contact</Text>
                  <TouchableOpacity
                    onPress={() => setShowContactModal(false)}
                    activeOpacity={0.7}
                  >
                    <X color={colors.textPrimary} size={20} />
                  </TouchableOpacity>
                </View>

                {user?.email ? (
                  <TouchableOpacity
                    style={styles.contactRow}
                    activeOpacity={0.75}
                    onPress={() => {
                      setShowContactModal(false);
                      Linking.openURL(`mailto:${user.email}`).catch(() => { });
                    }}
                  >
                    <View style={styles.contactIconBox}>
                      <Mail color={colors.primary} size={19} strokeWidth={1.85} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.contactLabel}>Email</Text>
                      <Text style={styles.contactValue}>{user.email}</Text>
                    </View>
                  </TouchableOpacity>
                ) : null}

                {user?.phone ? (
                  <TouchableOpacity
                    style={[
                      styles.contactRow,
                      user?.email ? styles.contactDivider : null,
                    ]}
                    activeOpacity={0.75}
                    onPress={() => {
                      setShowContactModal(false);
                      Linking.openURL(`tel:${user.phone}`).catch(() => { });
                    }}
                  >
                    <View style={styles.contactIconBox}>
                      <Phone color={colors.primary} size={19} strokeWidth={1.85} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.contactLabel}>Phone</Text>
                      <Text style={styles.contactValue}>{user.phone}</Text>
                    </View>
                  </TouchableOpacity>
                ) : null}

                {!user?.email && !user?.phone ? (
                  <Text style={styles.contactEmpty}>
                    No contact details provided.
                  </Text>
                ) : null}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Instagram-style More Options Bottom Sheet */}
      <Modal
        visible={showMoreModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMoreModal(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowMoreModal(false)}>
          <View style={styles.contactBackdrop}>
            <TouchableWithoutFeedback>
              <View style={styles.contactSheet}>
                <View style={styles.contactHandle} />
                <View style={styles.contactHeader}>
                  <Text style={styles.contactTitle}>
                    @{user?.username || user?.fullName || 'profile'}
                  </Text>
                  <TouchableOpacity
                    onPress={() => setShowMoreModal(false)}
                    activeOpacity={0.7}
                  >
                    <X color={colors.textPrimary} size={20} />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={styles.contactRow}
                  activeOpacity={0.75}
                  onPress={async () => {
                    setShowMoreModal(false);
                    const url = `https://kanso.app/${user?.username || user?.id || ''}`;
                    if (
                      Platform.OS === 'web' &&
                      typeof navigator !== 'undefined' &&
                      navigator.clipboard
                    ) {
                      try {
                        await navigator.clipboard.writeText(url);
                      } catch { }
                    }
                  }}
                >
                  <View style={styles.contactIconBox}>
                    <Link2 color={colors.textPrimary} size={19} strokeWidth={1.85} />
                  </View>
                  <Text style={styles.contactValue}>Copy profile URL</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.contactRow, styles.contactDivider]}
                  activeOpacity={0.75}
                  onPress={async () => {
                    setShowMoreModal(false);
                    const url = `https://kanso.app/${user?.username || user?.id || ''}`;
                    try {
                      await RNShare.share({
                        message: `Check out @${user?.username || user?.fullName} on Kanso: ${url}`,
                        url,
                      });
                    } catch { }
                  }}
                >
                  <View style={styles.contactIconBox}>
                    <Share color={colors.textPrimary} size={19} strokeWidth={1.85} />
                  </View>
                  <Text style={styles.contactValue}>Share this profile</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.contactRow, styles.contactDivider]}
                  activeOpacity={0.75}
                  onPress={() => {
                    setShowMoreModal(false);
                    onMessage?.();
                  }}
                >
                  <View style={styles.contactIconBox}>
                    <Mail color={colors.textPrimary} size={19} strokeWidth={1.85} />
                  </View>
                  <Text style={styles.contactValue}>Send message</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.contactRow, styles.contactDivider]}
                  activeOpacity={0.75}
                  onPress={() => setShowMoreModal(false)}
                >
                  <View style={styles.contactIconBox}>
                    <Flag color="#B91C1C" size={19} strokeWidth={1.85} />
                  </View>
                  <Text style={[styles.contactValue, { color: '#B91C1C' }]}>
                    Report profile
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.contactRow, styles.contactDivider]}
                  activeOpacity={0.75}
                  onPress={() => setShowMoreModal(false)}
                >
                  <View style={styles.contactIconBox}>
                    <ShieldBan color="#B91C1C" size={19} strokeWidth={1.85} />
                  </View>
                  <Text style={[styles.contactValue, { color: '#B91C1C' }]}>
                    Block @{user?.username || 'user'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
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
    borderColor: '#006A61',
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
    gap: 4,
  },
  displayName: {
    ...typography.button,
    fontSize: 15,
    color: colors.textPrimary,
  },
  bioText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  mutualRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 4,
  },
  mutualAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mutualAvatar: {
    width: 22,
    height: 22,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.background,
  },
  mutualAvatarOverlap: {
    marginLeft: -8,
  },
  mutualText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  mutualBold: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  followButton: {
    flex: 1,
    height: 36,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  followButtonOutline: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  followButtonText: {
    ...typography.caption,
    color: colors.buttonText,
  },
  followButtonTextOutline: {
    color: colors.textPrimary,
  },
  messageButton: {
    flex: 1,
    height: 36,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageButtonText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  addFriendButton: {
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
    paddingBottom: spacing.lg,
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
  contactBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    justifyContent: 'flex-end',
  },
  contactSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 10,
    gap: 4,
  },
  contactHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D8C7C0',
    marginBottom: 10,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E4DF',
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  contactDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  contactIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FCF2EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  contactValue: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
    // marginTop: 1,
  },
  contactEmpty: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 20,
  },
});
