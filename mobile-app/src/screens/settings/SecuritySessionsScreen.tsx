import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Contrast,
  Laptop,
  Shield,
  Smartphone,
} from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import {
  getAuthSession,
  SessionUser,
  setAuthSession,
} from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';

interface SecuritySessionsScreenProps {
  onBack?: () => void;
  onOpenChangePassword?: () => void;
  onOpenTwoFactor?: () => void;
}

export default function SecuritySessionsScreen({
  onBack,
  onOpenChangePassword,
  onOpenTwoFactor,
}: SecuritySessionsScreenProps) {
  const [user, setUser] = useState<
    | (SessionUser & {
        twoFactorEnabled?: boolean;
        twoFactorMethod?: string | null;
        cameraPermission?: boolean;
        micPermission?: boolean;
        notifPermission?: boolean;
      })
    | null
  >(getAuthSession().user);
  const [loading, setLoading] = useState(!getAuthSession().user);
  const [loginAlerts, setLoginAlerts] = useState(
    Boolean(
      (getAuthSession().user as { notifPermission?: boolean } | null)
        ?.notifPermission ?? false
    )
  );
  const [savingAlerts, setSavingAlerts] = useState(false);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: ToastType;
  }>({ visible: false, message: '', type: 'info' });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ visible: true, message, type });
  };

  useEffect(() => {
    const session = getAuthSession();
    const headers: Record<string, string> = {};
    if (session.accessToken) {
      headers.Authorization = `Bearer ${session.accessToken}`;
    }
    const query =
      !session.accessToken && session.email
        ? `?email=${encodeURIComponent(session.email)}`
        : '';

    if (!session.accessToken && !session.email) {
      setLoading(false);
      return;
    }

    apiRequest<{
      user: SessionUser & {
        twoFactorEnabled?: boolean;
        twoFactorMethod?: string | null;
        cameraPermission?: boolean;
        micPermission?: boolean;
        notifPermission?: boolean;
      };
    }>(`/api/auth/me${query}`, { headers })
      .then((res) => {
        if (res.data?.user) {
          setUser(res.data.user);
          setLoginAlerts(Boolean(res.data.user.notifPermission));
          setAuthSession({ user: res.data.user });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleToggleLoginAlerts = async () => {
    if (savingAlerts) return;
    const email = user?.email || getAuthSession().email;
    const nextValue = !loginAlerts;
    setLoginAlerts(nextValue);

    if (!email) return;
    setSavingAlerts(true);
    try {
      await apiRequest('/api/auth/save-permissions', {
        method: 'POST',
        body: JSON.stringify({
          email,
          camera: Boolean(user?.cameraPermission),
          microphone: Boolean(user?.micPermission),
          notifications: nextValue,
        }),
      });
      setUser((prev) =>
        prev ? { ...prev, notifPermission: nextValue } : prev
      );
      showToast(
        nextValue ? 'Login alerts enabled.' : 'Login alerts disabled.',
        'success'
      );
    } catch {
      setLoginAlerts(!nextValue);
      showToast('Failed to update login alert setting.', 'error');
    } finally {
      setSavingAlerts(false);
    }
  };

  const currentDeviceName =
    Platform.OS === 'web'
      ? 'Web Browser'
      : Platform.OS === 'android'
      ? 'Android Device'
      : Platform.OS === 'ios'
      ? 'iOS Device'
      : 'Current Device';
  const currentDeviceSub = user?.email
    ? `${user.email} · Active now`
    : 'Active now';

  const is2faOn = Boolean(user?.twoFactorEnabled);
  const methodLabel =
    user?.twoFactorMethod === 'sms' ? 'SMS' : 'Authenticator App';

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
          <Text style={styles.headerTitle}>Security & Sessions</Text>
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
      >
        {loading ? (
          <View style={{ paddingVertical: 32, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : (
        <>
        {/* Status Banner */}
        <View
          style={[
            styles.statusBanner,
            !is2faOn && { backgroundColor: '#FEF3C7', borderColor: '#FDE68A' },
          ]}
        >
          <View
            style={[
              styles.shieldCircle,
              !is2faOn && { backgroundColor: '#B45309' },
            ]}
          >
            <Shield color="#FFFFFF" size={20} strokeWidth={2.2} />
          </View>
          <View style={styles.rowInfo}>
            <Text
              style={[
                styles.statusTitle,
                !is2faOn && { color: '#92400E' },
              ]}
            >
              {is2faOn
                ? 'Your account is protected'
                : 'Protect your account with 2FA'}
            </Text>
            <Text
              style={[
                styles.statusSub,
                !is2faOn && { color: '#92400E' },
              ]}
            >
              {is2faOn
                ? `2FA is enabled via ${methodLabel}`
                : 'Two-factor authentication is currently turned off'}
            </Text>
          </View>
        </View>

        {/* AUTHENTICATION */}
        <Text style={styles.sectionLabel}>AUTHENTICATION</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenChangePassword}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Password</Text>
              <Text style={styles.rowSubtitle}>Update your account password</Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenTwoFactor}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Two-Factor Authentication</Text>
              <Text
                style={
                  is2faOn
                    ? styles.greenSub
                    : [styles.rowSubtitle, { color: '#B45309' }]
                }
              >
                {is2faOn
                  ? `On · ${methodLabel}`
                  : 'Off · Tap to set up'}
              </Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={handleToggleLoginAlerts}
            activeOpacity={0.75}
            disabled={savingAlerts}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Unrecognized Login Alerts</Text>
              <Text style={styles.rowSubtitle}>
                {loginAlerts
                  ? 'Enabled · Notify via email & push'
                  : 'Disabled · Tap to enable'}
              </Text>
            </View>
            <View
              style={[styles.checkbox, loginAlerts && styles.checkboxSelected]}
            >
              {loginAlerts && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* WHERE YOU'RE LOGGED IN */}
        <View style={[styles.sectionHeaderRow, styles.sectionGap]}>
          <Text style={styles.sectionLabel}>WHERE YOU'RE LOGGED IN</Text>
        </View>

        <View style={styles.sessionsList}>
          <View style={styles.sessionCardCurrent}>
            {Platform.OS === 'web' ? (
              <Laptop color={colors.primary} size={22} strokeWidth={1.9} />
            ) : (
              <Smartphone color={colors.primary} size={22} strokeWidth={1.9} />
            )}
            <View style={styles.rowInfo}>
              <View style={styles.deviceRow}>
                <Text style={styles.rowTitle}>{currentDeviceName}</Text>
                <View style={styles.thisDevicePill}>
                  <Text style={styles.thisDeviceText}>This device</Text>
                </View>
              </View>
              <Text style={styles.rowSubtitle}>{currentDeviceSub}</Text>
            </View>
          </View>
        </View>
          </>
        )}
      </ScrollView>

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
    paddingBottom: 28,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF3',
    borderWidth: 1,
    borderColor: '#BFE6CC',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 22,
    gap: 12,
  },
  shieldCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E7F34',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  statusSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  sectionGap: {
    marginTop: 22,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  logoutOthersText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#B91C1C',
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowInfo: {
    flex: 1,
    marginRight: 10,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  greenSub: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '600',
    color: '#1D7A46',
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
  sessionsList: {
    gap: 10,
  },
  sessionCardCurrent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  sessionCard: {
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
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  thisDevicePill: {
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  thisDeviceText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#14532D',
  },
  signOutBtn: {
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  signOutText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
