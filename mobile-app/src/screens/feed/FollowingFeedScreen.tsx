import React, { useRef, useState } from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BadgeCheck,
  Bell,
  Bookmark,
  Feather,
  Heart,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Search,
  Send,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import ForYouFeedScreen from './ForYouFeedScreen';
import LatestFeedScreen from './LatestFeedScreen';
import PostOptionsBottomSheet from '../../components/PostOptionsBottomSheet';

interface PostItem {
  id: string;
  author: string;
  handle: string;
  verified?: boolean;
  meta: string;
  avatar: any;
  image: any;
  likes: number;
  comments: number;
  caption: string;
  tags: string;
  isLiked: boolean;
  isSaved: boolean;
}

const INITIAL_POSTS: PostItem[] = [
  {
    id: '1',
    author: 'Sophia Wilson',
    handle: 'sophia.studio',
    verified: true,
    meta: 'Copenhagen · 18m',
    avatar: require('../../../assets/user_01.jpg'),
    image: require('../../../assets/feed_01.png'),
    likes: 412,
    comments: 27,
    caption: 'Afternoon sun across the oak bench and travertine table.',
    tags: '#interiors #nordicdesign',
    isLiked: true,
    isSaved: false,
  },
  {
    id: '2',
    author: 'Olivia Martin',
    handle: 'olivia.moves',
    verified: false,
    meta: 'Big Sur · 2h',
    avatar: require('../../../assets/user_04.jpg'),
    image: require('../../../assets/feed_02.png'),
    likes: 289,
    comments: 14,
    caption: 'Coastal trail run at golden hour before the fog rolled in.',
    tags: '#trailrunning #slowliving',
    isLiked: false,
    isSaved: true,
  },
];

const TABS = ['For You', 'Following', 'Latest'] as const;

interface FollowingFeedScreenProps {
  onSeeAllCreators?: () => void;
  onOpenProfile?: () => void;
  onOpenMessages?: () => void;
  onOpenNotifications?: () => void;
  onOpenSearch?: () => void;
  onOpenComments?: () => void;
  onOpenShare?: () => void;
}

export default function FollowingFeedScreen({
  onSeeAllCreators,
  onOpenProfile,
  onOpenMessages,
  onOpenNotifications,
  onOpenSearch,
  onOpenComments,
  onOpenShare,
}: FollowingFeedScreenProps) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Following');
  const [posts, setPosts] = useState<PostItem[]>(INITIAL_POSTS);
  const [optionsPost, setOptionsPost] = useState<PostItem | null>(null);
  const lastTapMap = useRef<Record<string, number>>({});
  const [activeHeartId, setActiveHeartId] = useState<string | null>(null);
  const heartScale = useRef(new Animated.Value(0)).current;
  const heartOpacity = useRef(new Animated.Value(0)).current;

  const triggerHeartAnimation = (id: string) => {
    setActiveHeartId(id);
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

  const handleImagePress = (post: PostItem) => {
    const now = Date.now();
    const prevTap = lastTapMap.current[post.id] ?? 0;
    if (now - prevTap < 300) {
      triggerHeartAnimation(post.id);
      if (!post.isLiked) {
        toggleLike(post.id);
      }
    }
    lastTapMap.current[post.id] = now;
  };

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          }
          : post
      )
    );
  };

  const toggleSave = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, isSaved: !post.isSaved } : post
      )
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top App Header */}
      <View style={styles.topHeader}>
        <View style={styles.brandRow}>
          <View style={styles.logoBox}>
            <Feather color={colors.buttonText} size={16} strokeWidth={1.75} />
          </View>
          <Text style={styles.brandTitle}>Kanso</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
            <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenSearch}
            activeOpacity={0.7}
            accessibilityLabel="Search"
          >
            <Search color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenNotifications}
            activeOpacity={0.7}
            accessibilityLabel="Notifications"
          >
            <Bell color={colors.textPrimary} size={20} strokeWidth={1.75} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenMessages}
            activeOpacity={0.7}
          >
            <MessageCircle
              color={colors.textPrimary}
              size={20}
              strokeWidth={1.75}
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Segmented Feed Tabs */}
      <View style={styles.tabsWrapper}>
        <View style={styles.tabTrack}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.tabText, isActive && styles.tabTextActive]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Feed Stream */}
      {activeTab === 'For You' ? (
        <ForYouFeedScreen
          onSeeAllCreators={onSeeAllCreators}
          onOpenComments={onOpenComments}
          onOpenProfile={onOpenProfile}
          onOpenShare={onOpenShare}
        />
      ) : activeTab === 'Latest' ? (
        <LatestFeedScreen
          onOpenComments={onOpenComments}
          onOpenProfile={onOpenProfile}
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.feedContent}
        >
          {posts.map((post, index) => (
            <View
              key={post.id}
              style={[styles.postCard, index > 0 && styles.postDivider]}
            >
              {/* Post Header */}
              <View style={styles.postHeader}>
                <TouchableOpacity
                  style={styles.authorRow}
                  onPress={onOpenProfile}
                  activeOpacity={0.75}
                >
                  <View style={styles.avatar}>
                    <Image
                      source={post.avatar}
                      style={styles.avatarImage}
                      resizeMode="cover"
                    />
                  </View>
                  <View>
                    <View style={styles.nameRow}>
                      <Text style={styles.authorName}>{post.author}</Text>
                      {post.verified && (
                        <BadgeCheck
                          color={colors.primary}
                          size={15}
                          strokeWidth={2}
                        />
                      )}
                    </View>
                    <Text style={styles.postMeta}>{post.meta}</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.moreButton}
                  onPress={() => setOptionsPost(post)}
                  activeOpacity={0.7}
                >
                  <MoreHorizontal
                    color={colors.textPrimary}
                    size={18}
                    strokeWidth={1.75}
                  />
                </TouchableOpacity>
              </View>

              {/* Post Image (Double-tap to Like) */}
              <View style={styles.mediaPadding}>
                <Pressable
                  style={styles.imageFrame}
                  onPress={() => handleImagePress(post)}
                >
                  <Image
                    source={post.image}
                    style={styles.postImage}
                    resizeMode="cover"
                  />
                  {activeHeartId === post.id && (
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
                        color={colors.buttonText}
                        fill={colors.primary}
                        size={84}
                        strokeWidth={1.5}
                      />
                    </Animated.View>
                  )}
                </Pressable>
              </View>

              {/* Action Row */}
              <View style={styles.actionsRow}>
                <View style={styles.leftActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => toggleLike(post.id)}
                    activeOpacity={0.7}
                  >
                    <Heart
                      color={post.isLiked ? colors.primary : colors.textPrimary}
                      fill={post.isLiked ? colors.primary : 'transparent'}
                      size={22}
                      strokeWidth={1.75}
                    />
                    <Text
                      style={[
                        styles.actionCount,
                        post.isLiked && styles.actionCountActive,
                      ]}
                    >
                      {post.likes}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={onOpenComments}
                    activeOpacity={0.7}
                  >
                    <MessageCircle
                      color={colors.textPrimary}
                      size={21}
                      strokeWidth={1.75}
                    />
                    <Text style={styles.actionCount}>{post.comments}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity activeOpacity={0.7}>
                    <Send
                      color={colors.textPrimary}
                      size={20}
                      strokeWidth={1.75}
                    />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  onPress={() => toggleSave(post.id)}
                  activeOpacity={0.7}
                >
                  <Bookmark
                    color={post.isSaved ? colors.primary : colors.textPrimary}
                    fill={post.isSaved ? colors.primary : 'transparent'}
                    size={21}
                    strokeWidth={1.75}
                  />
                </TouchableOpacity>
              </View>

              {/* Caption */}
              <View style={styles.captionBox}>
                <Text style={styles.captionText}>
                  <Text style={styles.captionHandle}>{post.handle} </Text>
                  {post.caption}{' '}
                  <Text style={styles.captionTags}>{post.tags}</Text>
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      <PostOptionsBottomSheet
        visible={!!optionsPost}
        handle={optionsPost ? `@${optionsPost.handle}` : undefined}
        onClose={() => setOptionsPost(null)}
        onSave={() => {
          if (optionsPost) toggleSave(optionsPost.id);
        }}
        onShare={() => onOpenShare?.()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topHeader: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logoBox: {
    width: 28,
    height: 28,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
    letterSpacing: -0.5,
    color: colors.textPrimary,
  },
  headerActions: {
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
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
  badge: {
    position: 'absolute',
    top: 3,
    right: 2,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.buttonText,
  },
  tabsWrapper: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
    paddingVertical: 6,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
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
  feedContent: {
    paddingBottom: spacing.xl,
  },
  postCard: {
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  postDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#F6ECE6',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  authorName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  postMeta: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  moreButton: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaPadding: {
    paddingHorizontal: spacing.md,
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#F6ECE6',
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionCount: {
    ...typography.mono,
    fontSize: 13,
    color: colors.textPrimary,
  },
  actionCountActive: {
    color: colors.primary,
  },
  captionBox: {
    paddingHorizontal: spacing.md,
  },
  captionText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  captionHandle: {
    fontWeight: '600',
    color: colors.textPrimary,
  },
  captionTags: {
    color: colors.primary,
  },
});
