import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, LogOut } from 'lucide-react-native';
import { colors } from '../theme';

interface LogoutConfirmationModalProps {
  visible: boolean;
  handle?: string;
  onCancel: () => void;
  onConfirm: (rememberLogin: boolean) => void;
}

export default function LogoutConfirmationModal({
  visible,
  handle,
  onCancel,
  onConfirm,
}: LogoutConfirmationModalProps) {
  const [remember, setRemember] = useState(true);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <LogOut color="#991B1B" size={24} />
          </View>

          <Text style={styles.title}>Log Out of Kanso?</Text>
          <Text style={styles.subtitle}>
            {handle
              ? `You are signed in as ${handle}. Your drafts and saved posts will stay safe.`
              : 'Your drafts and saved posts will stay safe.'}
          </Text>

          <TouchableOpacity
            style={styles.rememberRow}
            activeOpacity={0.8}
            onPress={() => setRemember((prev) => !prev)}
          >
            <Text style={styles.rememberText}>
              Remember login info for quick sign-in
            </Text>
            <View
              style={[styles.checkbox, remember && styles.checkboxChecked]}
            >
              {remember && <Check color="#FFFFFF" size={13} strokeWidth={3} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.logoutBtn}
            activeOpacity={0.85}
            onPress={() => onConfirm(remember)}
          >
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
            activeOpacity={0.8}
            onPress={onCancel}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 23, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FDE2E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 6,
  },
  rememberRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 11,
    gap: 8,
    marginBottom: 4,
  },
  rememberText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  logoutBtn: {
    width: '100%',
    height: 46,
    borderRadius: 23,
    backgroundColor: '#991B1B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  cancelBtn: {
    width: '100%',
    height: 46,
    borderRadius: 23,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
});
