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
import { User } from 'lucide-react-native';
import { colors } from '../theme';

interface UnfollowModalProps {
  visible: boolean;
  username: string;
  displayName: string;
  avatar?: any;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function UnfollowModal({
  visible,
  username,
  displayName,
  avatar,
  onConfirm,
  onCancel,
}: UnfollowModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={styles.card} onPress={() => {}}>
          {avatar ? (
            <Image source={avatar} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarFallback]}>
              <User color={colors.textSecondary} size={30} strokeWidth={1.75} />
            </View>
          )}

          <Text style={styles.title}>Unfollow @{username}?</Text>
          <Text style={styles.subtitle}>
            Their posts and stories will no longer appear in your Following
            feed. You can follow {displayName} again anytime.
          </Text>

          <TouchableOpacity
            style={styles.unfollowBtn}
            onPress={onConfirm}
            activeOpacity={0.85}
          >
            <Text style={styles.unfollowText}>Unfollow</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancel}
            activeOpacity={0.8}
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    marginBottom: 14,
  },
  avatarFallback: {
    backgroundColor: '#F6ECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  unfollowBtn: {
    width: '100%',
    height: 46,
    borderRadius: 10,
    backgroundColor: '#B91C1C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  unfollowText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cancelBtn: {
    width: '100%',
    height: 46,
    borderRadius: 10,
    backgroundColor: '#F6EFEA',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
