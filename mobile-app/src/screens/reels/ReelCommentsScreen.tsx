import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Contrast, Heart, User, Video, X } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

interface ReelCommentsScreenProps {
  postId?: string;
  onClose?: () => void;
  onReplyWithReel?: () => void;
  onToggleTheme?: () => void;
  onCommentAdded?: (newCount: number) => void;
}

interface CommentItem {
  id: string;
  text: string;
  createdAt: string;
  likesCount?: number;
  isLiked?: boolean;
  author: {
    id: string;
    fullName: string;
    username: string | null;
    avatarUrl: string | null;
  } | null;
}

function formatTimeAgo(iso: string): string {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

export default function ReelCommentsScreen({
  postId,
  onClose,
  onReplyWithReel,
  onToggleTheme,
  onCommentAdded,
}: ReelCommentsScreenProps) {
  const session = getAuthSession();
  const myAvatar =
    session.user?.avatarUrl && !session.user.avatarUrl.startsWith('blob:')
      ? session.user.avatarUrl
      : null;

  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(Boolean(postId));
  const [posting, setPosting] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);

  const loadComments = useCallback(async () => {
    if (!postId) {
      setLoading(false);
      return;
    }
    try {
      const email = getAuthSession().email || getAuthSession().user?.email || '';
      const query = email ? `?email=${encodeURIComponent(email)}` : '';
      const res = await apiRequest<{ comments: CommentItem[] }>(
        `/api/posts/${postId}/comments${query}`
      );
      setComments(res.data?.comments || []);
    } catch {
      // Keep current state
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const toggleLike = async (id: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email;
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              isLiked: !c.isLiked,
              likesCount: c.isLiked
                ? Math.max(0, (c.likesCount ?? 0) - 1)
                : (c.likesCount ?? 0) + 1,
            }
          : c
      )
    );

    if (!email) return;
    try {
      const res = await apiRequest<{ isLiked: boolean; likesCount: number }>(
        `/api/posts/comments/${id}/like`,
        {
          method: 'POST',
          body: JSON.stringify({ email }),
        }
      );
      if (res.data) {
        setComments((prev) =>
          prev.map((c) =>
            c.id === id
              ? {
                  ...c,
                  isLiked: res.data!.isLiked,
                  likesCount: res.data!.likesCount,
                }
              : c
          )
        );
      }
    } catch {
      loadComments();
    }
  };

  const handlePostComment = async () => {
    const trimmed = comment.trim();
    if (!trimmed || !postId || posting) return;
    const email = getAuthSession().email || getAuthSession().user?.email;
    if (!email) return;

    setPosting(true);
    try {
      const res = await apiRequest<{
        comment: CommentItem;
        commentsCount: number;
      }>(`/api/posts/${postId}/comments`, {
        method: 'POST',
        body: JSON.stringify({ email, text: trimmed }),
      });
      if (res.data?.comment) {
        setComments((prev) => [res.data!.comment, ...prev]);
        setComment('');
        onCommentAdded?.(res.data.commentsCount);
      }
    } catch {
      // Keep input text on failure
    } finally {
      setPosting(false);
    }
  };

  return (
    <View style={styles.root}>
      {/* Top Dimmed Backdrop */}
      <TouchableOpacity
        style={styles.topPreview}
        onPress={onClose}
        activeOpacity={1}
      />

      {/* Bottom Sheet */}
      <KeyboardAvoidingView
        style={styles.sheet}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <SafeAreaView style={styles.flex} edges={['bottom']}>
          <View style={styles.handle} />

          {/* Sheet Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Comments ({comments.length})</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={onToggleTheme}
                activeOpacity={0.7}
              >
                <Contrast
                  color={colors.textPrimary}
                  size={19}
                  strokeWidth={1.75}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={onClose}
                activeOpacity={0.7}
              >
                <X color={colors.textPrimary} size={20} strokeWidth={1.85} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {loading ? (
              <View style={{ paddingVertical: 40, alignItems: 'center' }}>
                <ActivityIndicator color={colors.primary} size="large" />
              </View>
            ) : comments.length === 0 ? (
              <View style={{ paddingVertical: 40, alignItems: 'center', gap: 4 }}>
                <Text style={styles.handleText}>No comments yet</Text>
                <Text style={styles.time}>Be the first to share a thought.</Text>
              </View>
            ) : (
              comments.map((item, idx) => {
                const avatarUri =
                  item.author?.avatarUrl &&
                    !item.author.avatarUrl.startsWith('blob:')
                    ? item.author.avatarUrl
                    : null;
                const isLiked = Boolean(item.isLiked);
                const likesCount = item.likesCount ?? 0;
                return (
                  <View
                    key={item.id}
                    style={[styles.commentRow, idx > 0 && styles.divider]}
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
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: '#F6ECE6',
                          },
                        ]}
                      >
                        <User
                          color={colors.textSecondary}
                          size={18}
                          strokeWidth={1.8}
                        />
                      </View>
                    )}
                    <View style={styles.commentBody}>
                      <View style={styles.metaRow}>
                        <Text style={styles.handleText}>
                          {item.author?.username ||
                            item.author?.fullName ||
                            'user'}
                        </Text>
                        <Text style={styles.time}>
                          {formatTimeAgo(item.createdAt)}
                        </Text>
                      </View>

                      <Text style={styles.commentText}>{item.text}</Text>

                      <View style={styles.actionsRow}>
                        <TouchableOpacity
                          onPress={() => {
                            const h = item.author?.username;
                            if (h) setComment(`@${h} `);
                          }}
                          activeOpacity={0.7}
                        >
                          <Text style={styles.replyLink}>Reply</Text>
                        </TouchableOpacity>
                        {onReplyWithReel && (
                          <TouchableOpacity
                            style={styles.reelReplyBtn}
                            onPress={onReplyWithReel}
                            activeOpacity={0.75}
                          >
                            <Video color="#006A61" size={14} strokeWidth={2} />
                            <Text style={styles.reelReplyText}>
                              Reply with Reel
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.likeColumn}
                      onPress={() => toggleLike(item.id)}
                      activeOpacity={0.7}
                    >
                      <Heart
                        color={isLiked ? colors.primary : colors.textSecondary}
                        fill={isLiked ? colors.primary : 'transparent'}
                        size={16}
                      />
                      {likesCount > 0 ? (
                        <Text
                          style={[
                            styles.likeCount,
                            isLiked && styles.likeCountActive,
                          ]}
                        >
                          {likesCount}
                        </Text>
                      ) : null}
                    </TouchableOpacity>
                  </View>
                );
              })
            )}
          </ScrollView>

          {/* Bottom Composer */}
          <View style={styles.composerBar}>
            {myAvatar ? (
              <Image
                source={{ uri: myAvatar }}
                style={styles.composerAvatar}
                resizeMode="cover"
              />
            ) : (
              <View
                style={[
                  styles.composerAvatar,
                  {
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#F6ECE6',
                  },
                ]}
              >
                <User
                  color={colors.textSecondary}
                  size={16}
                  strokeWidth={1.8}
                />
              </View>
            )}
            <View
              style={[
                styles.composerInputBox,
                isInputFocused && styles.composerInputBoxFocused,
              ]}
            >
              <TextInput
                style={styles.composerInput}
                value={comment}
                onChangeText={setComment}
                placeholder="Add a comment..."
                placeholderTextColor="#6B7280"
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onSubmitEditing={handlePostComment}
              />
            </View>
            <TouchableOpacity
              onPress={handlePostComment}
              disabled={!comment.trim() || posting}
              activeOpacity={0.7}
            >
              {posting ? (
                <ActivityIndicator color={colors.primary} size="small" />
              ) : (
                <Text
                  style={[
                    styles.postLink,
                    !comment.trim() && { opacity: 0.4 },
                  ]}
                >
                  Post
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
  },
  topPreview: {
    height: 190,
    width: '100%',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  previewDim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(31, 27, 23, 0.45)',
  },
  sheet: {
    flex: 1,
    marginTop: -20,
    backgroundColor: colors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  flex: {
    flex: 1,
  },
  handle: {
    alignSelf: 'center',
    width: 38,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    marginTop: 10,
    marginBottom: 4,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: spacing.lg,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    gap: spacing.sm,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  commentBody: {
    flex: 1,
    gap: 5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  handleText: {
    ...typography.button,
    fontSize: 13,
    color: colors.textPrimary,
  },
  creatorBadge: {
    backgroundColor: '#F7D8CE',
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  creatorBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.primary,
  },
  time: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  commentText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: 2,
  },
  replyLink: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  reelReplyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reelReplyText: {
    ...typography.caption,
    color: '#006A61',
  },
  likeColumn: {
    alignItems: 'center',
    gap: 2,
    paddingTop: 2,
  },
  likeCount: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  likeCountActive: {
    color: colors.primary,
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
