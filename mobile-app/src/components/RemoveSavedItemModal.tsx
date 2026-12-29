import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BookmarkMinus } from 'lucide-react-native';
import { colors } from '../theme';

interface RemoveSavedItemModalProps {
  visible: boolean;
  collectionName?: string;
  itemTitle?: string;
  itemMeta?: string;
  thumbnail?: ImageSourcePropType;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function RemoveSavedItemModal({
  visible,
  collectionName = 'Kyoto Trip',
  itemTitle = 'Quiet stone alleys in Kyoto',
  itemMeta = '@sophia.kyoto · Post',
  thumbnail = require('../../assets/feed_01.png'),
  onCancel,
  onConfirm,
}: RemoveSavedItemModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          {/* Icon */}
          <View style={styles.iconCircle}>
            <BookmarkMinus color="#A61B0F" size={22} strokeWidth={2} />
          </View>

          {/* Copy */}
          <Text style={styles.title}>Remove from Saved?</Text>
          <Text style={styles.description}>
            This post will be removed from{' '}
            <Text style={styles.bold}>{collectionName}</Text> and your saved
            items list.
          </Text>

          {/* Item Preview */}
          <View style={styles.previewBox}>
            <Image
              source={thumbnail}
              style={styles.thumb}
              resizeMode="cover"
            />
            <View style={styles.previewInfo}>
              <Text style={styles.previewTitle} numberOfLines={1}>
                {itemTitle}
              </Text>
              <Text style={styles.previewMeta} numberOfLines={1}>
                {itemMeta}
              </Text>
            </View>
          </View>

          {/* Actions */}
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={onConfirm}
            activeOpacity={0.85}
          >
            <Text style={styles.removeBtnText}>Remove Item</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancel}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelBtnText}>Keep Saved</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(28, 22, 18, 0.58)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 26,
    paddingBottom: 20,
    alignItems: 'center',
  },
  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 999,
    backgroundColor: '#FCE8E6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  bold: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  previewBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    marginBottom: 16,
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  previewInfo: {
    flex: 1,
    minWidth: 0,
  },
  previewTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  previewMeta: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 1,
  },
  removeBtn: {
    width: '100%',
    backgroundColor: '#A61B0F',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  removeBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cancelBtn: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
