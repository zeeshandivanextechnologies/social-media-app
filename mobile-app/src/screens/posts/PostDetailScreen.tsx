import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Contrast,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Send,
  User,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import PostOptionsModal from '../../components/PostOptionsModal';

interface PostDetailScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onOpenComments?: () => void;
  onSharePost?: () => void;
  onToggleTheme?: () => void;
}

const SLIDES = [
  require('../../../assets/onboarding_01.png'),
  require('../../../assets/feed_01.png'),
  require('../../../assets/onboarding_02.png'),
  require('../../../assets/feed_02.png'),
];

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function PostDetailScreen({
  onBack,
  onOpenProfile,
  onOpenComments,
  onSharePost,
  onToggleTheme,
}: PostDetailScreenProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLiked, setIsLiked] = useState(true);
  const [likesCount, setLikesCount] = useState(1284);
  const [isReposted, setIsReposted] = useState(false);
  const [repostCount, setRepostCount] = useState(19);
  const [isSaved, setIsSaved] = useState(true);
  const [showOptions, setShowOptions] = useState(false);
  const [comment, setComment] = useState('');
  const [isCommentFocused, setIsCommentFocused] = useState(false);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setActiveSlide(Math.max(0, Math.min(index, SLIDES.length - 1)));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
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
            <Text style={styles.headerTitle}>Post</Text>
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

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Author Row */}
          <View style={styles.authorRow}>
            <TouchableOpacity
              style={styles.authorLeft}
              onPress={onOpenProfile}
              activeOpacity={0.75}
            >
              <Image
                source={require('../../../assets/user_02.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View>
                <View style={styles.nameRow}>
                  <Text style={styles.authorName}>Olivia Martin</Text>
                  <BadgeCheck
                    color={colors.primary}
                    size={15}
                    strokeWidth={2.2}
                  />
                </View>
                <Text style={styles.authorMeta}>
                  Higashiyama, Kyoto · 2h ago
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => setShowOptions(true)}
              activeOpacity={0.7}
            >
              <MoreHorizontal
                color={colors.textPrimary}
                size={20}
                strokeWidth={1.75}
              />
            </TouchableOpacity>
          </View>

          {/* Horizontal Carousel */}
          <View style={styles.carouselWrapper}>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={handleScroll}
            >
              {SLIDES.map((source, index) => (
                <View key={index} style={styles.slide}>
                  <Image
                    source={source}
                    style={styles.slideImage}
                    resizeMode="cover"
                  />
                </View>
              ))}
            </ScrollView>

            <View style={styles.counterBadge}>
              <Text style={styles.counterText}>
                {activeSlide + 1} / {SLIDES.length}
              </Text>
            </View>

            <View style={styles.tagBadge}>
              <User color={colors.buttonText} size={14} strokeWidth={2} />
            </View>
          </View>

          {/* Pagination Dots */}
          <View style={styles.dotsRow}>
            {SLIDES.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === activeSlide && styles.dotActive,
                ]}
              />
            ))}
          </View>

          {/* Actions Row */}
          <View style={styles.actionsRow}>
            <View style={styles.leftActions}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => {
                  setIsLiked((prev) => !prev);
                  setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));
                }}
                activeOpacity={0.7}
              >
                <Heart
                  color={isLiked ? colors.primary : colors.textPrimary}
                  fill={isLiked ? colors.primary : 'transparent'}
                  size={22}
                  strokeWidth={1.75}
                />
                <Text
                  style={[
                    styles.actionCount,
                    isLiked && styles.actionCountActive,
                  ]}
                >
                  {likesCount.toLocaleString()}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={onOpenComments}
                activeOpacity={0.7}
              >
                <MessageCircle
                  color={colors.textPrimary}
                  size={21}
                  strokeWidth={1.75}
                />
                <Text style={styles.actionCount}>64</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionBtn}
                activeOpacity={0.7}
                onPress={() => {
                  setIsReposted((prev) => {
                    const next = !prev;
                    setRepostCount((c) => (next ? c + 1 : c - 1));
                    return next;
                  });
                }}
              >
                <Repeat2
                  color={isReposted ? '#166534' : colors.textPrimary}
                  size={21}
                  strokeWidth={isReposted ? 2.2 : 1.75}
                />
                <Text
                  style={[
                    styles.actionCount,
                    isReposted && { color: '#166534' },
                  ]}
                >
                  {repostCount}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={onSharePost} activeOpacity={0.7}>
                <Send
                  color={colors.textPrimary}
                  size={20}
                  strokeWidth={1.75}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => setIsSaved((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Bookmark
                color={isSaved ? colors.primary : colors.textPrimary}
                fill={isSaved ? colors.primary : 'transparent'}
                size={21}
                strokeWidth={1.75}
              />
            </TouchableOpacity>
          </View>

          {/* Caption & Comments Preview */}
          <View style={styles.captionBlock}>
            <Text style={styles.captionText}>
              <Text style={styles.boldHandle}>olivia.m </Text>
              Early mist over Higashiyama stone steps before the first tram.
              Shot on 35mm, natural light only.{' '}
              <Text style={styles.tags}>
                #kyoto #architecture #quietmorning
              </Text>
            </Text>

            <TouchableOpacity onPress={onOpenComments} activeOpacity={0.7}>
              <Text style={styles.viewAllComments}>View all 64 comments</Text>
            </TouchableOpacity>

            <Text style={styles.commentPreview}>
              <Text style={styles.boldHandle}>sophia.studio </Text>
              The light on those cedar eaves is unreal.
            </Text>
            <Text style={styles.commentPreview}>
              <Text style={styles.boldHandle}>daniel.roast </Text>
              Saving this for our autumn trip!
            </Text>
          </View>
        </ScrollView>

        {/* Bottom Comment Composer */}
        <View style={styles.composerBar}>
          <Image
            source={require('../../../assets/user_01.jpg')}
            style={styles.composerAvatar}
            resizeMode="cover"
          />
          <View
            style={[
              styles.composerInputBox,
              isCommentFocused && styles.composerInputBoxFocused,
            ]}
          >
            <TextInput
              style={styles.composerInput}
              value={comment}
              onChangeText={setComment}
              placeholder="Add a comment..."
              placeholderTextColor="#6B7280"
              onFocus={() => setIsCommentFocused(true)}
              onBlur={() => setIsCommentFocused(false)}
            />
          </View>
          <TouchableOpacity
            onPress={() => setComment('')}
            activeOpacity={0.7}
          >
            <Text style={styles.postLink}>Post</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <PostOptionsModal
        visible={showOptions}
        onClose={() => setShowOptions(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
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
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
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
    backgroundColor: '#F6ECE6',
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
  authorMeta: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  carouselWrapper: {
    width: '100%',
    aspectRatio: 4 / 5,
    backgroundColor: '#F6ECE6',
    position: 'relative',
  },
  slide: {
    width: SCREEN_WIDTH,
    height: '100%',
  },
  slideImage: {
    width: '100%',
    height: '100%',
  },
  counterBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  counterText: {
    ...typography.mono,
    fontSize: 11,
    color: colors.buttonText,
  },
  tagBadge: {
    position: 'absolute',
    left: spacing.sm,
    bottom: spacing.sm,
    width: 28,
    height: 28,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.border,
  },
  dotActive: {
    backgroundColor: colors.primary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionCount: {
    ...typography.mono,
    fontSize: 13,
    color: colors.textPrimary,
  },
  actionCountActive: {
    color: colors.primary,
  },
  captionBlock: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    gap: 6,
  },
  captionText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  boldHandle: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  tags: {
    color: colors.primary,
  },
  viewAllComments: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  commentPreview: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textPrimary,
  },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  composerAvatar: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
  },
  composerInputBox: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  composerInputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  composerInput: {
    ...typography.body,
    color: colors.textPrimary,
    padding: 0,
  },
  postLink: {
    ...typography.button,
    color: colors.primary,
  },
});
