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
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  Contrast,
  Film,
  LayoutGrid,
  MoreHorizontal,
  UserPlus,
  UserSquare2,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import UnfollowModal from '../../components/UnfollowModal';

interface OtherUserProfileScreenProps {
  onBack?: () => void;
  onMessage?: () => void;
  onOpenStory?: () => void;
  onOpenMutualFriends?: () => void;
  onToggleTheme?: () => void;
}

const HIGHLIGHTS = [
  {
    id: 'spaces',
    label: 'Spaces',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: 'materials',
    label: 'Materials',
    image: require('../../../assets/onboarding_02.png'),
  },
  {
    id: 'japan',
    label: 'Japan',
    image: require('../../../assets/onboarding_01.png'),
  },
];

const GRID_POSTS = [
  require('../../../assets/feed_01.png'),
  require('../../../assets/onboarding_01.png'),
  require('../../../assets/onboarding_02.png'),
  require('../../../assets/feed_01.png'),
  require('../../../assets/feed_02.png'),
  require('../../../assets/onboarding_01.png'),
];

export default function OtherUserProfileScreen({
  onBack,
  onMessage,
  onOpenStory,
  onOpenMutualFriends,
  onToggleTheme,
}: OtherUserProfileScreenProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [showUnfollowModal, setShowUnfollowModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'grid' | 'reels' | 'tagged'>(
    'grid'
  );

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
          <Text style={styles.username}>sophia.studio</Text>
          <BadgeCheck color={colors.primary} size={17} strokeWidth={2.2} />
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

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          {/* Avatar + Stats */}
          <View style={styles.profileRow}>
            <View style={styles.avatarRing}>
              <Image
                source={require('../../../assets/user_04.jpg')}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>342</Text>
                <Text style={styles.statLabel}>Posts</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>86.4K</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>619</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>
            </View>
          </View>

          {/* Bio Block */}
          <View style={styles.bioBlock}>
            <Text style={styles.displayName}>Sophia Wilson</Text>
            <Text style={styles.bioText}>
              Interior Architect · Copenhagen. Warm oak, travertine, and
              daylight studies.
            </Text>

            <TouchableOpacity
              style={styles.mutualRow}
              onPress={onOpenMutualFriends}
              activeOpacity={0.75}
            >
              <View style={styles.mutualAvatars}>
                <Image
                  source={require('../../../assets/user_03.jpg')}
                  style={styles.mutualAvatar}
                />
                <Image
                  source={require('../../../assets/user_02.jpg')}
                  style={[styles.mutualAvatar, styles.mutualAvatarOverlap]}
                />
              </View>
              <Text style={styles.mutualText}>
                Followed by{' '}
                <Text style={styles.mutualBold}>daniel.roast</Text> and{' '}
                <Text style={styles.mutualBold}>olivia.m</Text>
              </Text>
            </TouchableOpacity>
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
                  setIsFollowing(true);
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
              username="sophia.studio"
              displayName="Sophia Wilson"
              avatar={require('../../../assets/user_04.jpg')}
              onConfirm={() => {
                setIsFollowing(false);
                setShowUnfollowModal(false);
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

            <TouchableOpacity style={styles.addFriendButton} activeOpacity={0.8}>
              <UserPlus
                color={colors.textPrimary}
                size={18}
                strokeWidth={1.75}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Story Highlights */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.highlightsRow}
        >
          {HIGHLIGHTS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.highlightItem}
              onPress={onOpenStory}
              activeOpacity={0.8}
            >
              <View style={styles.highlightRing}>
                <Image
                  source={item.image}
                  style={styles.highlightImage}
                  resizeMode="cover"
                />
              </View>
              <Text style={styles.highlightLabel} numberOfLines={1}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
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
        <View style={styles.grid}>
          {GRID_POSTS.map((source, index) => (
            <TouchableOpacity
              key={index}
              style={styles.gridItem}
              activeOpacity={0.85}
            >
              <Image
                source={source}
                style={styles.gridImage}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ))}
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
    paddingHorizontal: spacing.md,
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
    padding: spacing.md,
    gap: 4,
    paddingBottom: spacing.lg,
  },
  gridItem: {
    width: '32.3%',
    aspectRatio: 1,
    backgroundColor: '#F6ECE6',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
});
