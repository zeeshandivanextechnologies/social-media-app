import React, { useState } from 'react';
import {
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
import { ArrowLeft, Contrast, Heart, X } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface CommentsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function CommentsScreen({
  onBack,
  onToggleTheme,
}: CommentsScreenProps) {
  const [replyingTo, setReplyingTo] = useState<string | null>('@daniel.roast');
  const [draft, setDraft] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>(['c1']);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
            <Text style={styles.headerTitle}>Comments (64)</Text>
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
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Comment 1 (Pinned + Author Reply) */}
          <View style={styles.commentBlock}>
            <View style={styles.commentRow}>
              <Image
                source={require('../../../assets/user_04.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.commentBody}>
                <View style={styles.metaRow}>
                  <Text style={styles.handle}>sophia.studio</Text>
                  <View style={styles.pinnedBadge}>
                    <Text style={styles.pinnedText}>Pinned</Text>
                  </View>
                  <Text style={styles.time}>1h</Text>
                </View>

                <Text style={styles.commentText}>
                  The light on those cedar eaves is unreal. What focal length
                  did you use?
                </Text>

                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    onPress={() => setReplyingTo('@sophia.studio')}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.replyLink}>Reply</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.likeBtn}
                    onPress={() => toggleLike('c1')}
                    activeOpacity={0.7}
                  >
                    <Heart
                      color={
                        likedIds.includes('c1')
                          ? colors.primary
                          : colors.textSecondary
                      }
                      fill={
                        likedIds.includes('c1') ? colors.primary : 'transparent'
                      }
                      size={15}
                    />
                    <Text
                      style={[
                        styles.likeCount,
                        likedIds.includes('c1') && styles.likeCountActive,
                      ]}
                    >
                      {likedIds.includes('c1') ? 24 : 23}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Indented Author Reply */}
                <View style={styles.threadReply}>
                  <View style={styles.threadLine} />
                  <Image
                    source={require('../../../assets/user_02.jpg')}
                    style={styles.replyAvatar}
                    resizeMode="cover"
                  />
                  <View style={styles.replyBody}>
                    <View style={styles.metaRow}>
                      <Text style={styles.handle}>olivia.m</Text>
                      <View style={styles.authorBadge}>
                        <Text style={styles.authorText}>Author</Text>
                      </View>
                      <Text style={styles.time}>45m</Text>
                    </View>
                    <Text style={styles.replyText}>
                      35mm f/2! Kept the aperture around f/4 for the mist depth.
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Comment 2 */}
          <View style={[styles.commentBlock, styles.divider]}>
            <View style={styles.commentRow}>
              <Image
                source={require('../../../assets/user_03.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.commentBody}>
                <View style={styles.metaRow}>
                  <Text style={styles.handle}>daniel.roast</Text>
                  <Text style={styles.time}>32m</Text>
                </View>

                <Text style={styles.commentText}>
                  Saving this for our autumn trip! There&apos;s a tiny pour-over
                  bar two blocks down from there.
                </Text>

                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    onPress={() => setReplyingTo('@daniel.roast')}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.replyLink}>Reply</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.likeBtn}
                    onPress={() => toggleLike('c2')}
                    activeOpacity={0.7}
                  >
                    <Heart
                      color={
                        likedIds.includes('c2')
                          ? colors.primary
                          : colors.textSecondary
                      }
                      fill={
                        likedIds.includes('c2') ? colors.primary : 'transparent'
                      }
                      size={15}
                    />
                    <Text
                      style={[
                        styles.likeCount,
                        likedIds.includes('c2') && styles.likeCountActive,
                      ]}
                    >
                      {likedIds.includes('c2') ? 8 : 7}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Comment 3 */}
          <View style={[styles.commentBlock, styles.divider]}>
            <View style={styles.commentRow}>
              <Image
                source={require('../../../assets/user_01.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.commentBody}>
                <View style={styles.metaRow}>
                  <Text style={styles.handle}>alex.morgan</Text>
                  <Text style={styles.time}>12m</Text>
                </View>

                <Text style={styles.commentText}>
                  So calm. Love the warm stone tones throughout the whole
                  carousel.
                </Text>

                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    onPress={() => setReplyingTo('@alex.morgan')}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.replyLink}>Reply</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.likeBtn}
                    onPress={() => toggleLike('c3')}
                    activeOpacity={0.7}
                  >
                    <Heart
                      color={
                        likedIds.includes('c3')
                          ? colors.primary
                          : colors.textSecondary
                      }
                      fill={
                        likedIds.includes('c3') ? colors.primary : 'transparent'
                      }
                      size={15}
                    />
                    <Text
                      style={[
                        styles.likeCount,
                        likedIds.includes('c3') && styles.likeCountActive,
                      ]}
                    >
                      {likedIds.includes('c3') ? 4 : 3}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Reply Context + Composer */}
        <View style={styles.composerWrapper}>
          {replyingTo && (
            <View style={styles.replyBanner}>
              <Text style={styles.replyBannerText}>
                Replying to{' '}
                <Text style={styles.replyBannerHandle}>{replyingTo}</Text>
              </Text>
              <TouchableOpacity
                onPress={() => setReplyingTo(null)}
                activeOpacity={0.7}
              >
                <X color={colors.textSecondary} size={16} />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.composerBar}>
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.composerAvatar}
              resizeMode="cover"
            />
            <View
              style={[
                styles.composerInputBox,
                isInputFocused && styles.composerInputBoxFocused,
              ]}
            >
              <TextInput
                style={styles.composerInput}
                value={draft}
                onChangeText={setDraft}
                placeholder="Write a reply..."
                placeholderTextColor="#6B7280"
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
              />
            </View>
            <TouchableOpacity
              style={styles.sendPill}
              onPress={() => setDraft('')}
              activeOpacity={0.85}
            >
              <Text style={styles.sendText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  scrollContent: {
    paddingBottom: spacing.lg,
  },
  commentBlock: {
    padding: spacing.md,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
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
  },
  handle: {
    ...typography.button,
    fontSize: 13,
    color: colors.textPrimary,
  },
  time: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  pinnedBadge: {
    backgroundColor: '#86F2E4',
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  pinnedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#006A61',
  },
  authorBadge: {
    backgroundColor: '#F7D8CE',
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  authorText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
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
  likeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  likeCount: {
    ...typography.mono,
    fontSize: 12,
    color: colors.textSecondary,
  },
  likeCountActive: {
    color: colors.primary,
  },
  threadReply: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.sm,
    paddingLeft: spacing.sm,
    position: 'relative',
  },
  threadLine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 4,
    width: 1.5,
    backgroundColor: colors.border,
  },
  replyAvatar: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  replyBody: {
    flex: 1,
    gap: 3,
  },
  replyText: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textPrimary,
  },
  composerWrapper: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  replyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    backgroundColor: '#FCF2EB',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  replyBannerText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  replyBannerHandle: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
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
  sendPill: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
  },
  sendText: {
    ...typography.caption,
    color: colors.buttonText,
  },
});
