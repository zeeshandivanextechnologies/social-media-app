import React, { useCallback, useEffect, useState } from 'react';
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
import { ArrowLeft, BadgeCheck, Moon, User } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

interface SuggestedCreatorsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
  onOpenProfile?: () => void;
}

interface CreatorItem {
  id: string;
  fullName: string;
  username: string | null;
  avatarUrl: string | null;
  isVerified?: boolean;
  isFollowing?: boolean;
}

export default function SuggestedCreatorsScreen({
  onBack,
  onToggleTheme,
  onOpenProfile,
}: SuggestedCreatorsScreenProps) {
  const [creators, setCreators] = useState<CreatorItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCreators = useCallback(async () => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    const query = email ? `?email=${encodeURIComponent(email)}` : '';
    try {
      const res = await apiRequest<{ creators: CreatorItem[] }>(
        `/api/auth/suggested-creators${query}`
      );
      setCreators(res.data?.creators || []);
    } catch {
      // Keep current list on error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCreators();
  }, [loadCreators]);

  const toggleFollow = async (targetUserId: string) => {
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
      loadCreators();
    }
  };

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
          <Text style={styles.headerTitle}>Suggested Creators</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Recommended creators to follow on Kanso.
        </Text>

        {loading ? (
          <View style={{ paddingVertical: 40, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : creators.length === 0 ? (
          <View style={{ paddingVertical: 40, alignItems: 'center' }}>
            <Text style={styles.subtitle}>No suggested creators right now.</Text>
          </View>
        ) : (
          <View style={styles.card}>
            {creators.map((creator, index) => {
              const isFollowing = Boolean(creator.isFollowing);
              const avatarUri =
                creator.avatarUrl && !creator.avatarUrl.startsWith('blob:')
                  ? creator.avatarUrl
                  : null;
              return (
                <View
                  key={creator.id}
                  style={[styles.row, index > 0 && styles.rowDivider]}
                >
                  <TouchableOpacity
                    style={styles.rowLeft}
                    onPress={onOpenProfile}
                    activeOpacity={0.75}
                  >
                    <View style={styles.avatar}>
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
                    <View style={styles.info}>
                      <View style={styles.nameRow}>
                        <Text style={styles.name}>{creator.fullName}</Text>
                        {creator.isVerified && (
                          <BadgeCheck
                            color={colors.primary}
                            size={15}
                            strokeWidth={2}
                          />
                        )}
                      </View>
                      <Text style={styles.handle}>
                        @{creator.username || 'user'}
                      </Text>
                      <Text style={styles.reason} numberOfLines={2}>
                        Suggested for you
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.followButton,
                      isFollowing && styles.followButtonOutline,
                    ]}
                    onPress={() => toggleFollow(creator.id)}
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
          </View>
        )}
      </ScrollView>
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
    ...typography.brandHeader,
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
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    ...typography.button,
    color: colors.textPrimary,
  },
  handle: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  reason: {
    fontSize: 12,
    lineHeight: 16,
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
});
