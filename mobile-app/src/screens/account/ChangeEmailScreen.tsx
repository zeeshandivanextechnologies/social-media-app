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
  Contrast,
  Eye,
  EyeOff,
  Mail,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession, setAuthSession } from '../../services/authSession';
import AppToast from '../../components/AppToast';

interface ChangeEmailScreenProps {
  onBack?: () => void;
  onSendCode?: () => void;
}

export default function ChangeEmailScreen({
  onBack,
  onSendCode,
}: ChangeEmailScreenProps) {
  const session = getAuthSession();
  const currentEmail = session.user?.email || session.email || '';
  const isVerified = Boolean(session.user?.isVerified);

  const [newEmail, setNewEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleSendCode = async () => {
    const cleanNew = newEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanNew)) {
      setToastMsg('Please enter a valid new email address.');
      return;
    }
    if (!password) {
      setToastMsg('Please enter your current password.');
      return;
    }
    if (!currentEmail) {
      setToastMsg('Please sign in first.');
      return;
    }

    setLoading(true);
    try {
      await apiRequest('/api/auth/change-email', {
        method: 'POST',
        body: JSON.stringify({
          currentEmail: currentEmail.trim().toLowerCase(),
          newEmail: cleanNew,
          currentPassword: password,
        }),
      });
      setAuthSession({
        email: cleanNew,
        user: session.user
          ? { ...session.user, email: cleanNew, isVerified: false }
          : null,
      });
      onSendCode?.();
    } catch (err) {
      setToastMsg(
        err instanceof Error ? err.message : 'Could not update email.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppToast
        visible={Boolean(toastMsg)}
        message={toastMsg}
        onDismiss={() => setToastMsg('')}
      />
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
          <Text style={styles.headerTitle}>Change Email</Text>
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
        {/* Current Email Card */}
        <View style={styles.currentCard}>
          <View>
            <Text style={styles.currentLabel}>CURRENT EMAIL</Text>
            <Text style={styles.currentEmail}>
              {currentEmail || 'Not signed in'}
            </Text>
          </View>
          <View
            style={[
              styles.verifiedPill,
              !isVerified && { backgroundColor: '#FEF3C7' },
            ]}
          >
            <Text
              style={[
                styles.verifiedText,
                !isVerified && { color: '#92400E' },
              ]}
            >
              {isVerified ? 'Verified' : 'Unverified'}
            </Text>
          </View>
        </View>

        {/* New Email Address */}
        <Text style={styles.fieldLabel}>New Email Address</Text>
        <View
          style={[styles.inputBox, emailFocused && styles.inputBoxFocused]}
        >
          <TextInput
            style={styles.input}
            value={newEmail}
            onChangeText={setNewEmail}
            placeholder="name@example.com"
            placeholderTextColor="#8F7872"
            autoCapitalize="none"
            keyboardType="email-address"
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
          />
        </View>

        {/* Current Password */}
        <Text style={[styles.fieldLabel, styles.fieldGap]}>
          Current Password
        </Text>
        <View
          style={[styles.inputBox, passwordFocused && styles.inputBoxFocused]}
        >
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter current password"
            placeholderTextColor="#8F7872"
            secureTextEntry={!showPassword}
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
          />
          <TouchableOpacity
            onPress={() => setShowPassword((prev) => !prev)}
            activeOpacity={0.7}
          >
            {showPassword ? (
              <EyeOff color={colors.textSecondary} size={19} strokeWidth={1.9} />
            ) : (
              <Eye color={colors.textSecondary} size={19} strokeWidth={1.9} />
            )}
          </TouchableOpacity>
        </View>
        <Text style={styles.helperText}>
          Required to confirm ownership before updating your recovery email.
        </Text>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Mail
            color="#1D639A"
            size={18}
            strokeWidth={2}
            style={styles.mailIcon}
          />
          <Text style={styles.infoText}>
            We will send a 6-digit verification code to your new email address.
            Your current email remains active until verification is complete.
          </Text>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.sendBtn, loading && { opacity: 0.7 }]}
          onPress={handleSendCode}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.sendBtnText}>Send Verification Code</Text>
          )}
        </TouchableOpacity>
      </View>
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
  currentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 20,
  },
  currentLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  currentEmail: {
    marginTop: 3,
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  verifiedPill: {
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  verifiedText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#14532D',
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
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    fontSize: 14.5,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  helperText: {
    marginTop: 8,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#EFF6FC',
    borderWidth: 1,
    borderColor: '#C6DDF2',
    borderRadius: 14,
    padding: 14,
  },
  mailIcon: {
    marginTop: 1,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sendBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  sendBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
