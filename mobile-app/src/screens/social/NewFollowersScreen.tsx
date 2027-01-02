import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ChevronRight, Contrast, User, Users } from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

interface FollowerUser {
  id: string;
  fullName: string | null;
  username: string | null;
  avatarUrl: string | null;
}

interface NewFollowersScreenProps {
  onBack?: () => void;
  onOpenFollowRequests?: () => void;
  onOpenProfile?: (userId?: string) => void;
  onMessage?: () => void;
  onToggleTheme?: () => void;
}

export default function NewFollowersScreen({
  onBack,
  onOpenFollowRequests,
  onOpenProfile,
  onToggleTheme,
}: NewFollowersScreenProps) {
  const [followers, setFollowers] = useState<FollowerUser[]>([]);
  const [followingIds, setFollowingIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        if (!email) {
          setFollowers([]);
          return;
        }
        const res = await apiRequest<{
          followers?: FollowerUser[];
          following?: FollowerUser[];
        }>(`/api/auth/connections?email=${encodeURIComponent(email)}`);
        if (!active) return;
        setFollowers(res.data?.followers || []);
        setFollowingIds(new Set((res.data?.following || []).map((u) => u.id)));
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

  const handleToggleFollow = async (targetUserId: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    const wasFollowing = followingIds.has(targetUserId);
    setFollowingIds((prev) => {
      const next = new Set(prev);
      if (wasFollowing) next.delete(targetUserId);
      else next.add(targetUserId);
      return next;
    });
    if (!email) return;
    try {
      await apiRequest('/api/auth/toggle-follow', {
        method: 'POST',
        body: JSON.stringify({ followerEmail: email, targetUserId }),
      });
    } catch {
      setFollowingIds((prev) => {
        const next = new Set(prev);
        if (wasFollowing) next.add(targetUserId);
        else next.delete(targetUserId);
        return next;
      });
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
          <Text style={styles.headerTitle}>New Followers</Text>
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
        {/* Pending Follow Requests */}
        {(() => {
          const pending = followers.filter((u) => !followingIds.has(u.id));
          const subtitle =
            pending.length === 0
              ? 'No pending requests'
              : pending.length === 1
                ? `@${pending[0].username || 'user'} requested to follow you`
                : `@${pending[0].username || 'user'} and ${pending.length - 1} others`;
          return (
            <TouchableOpacity
              style={styles.pendingCard}
              onPress={onOpenFollowRequests}
              activeOpacity={0.8}
            >
              <View style={styles.countCircle}>
                <Text style={styles.countText}>{pending.length}</Text>
              </View>
              <View style={styles.pendingInfo}>
                <Text style={styles.rowTitle}>Follow Requests</Text>
                <Text style={styles.rowSubtitle} numberOfLines={1}>
                  {subtitle}
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} strokeWidth={2} />
            </TouchableOpacity>
          );
        })()}

        <Text style={styles.sectionLabel}>FOLLOWERS</Text>

        {loading ? (
          <View style={{ paddingVertical: 56, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : followers.length === 0 ? (
          <View style={{ paddingVertical: 56, alignItems: 'center', gap: 8 }}>
            <Users color={colors.textSecondary} size={28} strokeWidth={1.6} />
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              No followers yet
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            {followers.map((user, index) => {
              const isFollowing = followingIds.has(user.id);
              const avatarUri =
                user.avatarUrl && !user.avatarUrl.startsWith('blob:')
                  ? user.avatarUrl
                  : null;
              return (
                <TouchableOpacity
                  key={user.id}
                  style={[styles.row, index > 0 && styles.rowDivider]}
                  onPress={() => onOpenProfile?.(user.id)}
                  activeOpacity={0.75}
                >
                  {avatarUri ? (
                    <Image
                      source={{ uri: avatarUri }}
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
                  <View style={styles.rowInfo}>
                    <Text style={styles.rowTitle} numberOfLines={1}>
                      {user.fullName || user.username || 'User'}
                    </Text>
                    <Text style={styles.rowSubtitle} numberOfLines={1}>
                      @{user.username || 'user'} · Following you
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.actionBtn,
                      !isFollowing && styles.actionBtnPrimary,
                    ]}
                    onPress={() => handleToggleFollow(user.id)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.actionBtnText,
                        !isFollowing && styles.actionBtnPrimaryText,
                      ]}
                    >
                      {isFollowing ? 'Following' : 'Follow Back'}
                    </Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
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
    paddingTop: 16,
    paddingBottom: 32,
  },
  pendingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 22,
  },
  countCircle: {
    width: 38,
    height: 38,
    borderRadius: 999,
    backgroundColor: '#9BF0E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  pendingInfo: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 22,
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
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 999,
  },
  rowInfo: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 1,
  },
  rowSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  actionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#F7EFEA',
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionBtnPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  actionBtnPrimaryText: {
    color: '#FFFFFF',
  },
});
