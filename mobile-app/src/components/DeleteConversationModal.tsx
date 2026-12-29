import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, Trash2 } from 'lucide-react-native';
import { colors } from '../theme';

interface DeleteConversationModalProps {
  visible: boolean;
  contactName?: string;
  onCancel: () => void;
  onConfirm: (deleteMedia: boolean) => void;
}

export default function DeleteConversationModal({
  visible,
  contactName = 'Daniel Smith',
  onCancel,
  onConfirm,
}: DeleteConversationModalProps) {
  const [deleteMedia, setDeleteMedia] = useState(true);
  const firstName = contactName.split(' ')[0];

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
            <Trash2 color="#A61B0F" size={22} strokeWidth={2} />
          </View>

          {/* Copy */}
          <Text style={styles.title}>Delete Conversation?</Text>
          <Text style={styles.description}>
            This will permanently delete your chat history with{' '}
            <Text style={styles.bold}>{contactName}</Text> from this device.{' '}
            {firstName} will still keep their copy.
          </Text>

          {/* Checkbox Option */}
          <TouchableOpacity
            style={styles.optionBox}
            onPress={() => setDeleteMedia((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View
              style={[styles.checkbox, deleteMedia && styles.checkboxChecked]}
            >
              {deleteMedia && (
                <Check color="#FFFFFF" size={11} strokeWidth={3} />
              )}
            </View>
            <Text style={styles.optionText}>
              Also delete shared media from device
            </Text>
          </TouchableOpacity>

          {/* Actions */}
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => onConfirm(deleteMedia)}
            activeOpacity={0.85}
          >
            <Text style={styles.deleteBtnText}>Delete Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancel}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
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
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  bold: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  optionBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  deleteBtn: {
    width: '100%',
    backgroundColor: '#A61B0F',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  deleteBtnText: {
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
