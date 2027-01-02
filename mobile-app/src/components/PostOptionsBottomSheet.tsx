import React from 'react';
import {
  Modal,
  Platform,
  Share as RNShare,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  Bookmark,
  EyeOff,
  Flag,
  Link2,
  Share,
  UserMinus,
  X,
} from 'lucide-react-native';
import { colors, radius } from '../theme';

interface PostOptionsBottomSheetProps {
  visible: boolean;
  postId?: string;
  handle?: string;
  isSaved?: boolean;
  onClose: () => void;
  onSave?: () => void;
  onCopyLink?: () => void;
  onShare?: () => void;
  onNotInterested?: () => void;
  onUnfollow?: () => void;
  onReport?: () => void;
}

export default function PostOptionsBottomSheet({
  visible,
  postId,
  handle,
  isSaved = false,
  onClose,
  onSave,
  onCopyLink,
  onShare,
  onNotInterested,
  onUnfollow,
  onReport,
}: PostOptionsBottomSheetProps) {
  const postUrl = postId ? `https://kanso.app/post/${postId}` : '';

  const handleCopy = async () => {
    onClose();
    if (onCopyLink) {
      onCopyLink();
      return;
    }
    if (
      postUrl &&
      Platform.OS === 'web' &&
      typeof navigator !== 'undefined' &&
      navigator.clipboard
    ) {
      try {
        await navigator.clipboard.writeText(postUrl);
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  const handleShare = async () => {
    onClose();
    if (onShare) {
      onShare();
      return;
    }
    if (postUrl) {
      try {
        await RNShare.share({ message: postUrl, url: postUrl });
      } catch {
        // Ignore share errors
      }
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.sheet}>
              <View style={styles.handle} />

              <View style={styles.headerRow}>
                <Text style={styles.title}>Post Options</Text>
                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={onClose}
                  activeOpacity={0.7}
                  accessibilityLabel="Close"
                >
                  <X color={colors.textPrimary} size={20} />
                </TouchableOpacity>
              </View>

              <View style={styles.quickRow}>
                <TouchableOpacity
                  style={styles.quickCard}
                  activeOpacity={0.75}
                  onPress={() => {
                    onClose();
                    onSave?.();
                  }}
                >
                  <Bookmark
                    color={isSaved ? colors.primary : colors.textPrimary}
                    fill={isSaved ? colors.primary : 'transparent'}
                    size={20}
                  />
                  <Text
                    style={[
                      styles.quickLabel,
                      isSaved && { color: colors.primary },
                    ]}
                  >
                    {isSaved ? 'Saved' : 'Save'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.quickCard}
                  activeOpacity={0.75}
                  onPress={handleCopy}
                >
                  <Link2 color={colors.textPrimary} size={20} />
                  <Text style={styles.quickLabel}>Copy Link</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.quickCard}
                  activeOpacity={0.75}
                  onPress={handleShare}
                >
                  <Share color={colors.textPrimary} size={20} />
                  <Text style={styles.quickLabel}>Share</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.list}>
                <TouchableOpacity
                  style={styles.row}
                  activeOpacity={0.75}
                  onPress={() => {
                    onClose();
                    onNotInterested?.();
                  }}
                >
                  <EyeOff color={colors.textPrimary} size={19} />
                  <Text style={styles.rowText}>
                    Not interested in this post
                  </Text>
                </TouchableOpacity>

                {handle ? (
                  <TouchableOpacity
                    style={[styles.row, styles.rowDivider]}
                    activeOpacity={0.75}
                    onPress={() => {
                      onClose();
                      onUnfollow?.();
                    }}
                  >
                    <UserMinus color={colors.textPrimary} size={19} />
                    <Text style={styles.rowText}>Unfollow {handle}</Text>
                  </TouchableOpacity>
                ) : null}

                <TouchableOpacity
                  style={[styles.row, styles.rowDivider]}
                  activeOpacity={0.75}
                  onPress={() => {
                    onClose();
                    onReport?.();
                  }}
                >
                  <Flag color="#B91C1C" size={19} />
                  <Text style={styles.reportText}>Report post</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 23, 0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 24,
    gap: 16,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D8C7C0',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  closeBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickCard: {
    flex: 1,
    height: 70,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  list: {
    gap: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  rowText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  reportText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#B91C1C',
  },
});
