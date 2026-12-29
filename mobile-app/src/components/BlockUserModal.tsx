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
import { Ban, Check } from 'lucide-react-native';
import { colors } from '../theme';

interface BlockUserModalProps {
  visible: boolean;
  userName?: string;
  avatar?: ImageSourcePropType;
  onCancel: () => void;
  onConfirm: (reportSpam: boolean) => void;
}

export default function BlockUserModal({
  visible,
  userName = 'Sophia Wilson',
  avatar = require('../../assets/user_04.jpg'),
  onCancel,
  onConfirm,
}: BlockUserModalProps) {
  const [reportSpam, setReportSpam] = useState(false);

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
              <Ban color="#A61B0F" size={12} strokeWidth={2.4} />
            </View>
          </View>

          {/* Copy */}
          <Text style={styles.title}>Block {userName}?</Text>
          <Text style={styles.description}>
            They won&apos;t be able to message, call, or find your profile on
            Kanso. They won&apos;t be notified that you blocked them.
          </Text>

          {/* Report Option */}
          <TouchableOpacity
            style={styles.optionBox}
            onPress={() => setReportSpam((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View
              style={[styles.checkbox, reportSpam && styles.checkboxChecked]}
            >
              {reportSpam && (
                <Check color="#FFFFFF" size={11} strokeWidth={3} />
              )}
            </View>
            <Text style={styles.optionText}>
              Report spam or abusive messages
            </Text>
          </TouchableOpacity>

          {/* Actions */}
          <TouchableOpacity
            style={styles.blockBtn}
            onPress={() => onConfirm(reportSpam)}
            activeOpacity={0.85}
          >
            <Text style={styles.blockBtnText}>Block User</Text>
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
  blockBtn: {
    width: '100%',
    backgroundColor: '#A61B0F',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  blockBtnText: {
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
