import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Repeat2 } from 'lucide-react-native';
import { colors } from '../theme';

interface RepostModalProps {
  visible: boolean;
  onRepostNow: () => void;
  onQuote: () => void;
  onCancel: () => void;
}

export default function RepostModal({
  visible,
  onRepostNow,
  onQuote,
  onCancel,
}: RepostModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={styles.card} onPress={() => {}}>
          {/* Header Row */}
          <View style={styles.headerRow}>
            <View style={styles.iconCircle}>
              <Repeat2 color="#0E4E47" size={20} strokeWidth={2.2} />
            </View>
            <View style={styles.headerInfo}>
              <Text style={styles.title}>Repost to your feed?</Text>
              <Text style={styles.subtitle}>
                Share @sophia.studio's post with your followers
              </Text>
            </View>
          </View>

          {/* Post Preview Card */}
          <View style={styles.previewCard}>
            <Image
              source={require('../../assets/feed_02.png')}
              style={styles.thumb}
              resizeMode="cover"
            />
            <View style={styles.previewInfo}>
              <Text style={styles.author}>Sophia Wilson</Text>
              <Text style={styles.caption} numberOfLines={1}>
                Early morning light along the quiet...
              </Text>
            </View>
          </View>

          {/* Actions */}
          <TouchableOpacity
            style={styles.repostBtn}
            onPress={onRepostNow}
            activeOpacity={0.85}
          >
            <Text style={styles.repostText}>Repost Now</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quoteBtn}
            onPress={onQuote}
            activeOpacity={0.8}
          >
            <Text style={styles.quoteText}>Quote with Thought</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancel}
            activeOpacity={0.7}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 23, 0.48)',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#9BF3E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: {
    flex: 1,
  },
  title: {
    fontSize: 17.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 10,
    gap: 10,
    marginBottom: 16,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  previewInfo: {
    flex: 1,
  },
  author: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  caption: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  repostBtn: {
    height: 46,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  repostText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  quoteBtn: {
    height: 46,
    borderRadius: 10,
    backgroundColor: '#F6EFEA',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  quoteText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cancelBtn: {
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
