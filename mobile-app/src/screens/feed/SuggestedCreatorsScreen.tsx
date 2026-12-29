import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, BadgeCheck, Moon } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface SuggestedCreatorsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
  onOpenProfile?: () => void;
}

const CREATORS = [
  {
    id: '1',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    reason: 'Followed by Alex Morgan + 4 others',
    verified: true,
    avatar: require('../../../assets/user_01.jpg'),
  },
  {
    id: '2',
    name: 'Daniel Smith',
    handle: '@daniel.eats',
    reason: 'Popular in Culinary & Travel',
    verified: false,
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: '3',
    name: 'Olivia Martin',
    handle: '@olivia.moves',
    reason: 'Followed by Daniel Smith',
    verified: true,
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: '4',
    name: 'Alex Morgan',
    handle: '@alex.morgan',
    reason: 'Popular in Photography',
    verified: true,
    avatar: require('../../../assets/user_02.jpg'),
  },
];

export default function SuggestedCreatorsScreen({
  onBack,
  onToggleTheme,
  onOpenProfile,
}: SuggestedCreatorsScreenProps) {
  const [followingIds, setFollowingIds] = useState<string[]>(['3']);

  const toggleFollow = (id: string) => {
    setFollowingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
          Recommended based on your interests in Photography, Architecture, and
          Travel.
        </Text>

        {/* Creators List Card */}
        <View style={styles.card}>
          {CREATORS.map((creator, index) => {
            const isFollowing = followingIds.includes(creator.id);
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
                    <Image
                      source={creator.avatar}
                      style={styles.avatarImage}
                      resizeMode="cover"
                    />
                  </View>
                  <View style={styles.info}>
                    <View style={styles.nameRow}>
                      <Text style={styles.name}>{creator.name}</Text>
                      {creator.verified && (
                        <BadgeCheck
                          color={colors.primary}
                          size={15}
                          strokeWidth={2}
                        />
                      )}
                    </View>
                    <Text style={styles.handle}>{creator.handle}</Text>
                    <Text style={styles.reason} numberOfLines={2}>
                      {creator.reason}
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
