import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Search, User } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import RemoveFollowerModal from '../../components/RemoveFollowerModal';
import AppToast, { ToastType } from '../../components/AppToast';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

interface FollowersFollowingScreenProps {
  initialTab?: 'followers' | 'following';
  onBack?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

interface ConnectionUser {
  id: string;
  fullName: string;
  username: string | null;
  avatarUrl: string | null;
  isVerified?: boolean;
  isFollowingBack?: boolean;
  isFollowing?: boolean;
}

interface ConnectionsResponse {
  user: {
    id: string;
    username: string | null;
    fullName: string;
    email: string;
  };
  followers: ConnectionUser[];
  following: ConnectionUser[];
  followersCount: number;
  followingCount: number;
}

export default function FollowersFollowingScreen({
  initialTab = 'followers',
  onBack,
  onOpenProfile,
  onToggleTheme,
}: FollowersFollowingScreenProps) {
  const session = getAuthSession();
  const [activeTab, setActiveTab] = useState<'followers' | 'following'>(
    initialTab
  );
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [loading, setLoading] = useState(true);
  const [headerHandle, setHeaderHandle] = useState(
    session.user?.username || session.user?.fullName || 'Profile'
  );
  const [followers, setFollowers] = useState<ConnectionUser[]>([]);
  const [following, setFollowing] = useState<ConnectionUser[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [selectedToRemove, setSelectedToRemove] =
    useState<ConnectionUser | null>(null);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: ToastType;
  }>({ visible: false, message: '', type: 'info' });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ visible: true, message, type });
  };

  const loadConnections = useCallback(async () => {
    const email = getAuthSession().email || getAuthSession().user?.email;
    if (!email) {
      setLoading(false);
      return;
    }

    try {
      const res = await apiRequest<ConnectionsResponse>(
        `/api/auth/connections?email=${encodeURIComponent(email)}`
      );
      if (res.data) {
        setHeaderHandle(
          res.data.user.username || res.data.user.fullName || 'Profile'
        );
        setFollowers(res.data.followers || []);
        setFollowing(res.data.following || []);
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Could not load connections.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConnections();
  }, [loadConnections]);

  const activeList = activeTab === 'followers' ? followers : following;
  const filtered = activeList.filter((u) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      u.fullName.toLowerCase().includes(q) ||
      (u.username || '').toLowerCase().includes(q)
    );
  });

  const handleToggleFollow = async (target: ConnectionUser) => {
    const email = getAuthSession().email || getAuthSession().user?.email;
    if (!email || busyId) return;

    setBusyId(target.id);
    try {
      const res = await apiRequest<{ isFollowing: boolean }>(
        '/api/auth/toggle-follow',
        {
          method: 'POST',
          body: JSON.stringify({
            followerEmail: email,
            targetUserId: target.id,
          }),
        }
      );

      const nowFollowing = Boolean(res.data?.isFollowing);
      if (activeTab === 'followers') {
        setFollowers((prev) =>
          prev.map((u) =>
            u.id === target.id ? { ...u, isFollowingBack: nowFollowing } : u
          )
        );
        if (nowFollowing) {
          setFollowing((prev) =>
            prev.some((u) => u.id === target.id)
              ? prev
              : [{ ...target, isFollowing: true }, ...prev]
          );
        } else {
          setFollowing((prev) => prev.filter((u) => u.id !== target.id));
        }
      } else {
        if (!nowFollowing) {
          setFollowing((prev) => prev.filter((u) => u.id !== target.id));
          setFollowers((prev) =>
            prev.map((u) =>
              u.id === target.id ? { ...u, isFollowingBack: false } : u
            )
          );
        }
      }
      showToast(
        nowFollowing
          ? `Following @${target.username || target.fullName}`
          : `Unfollowed @${target.username || target.fullName}`,
        'success'
      );
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to update follow status.';
      showToast(msg, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmRemove = async () => {
    const target = selectedToRemove;
    setSelectedToRemove(null);
    const email = getAuthSession().email || getAuthSession().user?.email;
    if (!target || !email) return;

    setBusyId(target.id);
    try {
      await apiRequest('/api/auth/remove-follower', {
        method: 'POST',
        body: JSON.stringify({
          email,
          targetUserId: target.id,
        }),
      });
      setFollowers((prev) => prev.filter((u) => u.id !== target.id));
      showToast('Follower removed.', 'success');
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Failed to remove follower.';
      showToast(msg, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const isValidAvatar = (url?: string | null) =>
    Boolean(url && !url.startsWith('blob:'));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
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
          <Text style={styles.headerTitle}>{headerHandle}</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Segmented Tabs */}
        <View style={styles.tabTrack}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'followers' && styles.tabActive]}
            onPress={() => setActiveTab('followers')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'followers' && styles.tabTextActive,
              ]}
            >
              {followers.length} Followers
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'following' && styles.tabActive]}
            onPress={() => setActiveTab('following')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'following' && styles.tabTextActive,
              ]}
            >
              {following.length} Following
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search Input */}
        <View
          style={[
            styles.searchBox,
            isSearchFocused && styles.searchBoxFocused,
          ]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.75} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder={
              activeTab === 'followers'
                ? 'Search followers...'
                : 'Search following...'
            }
            placeholderTextColor="#6B7280"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </View>

        {/* Users List Card */}
        {loading ? (
          <View style={styles.stateBox}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : filtered.length === 0 ? (
          <View style={styles.stateBox}>
            <Text style={styles.emptyTitle}>
              {query.trim()
                ? 'No matching users'
                : activeTab === 'followers'
                ? 'No followers yet'
                : 'Not following anyone yet'}
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            {filtered.map((user, index) => {
              const isBusy = busyId === user.id;
              const isFollowerTab = activeTab === 'followers';
              const showFollowBack = isFollowerTab && !user.isFollowingBack;

              return (
                <View
                  key={user.id}
                  style={[styles.row, index > 0 && styles.rowDivider]}
                >
                  <TouchableOpacity
                    style={styles.userLeft}
                    onPress={onOpenProfile}
                    activeOpacity={0.75}
                  >
                    {isValidAvatar(user.avatarUrl) ? (
                      <Image
                        source={{ uri: user.avatarUrl as string }}
                        style={styles.avatar}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={[styles.avatar, styles.avatarPlaceholder]}>
                        <User
                          color={colors.textSecondary}
                          size={20}
                          strokeWidth={1.8}
                        />
                      </View>
                    )}
                    <View style={styles.userMeta}>
                      <Text style={styles.userName} numberOfLines={1}>
                        {user.fullName}
                      </Text>
                      <Text style={styles.userHandle} numberOfLines={1}>
                        @{user.username || 'user'}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  {isFollowerTab ? (
                    <TouchableOpacity
                      style={
                        showFollowBack
                          ? styles.followBackButton
                          : styles.removeButton
                      }
                      disabled={isBusy}
                      onPress={() =>
                        showFollowBack
                          ? handleToggleFollow(user)
                          : setSelectedToRemove(user)
                      }
                      activeOpacity={0.8}
                    >
                      <Text
                        style={
                          showFollowBack
                            ? styles.followBackText
                            : styles.removeText
                        }
                      >
                        {isBusy
                          ? '...'
                          : showFollowBack
                          ? 'Follow Back'
                          : 'Remove'}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={styles.removeButton}
                      disabled={isBusy}
                      onPress={() => handleToggleFollow(user)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.removeText}>
                        {isBusy ? '...' : 'Following'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <RemoveFollowerModal
        visible={!!selectedToRemove}
        username={selectedToRemove?.username || selectedToRemove?.fullName || ''}
        avatar={
          isValidAvatar(selectedToRemove?.avatarUrl)
            ? { uri: selectedToRemove?.avatarUrl as string }
            : require('../../../assets/user_02.jpg')
        }
        onConfirm={handleConfirmRemove}
        onCancel={() => setSelectedToRemove(null)}
      />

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
    gap: spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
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
    paddingVertical: 8,
    borderRadius: radius.full,
    alignItems: 'center',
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    ...typography.body,
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    gap: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  userLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  avatarPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  userMeta: {
    flex: 1,
  },
  stateBox: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  userName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  userHandle: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  removeButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  removeText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  followBackButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  followBackText: {
    ...typography.caption,
    color: colors.buttonText,
  },
});
