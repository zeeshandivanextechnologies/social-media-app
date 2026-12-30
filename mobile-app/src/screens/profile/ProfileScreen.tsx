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
  BadgeCheck,
  Contrast,
  Film,
  LayoutGrid,
  Menu,
  Plus,
  PlusSquare,
  TrendingUp,
  UserSquare2,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import ImageViewerModal from '../../components/ImageViewerModal';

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

const HIGHLIGHTS = [
  { id: 'new', label: 'New', image: null },
  {
    id: 'kyoto',
    label: "Kyoto '26",
    image: require('../../../assets/onboarding_01.png'),
  },
  {
    id: 'coffee',
    label: 'Coffee',
    image: require('../../../assets/onboarding_02.png'),
  },
  {
    id: 'run',
    label: '10K Prep',
    image: require('../../../assets/feed_02.png'),
  },
];

const GRID_POSTS = [
  require('../../../assets/onboarding_01.png'),
  require('../../../assets/onboarding_02.png'),
  require('../../../assets/feed_01.png'),
  require('../../../assets/feed_02.png'),
  require('../../../assets/onboarding_01.png'),
  require('../../../assets/onboarding_02.png'),
];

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

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.username}>alex.morgan</Text>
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

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Avatar + Stats */}
        <View style={styles.topSection}>
          <View style={styles.profileRow}>
            <View style={styles.avatarRing}>
              <Image
                source={require('../../../assets/user_01.jpg')}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>128</Text>
                <Text style={styles.statLabel}>Posts</Text>
              </View>
              <TouchableOpacity
                style={styles.statItem}
                onPress={onOpenFollowers}
                activeOpacity={0.7}
              >
                <Text style={styles.statNumber}>14.8K</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.statItem}
                onPress={onOpenFollowing}
                activeOpacity={0.7}
              >
                <Text style={styles.statNumber}>412</Text>
                <Text style={styles.statLabel}>Following</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bio Block */}
          <View style={styles.bioBlock}>
            <Text style={styles.displayName}>Alex Morgan</Text>
            <Text style={styles.roleText}>
              Product Designer · Visual Journal
            </Text>
            <Text style={styles.bioText}>
              Documenting calm architecture, morning runs, and 35mm street
              frames across Kyoto &amp; Copenhagen.
            </Text>
            <Text style={styles.linkText}>kanso.app/alexmorgan</Text>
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
              onPress={item.image ? onOpenStory : onCreateStory}
              activeOpacity={0.8}
            >
              <View style={styles.highlightRing}>
                {item.image ? (
                  <Image
                    source={item.image}
                    style={styles.highlightImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.highlightNew}>
                    <Plus color={colors.textPrimary} size={22} />
                  </View>
                )}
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
              onPress={() => setViewerIndex(index)}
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

      <ImageViewerModal
        visible={viewerIndex !== null}
        images={GRID_POSTS}
        initialIndex={viewerIndex ?? 0}
        onClose={() => setViewerIndex(null)}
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
