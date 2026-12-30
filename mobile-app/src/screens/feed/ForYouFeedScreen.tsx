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
import { Bookmark, Heart, MessageCircle, Send } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

const FILTERS = ['All For You', 'Photography', 'Architecture', 'Travel'];

const SUGGESTED_CREATORS = [
  {
    id: 'c1',
    name: 'Daniel Smith',
    handle: '@daniel.eats',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'c2',
    name: 'Olivia Martin',
    handle: '@olivia.moves',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: 'c3',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_01.jpg'),
  },
];

interface ForYouFeedScreenProps {
  onSeeAllCreators?: () => void;
  onOpenComments?: () => void;
  onOpenProfile?: () => void;
  onOpenShare?: () => void;
}

export default function ForYouFeedScreen({
  onSeeAllCreators,
  onOpenComments,
  onOpenProfile,
  onOpenShare,
}: ForYouFeedScreenProps) {
  const [activeFilter, setActiveFilter] = useState('All For You');
  const [isPostHidden, setIsPostHidden] = useState(false);
  const [isPostLiked, setIsPostLiked] = useState(false);
  const [isPostSaved, setIsPostSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(1284);
  const [isAuthorFollowing, setIsAuthorFollowing] = useState(false);
  const [followedCreators, setFollowedCreators] = useState<string[]>([]);
  const lastTapRef = useRef<number>(0);
  const heartScale = useRef(new Animated.Value(0)).current;
  const heartOpacity = useRef(new Animated.Value(0)).current;

  const triggerHeartAnimation = () => {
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

  const handleImagePress = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      triggerHeartAnimation();
      if (!isPostLiked) {
        setIsPostLiked(true);
        setLikesCount((prev) => prev + 1);
      }
    }
    lastTapRef.current = now;
  };

  const toggleCreatorFollow = (id: string) => {
    setFollowedCreators((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Interest Filter Strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterStrip}
        style={styles.filterBorder}
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <TouchableOpacity
              key={filter}
              style={[styles.filterPill, isActive && styles.filterPillActive]}
              onPress={() => setActiveFilter(filter)}
              activeOpacity={0.8}
            >
              <Text
                style={[styles.filterText, isActive && styles.filterTextActive]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Suggested Post Card */}
      {!isPostHidden ? (
        <View style={styles.suggestedPost}>
          <View style={styles.reasonRow}>
            <Text style={styles.reasonText}>
              Suggested based on Photography
            </Text>
            <TouchableOpacity
              onPress={() => setIsPostHidden(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.hideText}>Hide</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.authorHeader}>
            <TouchableOpacity
              style={styles.authorLeft}
              onPress={onOpenProfile}
              activeOpacity={0.75}
            >
              <View style={styles.avatar}>
                <Image
                  source={require('../../../assets/user_02.jpg')}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              </View>
              <View>
                <Text style={styles.authorName}>Alex Morgan</Text>
                <Text style={styles.authorHandle}>@alex.morgan · 2h</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.followButton,
                isAuthorFollowing && styles.followButtonOutline,
              ]}
              onPress={() => setIsAuthorFollowing((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.followText,
                  isAuthorFollowing && styles.followTextOutline,
                ]}
              >
                {isAuthorFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Full-bleed 4:5 Image (Double-tap to Like) */}
          <Pressable style={styles.mediaBox} onPress={handleImagePress}>
            <Image
              source={require('../../../assets/onboarding_03.png')}
              style={styles.mediaImage}
              resizeMode="cover"
            />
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
          </Pressable>

          {/* Actions Row */}
          <View style={styles.actionsRow}>
            <View style={styles.leftActions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  setIsPostLiked((prev) => !prev);
                  setLikesCount((prev) => (isPostLiked ? prev - 1 : prev + 1));
                }}
                activeOpacity={0.7}
              >
                <Heart
                  color={isPostLiked ? colors.primary : colors.textPrimary}
                  fill={isPostLiked ? colors.primary : 'transparent'}
                  size={22}
                  strokeWidth={1.75}
                />
                <Text
                  style={[
                    styles.actionCount,
                    isPostLiked && styles.actionCountActive,
                  ]}
                >
                  {likesCount.toLocaleString()}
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
                <Text style={styles.actionCount}>48</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={onOpenShare} activeOpacity={0.7}>
                <Send
                  color={colors.textPrimary}
                  size={20}
                  strokeWidth={1.75}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => setIsPostSaved((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Bookmark
                color={isPostSaved ? colors.primary : colors.textPrimary}
                fill={isPostSaved ? colors.primary : 'transparent'}
                size={21}
                strokeWidth={1.75}
              />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.hiddenBox}>
          <Text style={styles.hiddenText}>Post hidden from your feed.</Text>
          <TouchableOpacity onPress={() => setIsPostHidden(false)}>
            <Text style={styles.undoText}>Undo</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Creators For You Section */}
      <View style={styles.creatorsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Creators for you</Text>
          <TouchableOpacity
            onPress={onSeeAllCreators}
            activeOpacity={0.7}
          >
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.creatorsRow}
        >
          {SUGGESTED_CREATORS.map((creator) => {
            const isFollowing = followedCreators.includes(creator.id);
            return (
              <View key={creator.id} style={styles.creatorCard}>
                <View style={styles.creatorAvatar}>
                  <Image
                    source={creator.avatar}
                    style={styles.avatarImage}
                    resizeMode="cover"
                  />
                </View>
                <Text style={styles.creatorCardName} numberOfLines={1}>
                  {creator.name}
                </Text>
                <Text style={styles.creatorCardHandle} numberOfLines={1}>
                  {creator.handle}
                </Text>
                <TouchableOpacity
                  style={[
                    styles.cardFollowButton,
                    isFollowing && styles.followButtonOutline,
                  ]}
                  onPress={() => toggleCreatorFollow(creator.id)}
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
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  filterBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterStrip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    gap: spacing.sm,
    alignItems: 'center',
  },
  filterPill: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
  },
  filterPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  filterTextActive: {
    color: colors.buttonText,
  },
  suggestedPost: {
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  reasonText: {
    ...typography.caption,
    color: '#006A61',
  },
  hideText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  authorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  authorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  authorName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  authorHandle: {
    ...typography.mono,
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
  mediaBox: {
    width: '100%',
    aspectRatio: 4 / 5,
    backgroundColor: '#F6ECE6',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaImage: {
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
  hiddenBox: {
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  hiddenText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  undoText: {
    ...typography.caption,
    color: colors.primary,
  },
  creatorsSection: {
    backgroundColor: '#FCF2EB',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    color: colors.textPrimary,
  },
  seeAllText: {
    ...typography.caption,
    color: colors.primary,
  },
  creatorsRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  creatorCard: {
    width: 140,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    alignItems: 'center',
    gap: 6,
  },
  creatorAvatar: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
  },
  creatorCardName: {
    ...typography.button,
    fontSize: 13,
    color: colors.textPrimary,
  },
  creatorCardHandle: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  cardFollowButton: {
    marginTop: 4,
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: 6,
    alignItems: 'center',
  },
});
