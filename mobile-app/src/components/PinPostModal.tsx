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
import { Pin } from 'lucide-react-native';
import { colors } from '../theme';

interface PinPostModalProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function PinPostModal({
  visible,
  onConfirm,
  onCancel,
}: PinPostModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.thumbWrap}>
            <Image
              source={require('../../assets/feed_02.png')}
              style={styles.thumb}
              resizeMode="cover"
            />
            <View style={styles.pinBadge}>
              <Pin color="#FFFFFF" size={13} strokeWidth={2.2} />
            </View>
          </View>

          <Text style={styles.title}>Pin post to profile?</Text>
          <Text style={styles.subtitle}>
            This post will stay pinned at the top of your profile grid. You can
            pin up to 3 posts at a time.
          </Text>

          <TouchableOpacity
            style={styles.confirmBtn}
            onPress={onConfirm}
            activeOpacity={0.85}
          >
            <Text style={styles.confirmText}>Pin to Profile</Text>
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
  thumbWrap: {
    width: 68,
    height: 68,
    marginBottom: 14,
  },
  thumb: {
    width: 68,
    height: 68,
    borderRadius: 12,
  },
  pinBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: '#FFFFFF',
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
  confirmBtn: {
    width: '100%',
    height: 46,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  confirmText: {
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
