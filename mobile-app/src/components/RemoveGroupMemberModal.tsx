import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, UserMinus } from 'lucide-react-native';
import { colors } from '../theme';

interface RemoveGroupMemberModalProps {
  visible: boolean;
  memberName?: string;
  groupName?: string;
  avatar?: ImageSourcePropType;
  onCancel: () => void;
  onConfirm: (revokeLink: boolean) => void;
}

export default function RemoveGroupMemberModal({
  visible,
  memberName = 'Daniel Smith',
  groupName = 'Kyoto Trip Crew',
  avatar = require('../../assets/user_03.jpg'),
  onCancel,
  onConfirm,
}: RemoveGroupMemberModalProps) {
  const [revokeLink, setRevokeLink] = useState(false);
  const firstName = memberName.split(' ')[0];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          {/* Avatar + Badge */}
          <View style={styles.avatarWrap}>
            <Image source={avatar} style={styles.avatar} resizeMode="cover" />
            <View style={styles.badge}>
              <UserMinus color="#A61B0F" size={12} strokeWidth={2.3} />
            </View>
          </View>

          {/* Copy */}
          <Text style={styles.title}>Remove {memberName}?</Text>
          <Text style={styles.description}>
            {firstName} will be removed from{' '}
            <Text style={styles.bold}>{groupName}</Text> and won&apos;t receive
            new messages or polls. Previous messages remain visible.
          </Text>

          {/* Revoke Link Option */}
          <TouchableOpacity
            style={styles.optionBox}
            onPress={() => setRevokeLink((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View
              style={[styles.checkbox, revokeLink && styles.checkboxChecked]}
            >
              {revokeLink && (
                <Check color="#FFFFFF" size={11} strokeWidth={3} />
              )}
            </View>
            <Text style={styles.optionText}>
              Also revoke invite link access
            </Text>
          </TouchableOpacity>

          {/* Actions */}
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => onConfirm(revokeLink)}
            activeOpacity={0.85}
          >
            <Text style={styles.removeBtnText}>Remove Member</Text>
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
  avatarWrap: {
    position: 'relative',
    marginBottom: 14,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 999,
  },
  badge: {
    position: 'absolute',
    right: -4,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: '#FCE8E6',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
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
    backgroundColor: '#A61B0F',
    borderColor: '#A61B0F',
  },
  optionText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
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
