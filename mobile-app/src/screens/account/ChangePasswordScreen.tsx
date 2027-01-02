import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  Contrast,
  Eye,
  EyeOff,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';

interface ChangePasswordScreenProps {
  onBack?: () => void;
  onForgotPassword?: () => void;
  onUpdate?: () => void;
}

export default function ChangePasswordScreen({
  onBack,
  onForgotPassword,
  onUpdate,
}: ChangePasswordScreenProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [signOutOthers, setSignOutOthers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: ToastType;
  }>({ visible: false, message: '', type: 'info' });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ visible: true, message, type });
  };

  const hasMinLength = newPassword.length >= 8;
  const hasComplexity =
    /[A-Z]/.test(newPassword) &&
    /[0-9]/.test(newPassword) &&
    /[^A-Za-z0-9]/.test(newPassword);
  const isDifferent =
    newPassword.length > 0 &&
    currentPassword.length > 0 &&
    newPassword !== currentPassword;
  const isMatching = hasMinLength && newPassword === confirmPassword;

  const strengthScore =
    (hasMinLength ? 1 : 0) +
    (/[A-Z]/.test(newPassword) ? 1 : 0) +
    (/[0-9]/.test(newPassword) ? 1 : 0) +
    (/[^A-Za-z0-9]/.test(newPassword) ? 1 : 0);

  const strengthMeta =
    newPassword.length === 0
      ? { label: '', color: '#E0BFB9' }
      : strengthScore <= 1
      ? { label: 'Weak', color: '#DC2626' }
      : strengthScore === 2
      ? { label: 'Fair', color: '#D97706' }
      : strengthScore === 3
      ? { label: 'Good', color: '#2563EB' }
      : { label: 'Strong', color: '#1E7F34' };

  const canSubmit =
    currentPassword.length > 0 &&
    isMatching &&
    hasComplexity &&
    isDifferent &&
    !submitting;

  const handleUpdatePassword = async () => {
    if (!canSubmit) return;
    const session = getAuthSession();
    const email = session.email || session.user?.email;
    if (!email) {
      showToast('Please sign in again to update your password.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({
          email,
          currentPassword,
          newPassword,
        }),
      });
      showToast('Password updated successfully.', 'success');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        onUpdate?.();
      }, 600);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to update password.';
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Change Password</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Current Password */}
        <View style={styles.labelRow}>
          <Text style={styles.fieldLabel}>Current Password</Text>
          <TouchableOpacity onPress={onForgotPassword} activeOpacity={0.7}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            value={currentPassword}
            onChangeText={setCurrentPassword}
            secureTextEntry={!showCurrent}
            placeholder="Current password"
            placeholderTextColor="#8F7872"
          />
          <TouchableOpacity
            onPress={() => setShowCurrent((prev) => !prev)}
            activeOpacity={0.7}
          >
            {showCurrent ? (
              <EyeOff color={colors.textSecondary} size={19} strokeWidth={1.9} />
            ) : (
              <Eye color={colors.textSecondary} size={19} strokeWidth={1.9} />
            )}
          </TouchableOpacity>
        </View>

        {/* New Password */}
        <Text style={[styles.fieldLabel, styles.fieldGap]}>New Password</Text>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry={!showNew}
            placeholder="New password"
            placeholderTextColor="#8F7872"
          />
          <TouchableOpacity
            onPress={() => setShowNew((prev) => !prev)}
            activeOpacity={0.7}
          >
            {showNew ? (
              <EyeOff color={colors.textSecondary} size={19} strokeWidth={1.9} />
            ) : (
              <Eye color={colors.textSecondary} size={19} strokeWidth={1.9} />
            )}
          </TouchableOpacity>
        </View>

        {/* Strength Bar */}
        <View style={styles.strengthRow}>
          <View style={styles.strengthBars}>
            {[1, 2, 3, 4].map((idx) => (
              <View
                key={idx}
                style={[
                  styles.strengthSeg,
                  {
                    backgroundColor:
                      idx <= strengthScore ? strengthMeta.color : '#E9D6D1',
                  },
                ]}
              />
            ))}
          </View>
          {strengthMeta.label ? (
            <Text style={[styles.strengthLabel, { color: strengthMeta.color }]}>
              {strengthMeta.label}
            </Text>
          ) : null}
        </View>

        {/* Re-type New Password */}
        <Text style={[styles.fieldLabel, styles.fieldGap]}>
          Re-type New Password
        </Text>
        <View
          style={[
            styles.inputBox,
            isMatching && styles.inputBoxMatch,
          ]}
        >
          <TextInput
            style={styles.input}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirm}
            placeholder="Confirm new password"
            placeholderTextColor="#8F7872"
          />
          <TouchableOpacity
            onPress={() => setShowConfirm((prev) => !prev)}
            activeOpacity={0.7}
            accessibilityLabel={
              showConfirm ? 'Hide confirm password' : 'Show confirm password'
            }
          >
            {showConfirm ? (
              <EyeOff color={colors.textSecondary} size={19} strokeWidth={1.9} />
            ) : (
              <Eye color={colors.textSecondary} size={19} strokeWidth={1.9} />
            )}
          </TouchableOpacity>
        </View>

        {/* Password Requirements Card */}
        <View style={styles.reqCard}>
          <Text style={styles.reqTitle}>PASSWORD REQUIREMENTS</Text>
          <View style={styles.reqRow}>
            {hasMinLength ? (
              <CheckCircle2 color="#1E7F34" size={16} strokeWidth={2.2} />
            ) : (
              <Circle color={colors.textSecondary} size={16} strokeWidth={2} />
            )}
            <Text
              style={[
                styles.reqText,
                !hasMinLength && { color: colors.textSecondary },
              ]}
            >
              At least 8 characters
            </Text>
          </View>
          <View style={styles.reqRow}>
            {hasComplexity ? (
              <CheckCircle2 color="#1E7F34" size={16} strokeWidth={2.2} />
            ) : (
              <Circle color={colors.textSecondary} size={16} strokeWidth={2} />
            )}
            <Text
              style={[
                styles.reqText,
                !hasComplexity && { color: colors.textSecondary },
              ]}
            >
              Mix of uppercase, numbers & symbols
            </Text>
          </View>
          <View style={styles.reqRow}>
            {isDifferent ? (
              <CheckCircle2 color="#1E7F34" size={16} strokeWidth={2.2} />
            ) : (
              <Circle color={colors.textSecondary} size={16} strokeWidth={2} />
            )}
            <Text
              style={[
                styles.reqText,
                !isDifferent && { color: colors.textSecondary },
              ]}
            >
              Different from your current password
            </Text>
          </View>
        </View>

        {/* Sign Out Other Devices */}
        <TouchableOpacity
          style={styles.signOutCard}
          onPress={() => setSignOutOthers((prev) => !prev)}
          activeOpacity={0.8}
        >
          <View style={styles.signOutInfo}>
            <Text style={styles.signOutTitle}>Sign out of other devices</Text>
            <Text style={styles.signOutSub}>
              Recommended if you suspect unauthorized access
            </Text>
          </View>
          <View
            style={[
              styles.checkbox,
              signOutOthers && styles.checkboxSelected,
            ]}
          >
            {signOutOthers && (
              <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
            )}
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.updateBtn, !canSubmit && styles.updateBtnDisabled]}
          onPress={handleUpdatePassword}
          disabled={!canSubmit}
          activeOpacity={0.85}
        >
          {submitting ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.updateBtnText}>Update Password</Text>
          )}
        </TouchableOpacity>
      </View>

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18.5,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  fieldGap: {
    marginTop: 16,
  },
  forgotText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 8,
  },
  inputBox: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 16,
    gap: 8,
  },
  inputBoxMatch: {
    borderColor: '#1E7F34',
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    fontSize: 14.5,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  strengthBars: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
  },
  strengthSeg: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#1E7F34',
  },
  strengthLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E7F34',
  },
  reqCard: {
    marginTop: 20,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    gap: 8,
  },
  reqTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 2,
  },
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reqText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1E7F34',
  },
  signOutCard: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  signOutInfo: {
    flex: 1,
  },
  signOutTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  signOutSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  updateBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  updateBtnDisabled: {
    opacity: 0.45,
  },
  updateBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
