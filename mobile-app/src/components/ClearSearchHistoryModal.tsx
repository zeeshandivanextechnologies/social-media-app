import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { History, Info } from 'lucide-react-native';
import { colors } from '../theme';

interface ClearSearchHistoryModalProps {
  visible: boolean;
  count?: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ClearSearchHistoryModal({
  visible,
  count = 24,
  onCancel,
  onConfirm,
}: ClearSearchHistoryModalProps) {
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
            <History color="#A61B0F" size={22} strokeWidth={2} />
          </View>

          {/* Copy */}
          <Text style={styles.title}>Clear Search History?</Text>
          <Text style={styles.description}>
            Your <Text style={styles.bold}>{count} recent searches</Text> across
            accounts, hashtags, and places will be permanently removed from this
            device.
          </Text>

          {/* Info Box */}
          <View style={styles.infoBox}>
            <Info color="#138D75" size={16} strokeWidth={2} />
            <Text style={styles.infoText}>
              Saved places and followed hashtags will not be affected.
            </Text>
          </View>

          {/* Actions */}
          <TouchableOpacity
            style={styles.clearBtn}
            onPress={onConfirm}
            activeOpacity={0.85}
          >
            <Text style={styles.clearBtnText}>Clear All History</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancel}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelBtnText}>Keep History</Text>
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
  infoBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 16,
  },
  infoText: {
    flex: 1,
    fontSize: 11.5,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  clearBtn: {
    width: '100%',
    backgroundColor: '#A61B0F',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  clearBtnText: {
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
