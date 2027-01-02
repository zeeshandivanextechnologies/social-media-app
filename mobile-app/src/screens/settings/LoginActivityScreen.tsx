import React, { useEffect, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowLeft,
  Contrast,
  Laptop,
  MapPin,
  Smartphone,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';
import { getAuthSession } from '../../services/authSession';
import { apiRequest } from '../../services/api';
import AppToast, { ToastType } from '../../components/AppToast';

interface LoginActivityScreenProps {
  onBack?: () => void;
}

interface DeviceSession {
  id: string;
  name: string;
  meta: string;
  active: boolean;
  Icon: typeof Smartphone;
}

export default function LoginActivityScreen({
  onBack,
}: LoginActivityScreenProps) {
  const session = getAuthSession();
  const initialEmail = session.email || session.user?.email || '';
  const [accountEmail, setAccountEmail] = useState(initialEmail);
  const [devices, setDevices] = useState<DeviceSession[]>([
    {
      id: 'current',
      name:
        Platform.OS === 'web'
          ? 'Web Browser'
          : Platform.OS === 'ios'
            ? 'iOS Device'
            : 'Android Device',
      meta: `${initialEmail || 'Signed-in account'} \u00B7 Kanso App`,
      active: true,
      Icon: Platform.OS === 'web' ? Laptop : Smartphone,
    },
  ]);
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: ToastType }>({
    visible: false,
    message: '',
    type: 'info',
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!initialEmail) return;
      try {
        const res = await apiRequest<{ user?: { email?: string; username?: string } }>(
          `/api/auth/me?email=${encodeURIComponent(initialEmail)}`
        );
        if (!active) return;
        const resolvedEmail = res.data?.user?.email || initialEmail;
        setAccountEmail(resolvedEmail);
        setDevices([
          {
            id: 'current',
            name:
              Platform.OS === 'web'
                ? 'Web Browser'
                : Platform.OS === 'ios'
                  ? 'iOS Device'
                  : 'Android Device',
            meta: `${resolvedEmail} \u00B7 Kanso App`,
            active: true,
            Icon: Platform.OS === 'web' ? Laptop : Smartphone,
          },
        ]);
      } catch {
        // keep current device info
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [initialEmail]);

  const handleLogout = (id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
    setToast({ visible: true, message: 'Session logged out', type: 'info' });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Login Activity</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {!alertDismissed && (
          <View style={styles.alertCard}>
            <View style={styles.alertHeader}>
              <MapPin color="#92400E" size={18} />
              <View style={styles.alertTextWrap}>
                <Text style={styles.alertTitle}>Was this you?</Text>
                <Text style={styles.alertMeta}>
                  {Platform.OS === 'web' ? 'Web Browser' : Platform.OS === 'ios' ? 'iOS Device' : 'Android Device'}{' '}
                  {'\u00B7'} {accountEmail || 'Active session'}
                </Text>
              </View>
            </View>

            <View style={styles.alertActions}>
              <TouchableOpacity
                style={styles.yesBtn}
                activeOpacity={0.8}
                onPress={() => {
                  setAlertDismissed(true);
                  setToast({ visible: true, message: 'Login confirmed as yours', type: 'success' });
                }}
              >
                <Text style={styles.yesText}>This Was Me</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.noBtn}
                activeOpacity={0.85}
                onPress={() => {
                  setAlertDismissed(true);
                  setToast({ visible: true, message: 'Please update your password to stay safe', type: 'info' });
                }}
              >
                <Text style={styles.noText}>This Wasn&apos;t Me</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Where You&apos;re Logged In</Text>

          <View style={styles.list}>
            {devices.map((device) => {
              const Icon = device.Icon;
              return (
                <View key={device.id} style={styles.deviceCard}>
                  <View
                    style={[
                      styles.iconCircle,
                      device.active && styles.iconCircleActive,
                    ]}
                  >
                    <Icon
                      color={device.active ? '#0D5C54' : colors.textPrimary}
                      size={20}
                    />
                  </View>

                  <View style={styles.deviceInfo}>
                    <View style={styles.nameRow}>
                      <Text style={styles.deviceName}>{device.name}</Text>
                      {device.active && (
                        <View style={styles.activeBadge}>
                          <Text style={styles.activeText}>Active now</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.deviceMeta}>{device.meta}</Text>
                  </View>

                  {!device.active && (
                    <TouchableOpacity
                      style={styles.logoutBtn}
                      activeOpacity={0.75}
                      onPress={() => handleLogout(device.id)}
                    >
                      <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 20,
    paddingBottom: 32,
  },
  alertCard: {
    backgroundColor: '#FEF3C7',
    borderRadius: radius.lg,
    padding: 16,
    gap: 14,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  alertTextWrap: {
    flex: 1,
    gap: 2,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#92400E',
  },
  alertMeta: {
    fontSize: 12,
    color: '#92400E',
  },
  alertActions: {
    flexDirection: 'row',
    gap: 10,
  },
  yesBtn: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  yesText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  noBtn: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#991B1B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  list: {
    gap: 10,
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleActive: {
    backgroundColor: '#98F5E1',
  },
  deviceInfo: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  deviceName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  activeBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  activeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
  },
  deviceMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  logoutBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FDE2E1',
  },
  logoutText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
});
