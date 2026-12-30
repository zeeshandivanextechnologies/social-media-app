import React, { useState } from 'react';
import {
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
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [showOtherSession, setShowOtherSession] = useState(true);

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
        {/* Status Banner */}
        <View style={styles.statusBanner}>
          <View style={styles.shieldCircle}>
            <Shield color="#FFFFFF" size={20} strokeWidth={2.2} />
          </View>
          <View style={styles.rowInfo}>
            <Text style={styles.statusTitle}>Your account is protected</Text>
            <Text style={styles.statusSub}>
              2FA is enabled via Authenticator App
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
              <Text style={styles.rowSubtitle}>Last changed 3 months ago</Text>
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
              <Text style={styles.greenSub}>
                On · Authenticator & Backup Codes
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
            onPress={() => setLoginAlerts((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Unrecognized Login Alerts</Text>
              <Text style={styles.rowSubtitle}>Notify via email & push</Text>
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
          {showOtherSession && (
            <TouchableOpacity
              onPress={() => setShowOtherSession(false)}
              activeOpacity={0.7}
            >
              <Text style={styles.logoutOthersText}>Log out others</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.sessionsList}>
          <View style={styles.sessionCardCurrent}>
            <Smartphone color={colors.primary} size={22} strokeWidth={1.9} />
            <View style={styles.rowInfo}>
              <View style={styles.deviceRow}>
                <Text style={styles.rowTitle}>iPhone 15 Pro</Text>
                <View style={styles.thisDevicePill}>
                  <Text style={styles.thisDeviceText}>This device</Text>
                </View>
              </View>
              <Text style={styles.rowSubtitle}>
                San Francisco, CA · Active now
              </Text>
            </View>
          </View>

          {showOtherSession && (
            <View style={styles.sessionCard}>
              <Laptop
                color={colors.textSecondary}
                size={22}
                strokeWidth={1.9}
              />
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>MacBook Pro · Chrome</Text>
                <Text style={styles.rowSubtitle}>Kyoto, Japan · 2h ago</Text>
              </View>
              <TouchableOpacity
                style={styles.signOutBtn}
                onPress={() => setShowOtherSession(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.signOutText}>Sign out</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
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
