import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  ScrollView,
  Share as RNShare,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Code2,
  Contrast,
  Link,
  PlusCircle,
  Quote,
  Repeat2,
  Search,
  Share,
  User,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import RepostModal from '../../components/RepostModal';
import AppToast, { ToastType } from '../../components/AppToast';

interface SharePostScreenProps {
  postId?: string;
  onClose?: () => void;
  onSend?: (recipient: string) => void;
  onAddToStory?: () => void;
  onToggleTheme?: () => void;
}

interface RecipientUser {
  id: string;
  fullName: string;
  username: string | null;
  avatarUrl: string | null;
}

interface PostPreview {
  id: string;
  imageUrl: string;
  caption: string | null;
  author: {
    fullName: string;
    username: string | null;
  } | null;
}

const MORE_OPTIONS = [
  { id: 'copy', label: 'Copy Link', Icon: Link },
  { id: 'story', label: 'Add to Story', Icon: PlusCircle },
  { id: 'embed', label: 'Embed', Icon: Code2 },
  { id: 'share', label: 'Share via', Icon: Share },
];

export default function SharePostScreen({
  postId,
  onClose,
  onSend,
  onAddToStory,
  onToggleTheme,
}: SharePostScreenProps) {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [recipients, setRecipients] = useState<RecipientUser[]>([]);
  const [previewPost, setPreviewPost] = useState<PostPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showRepostModal, setShowRepostModal] = useState(false);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: ToastType;
  }>({ visible: false, message: '', type: 'info' });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ visible: true, message, type });
  };

  useEffect(() => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    const q = email ? `?email=${encodeURIComponent(email)}` : '';
    Promise.all([
      apiRequest<{ creators: RecipientUser[] }>(
        `/api/auth/suggested-creators${q}`
      ).catch(() => null),
      apiRequest<{ posts: PostPreview[] }>(`/api/posts${q}`).catch(() => null),
    ])
      .then(([usersRes, postsRes]) => {
        const list = usersRes?.data?.creators || [];
        setRecipients(list);
        if (list.length > 0) setSelectedId(list[0].id);

        const allPosts = postsRes?.data?.posts || [];
        const matched = postId
          ? allPosts.find((p) => p.id === postId) || allPosts[0]
          : allPosts[0];
        if (matched) setPreviewPost(matched);
      })
      .finally(() => setLoading(false));
  }, [postId]);

  const selectedRecipient =
    recipients.find((r) => r.id === selectedId) ?? recipients[0] ?? null;

  const filtered = recipients.filter((r) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      r.fullName.toLowerCase().includes(q) ||
      (r.username || '').toLowerCase().includes(q)
    );
  });

  const shareUrl = previewPost
    ? `https://kanso.app/post/${previewPost.id}`
    : 'https://kanso.app';

  const handleCopyLink = async () => {
    try {
      if (
        Platform.OS === 'web' &&
        typeof navigator !== 'undefined' &&
        navigator.clipboard
      ) {
        await navigator.clipboard.writeText(shareUrl);
      }
      showToast('Post link copied!', 'success');
    } catch {
      showToast('Could not copy link.', 'error');
    }
  };

  const handleNativeShare = async () => {
    try {
      await RNShare.share({
        message: previewPost?.caption
          ? `${previewPost.caption} — ${shareUrl}`
          : shareUrl,
        url: shareUrl,
      });
    } catch {
      handleCopyLink();
    }
  };

  const handleMorePress = (id: string) => {
    if (id === 'copy') handleCopyLink();
    else if (id === 'story') onAddToStory?.();
    else if (id === 'share') handleNativeShare();
    else if (id === 'embed') {
      if (
        Platform.OS === 'web' &&
        typeof navigator !== 'undefined' &&
        navigator.clipboard
      ) {
        navigator.clipboard
          .writeText(`<iframe src="${shareUrl}/embed"></iframe>`)
          .catch(() => {});
      }
      showToast('Embed code copied!', 'success');
    }
  };

  const validPreviewImg = (() => {
    let raw = previewPost?.imageUrl;
    if (!raw) return null;
    if (raw.trim().startsWith('{')) {
      try {
        const parsed = JSON.parse(raw) as {
          remix?: boolean;
          mediaUri?: string;
          coverUri?: string;
        };
        if (parsed.coverUri) raw = parsed.coverUri;
        else if (parsed.mediaUri) raw = parsed.mediaUri;
      } catch {
        // ignore
      }
    }
    return raw && !raw.startsWith('blob:') ? raw : null;
  })();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onClose}
            activeOpacity={0.7}
            accessibilityLabel="Close"
          >
            <X color={colors.textPrimary} size={22} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Share Post</Text>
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
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Dynamic Post Preview Card */}
        {previewPost ? (
          <View style={styles.previewCard}>
            {validPreviewImg &&
            (validPreviewImg.toLowerCase().startsWith('data:video/') ||
              validPreviewImg.toLowerCase().endsWith('.mp4') ||
              validPreviewImg.toLowerCase().endsWith('.mov') ||
              validPreviewImg.toLowerCase().endsWith('.webm')) ? (
              Platform.OS === 'web' ? (
                React.createElement('video', {
                  src: validPreviewImg,
                  muted: true,
                  playsInline: true,
                  style: {
                    width: 48,
                    height: 48,
                    borderRadius: 8,
                    objectFit: 'cover',
                    backgroundColor: '#1F1B17',
                  },
                })
              ) : (
                <View
                  style={[
                    styles.previewThumb,
                    {
                      backgroundColor: '#1F1B17',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Share color="#FFFFFF" size={18} />
                </View>
              )
            ) : validPreviewImg ? (
              <Image
                source={{ uri: validPreviewImg }}
                style={styles.previewThumb}
                resizeMode="cover"
              />
            ) : (
              <View
                style={[
                  styles.previewThumb,
                  {
                    backgroundColor: '#F6ECE6',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                ]}
              >
                <Share color={colors.textSecondary} size={18} />
              </View>
            )}
            <View style={styles.previewTextGroup}>
              <Text style={styles.previewAuthor}>
                {previewPost.author?.fullName || 'Kanso User'} · @
                {previewPost.author?.username || 'user'}
              </Text>
              <Text style={styles.previewCaption} numberOfLines={1}>
                {previewPost.caption || 'Shared post on Kanso'}
              </Text>
            </View>
          </View>
        ) : null}

        {/* Repost & Quote Post Cards */}
        <View style={styles.dualRow}>
          <TouchableOpacity
            style={styles.dualCard}
            onPress={() => setShowRepostModal(true)}
            activeOpacity={0.8}
          >
            <Repeat2 color={colors.primary} size={22} strokeWidth={2} />
            <Text style={styles.dualTitle}>Repost</Text>
            <Text style={styles.dualSubtitle}>Share to followers</Text>
          </TouchableOpacity>

          <RepostModal
            visible={showRepostModal}
            onRepostNow={() => {
              setShowRepostModal(false);
              showToast('Reposted to your followers!', 'success');
              setTimeout(() => onClose?.(), 500);
            }}
            onQuote={() => {
              setShowRepostModal(false);
              onClose?.();
            }}
            onCancel={() => setShowRepostModal(false)}
          />

          <TouchableOpacity
            style={styles.dualCard}
            onPress={handleNativeShare}
            activeOpacity={0.8}
          >
            <Quote color="#006A61" size={22} strokeWidth={2} />
            <Text style={styles.dualTitle}>Quote Post</Text>
            <Text style={styles.dualSubtitle}>Add your thoughts</Text>
          </TouchableOpacity>
        </View>

        {/* Send in Message */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Send in Message</Text>

          <View
            style={[
              styles.searchBox,
              isSearchFocused && styles.searchBoxFocused,
            ]}
          >
            <Search color={colors.textSecondary} size={18} strokeWidth={1.75} />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Search people..."
              placeholderTextColor="#6B7280"
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
          </View>

          {loading ? (
            <View style={{ paddingVertical: 20, alignItems: 'center' }}>
              <ActivityIndicator color={colors.primary} size="small" />
            </View>
          ) : filtered.length === 0 ? (
            <Text
              style={{
                fontSize: 13,
                color: colors.textSecondary,
                paddingVertical: 12,
                textAlign: 'center',
              }}
            >
              No users found
            </Text>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recipientsRow}
            >
              {filtered.map((item) => {
                const isSelected = item.id === selectedId;
                const avatarUri =
                  item.avatarUrl && !item.avatarUrl.startsWith('blob:')
                    ? item.avatarUrl
                    : null;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.recipientItem}
                    onPress={() => setSelectedId(item.id)}
                    activeOpacity={0.8}
                  >
                    <View
                      style={[
                        styles.recipientRing,
                        isSelected && styles.recipientRingActive,
                      ]}
                    >
                      {avatarUri ? (
                        <Image
                          source={{ uri: avatarUri }}
                          style={styles.recipientAvatar}
                          resizeMode="cover"
                        />
                      ) : (
                        <View
                          style={[
                            styles.groupBadge,
                            { backgroundColor: '#F6ECE6' },
                          ]}
                        >
                          <User
                            color={colors.textSecondary}
                            size={20}
                            strokeWidth={1.8}
                          />
                        </View>
                      )}
                    </View>
                    <Text style={styles.recipientName} numberOfLines={1}>
                      {item.fullName.split(' ')[0]}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          )}

          <TouchableOpacity
            style={[
              styles.sendButton,
              !selectedRecipient && { opacity: 0.45 },
            ]}
            disabled={!selectedRecipient}
            onPress={() => {
              if (!selectedRecipient) return;
              showToast(`Sent to ${selectedRecipient.fullName}!`, 'success');
              onSend?.(selectedRecipient.fullName);
            }}
            activeOpacity={0.85}
          >
            <Text style={styles.sendButtonText}>
              {selectedRecipient
                ? `Send to ${selectedRecipient.fullName.split(' ')[0]}`
                : 'Select a recipient'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* More Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>More Options</Text>
          <View style={styles.moreRow}>
            {MORE_OPTIONS.map(({ id, label, Icon }) => (
              <TouchableOpacity
                key={id}
                style={styles.moreItem}
                onPress={() => handleMorePress(id)}
                activeOpacity={0.75}
              >
                <View style={styles.moreCircle}>
                  <Icon
                    color={colors.textPrimary}
                    size={20}
                    strokeWidth={1.75}
                  />
                </View>
                <Text style={styles.moreLabel}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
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
    padding: spacing.md,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.sm,
  },
  previewThumb: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
  },
  previewTextGroup: {
    flex: 1,
    gap: 2,
  },
  previewAuthor: {
    ...typography.button,
    color: colors.textPrimary,
  },
  previewCaption: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  dualRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dualCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    gap: 4,
  },
  dualTitle: {
    ...typography.button,
    color: colors.textPrimary,
    marginTop: 2,
  },
  dualSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    ...typography.body,
    color: colors.textPrimary,
  },
  recipientsRow: {
    gap: spacing.md,
    paddingVertical: 4,
  },
  recipientItem: {
    alignItems: 'center',
    gap: 6,
    width: 68,
  },
  recipientRing: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    padding: 2,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  recipientRingActive: {
    borderColor: colors.primary,
  },
  recipientAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  groupBadge: {
    flex: 1,
    borderRadius: radius.full,
    backgroundColor: '#86F2E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupInitials: {
    fontSize: 16,
    fontWeight: '700',
    color: '#006A61',
  },
  recipientName: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  sendButton: {
    backgroundColor: colors.primary,
    minHeight: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  sendButtonText: {
    ...typography.button,
    color: colors.buttonText,
  },
  moreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  moreItem: {
    alignItems: 'center',
    gap: 6,
    width: 74,
  },
  moreCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
