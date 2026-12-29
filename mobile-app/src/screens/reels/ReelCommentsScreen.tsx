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
import { Contrast, Heart, Video, X } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface ReelCommentsScreenProps {
  onClose?: () => void;
  onReplyWithReel?: () => void;
  onToggleTheme?: () => void;
}

export default function ReelCommentsScreen({
  onClose,
  onReplyWithReel,
  onToggleTheme,
}: ReelCommentsScreenProps) {
  const [comment, setComment] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>(['c1']);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <View style={styles.root}>
      {/* Top Dimmed Reel Preview */}
      <TouchableOpacity
        style={styles.topPreview}
        onPress={onClose}
        activeOpacity={1}
      >
        <Image
          source={require('../../../assets/feed_02.png')}
          style={styles.previewImage}
          resizeMode="cover"
        />
        <View style={styles.previewDim} />
      </TouchableOpacity>

      {/* Bottom Sheet */}
      <KeyboardAvoidingView
        style={styles.sheet}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <SafeAreaView style={styles.flex} edges={['bottom']}>
          <View style={styles.handle} />

          {/* Sheet Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Comments (318)</Text>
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
          >
            {/* Comment 1 */}
            <View style={styles.commentRow}>
              <Image
                source={require('../../../assets/user_03.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.commentBody}>
                <View style={styles.metaRow}>
                  <Text style={styles.handleText}>daniel.roast</Text>
                  <View style={styles.creatorBadge}>
                    <Text style={styles.creatorBadgeText}>
                      Liked by creator
                    </Text>
                  </View>
                  <Text style={styles.time}>1h</Text>
                </View>

                <Text style={styles.commentText}>
                  4:15/km at 6 AM is serious discipline. Which shoes are those?
                </Text>

                <View style={styles.actionsRow}>
                  <TouchableOpacity activeOpacity={0.7}>
                    <Text style={styles.replyLink}>Reply</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.reelReplyBtn}
                    onPress={onReplyWithReel}
                    activeOpacity={0.75}
                  >
                    <Video color="#006A61" size={14} strokeWidth={2} />
                    <Text style={styles.reelReplyText}>Reply with Reel</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={styles.likeColumn}
                onPress={() => toggleLike('c1')}
                activeOpacity={0.7}
              >
                <Heart
                  color={
                    likedIds.includes('c1')
                      ? colors.primary
                      : colors.textSecondary
                  }
                  fill={likedIds.includes('c1') ? colors.primary : 'transparent'}
                  size={16}
                />
                <Text
                  style={[
                    styles.likeCount,
                    likedIds.includes('c1') && styles.likeCountActive,
                  ]}
                >
                  {likedIds.includes('c1') ? 41 : 40}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Comment 2 */}
            <View style={[styles.commentRow, styles.divider]}>
              <Image
                source={require('../../../assets/user_04.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.commentBody}>
                <View style={styles.metaRow}>
                  <Text style={styles.handleText}>sophia.studio</Text>
                  <Text style={styles.time}>38m</Text>
                </View>

                <Text style={styles.commentText}>
                  That coastal light is everything. Saving this audio for my
                  weekend vlog!
                </Text>

                <View style={styles.actionsRow}>
                  <TouchableOpacity activeOpacity={0.7}>
                    <Text style={styles.replyLink}>Reply</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={styles.likeColumn}
                onPress={() => toggleLike('c2')}
                activeOpacity={0.7}
              >
                <Heart
                  color={
                    likedIds.includes('c2')
                      ? colors.primary
                      : colors.textSecondary
                  }
                  fill={likedIds.includes('c2') ? colors.primary : 'transparent'}
                  size={16}
                />
                <Text
                  style={[
                    styles.likeCount,
                    likedIds.includes('c2') && styles.likeCountActive,
                  ]}
                >
                  {likedIds.includes('c2') ? 13 : 12}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Bottom Composer */}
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
                value={comment}
                onChangeText={setComment}
                placeholder="Add a comment..."
                placeholderTextColor="#6B7280"
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
              />
            </View>
            <TouchableOpacity
              onPress={() => setComment('')}
              activeOpacity={0.7}
            >
              <Text style={styles.postLink}>Post</Text>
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
    backgroundColor: '#1F1B17',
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
