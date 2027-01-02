import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  ChevronRight,
  Contrast,
  KeyRound,
  UserCircle,
} from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import {
  getAuthSession,
  SessionUser,
  setAuthSession,
} from '../../services/authSession';

interface AccountCenterScreenProps {
  onBack?: () => void;
  onEditEmail?: () => void;
  onEditPhone?: () => void;
  onEditUsername?: () => void;
  onOpenConnectedAccounts?: () => void;
}

export default function AccountCenterScreen({
  onBack,
  onEditEmail,
  onEditPhone,
  onEditUsername,
  onOpenConnectedAccounts,
}: AccountCenterScreenProps) {
  const [user, setUser] = useState<SessionUser | null>(getAuthSession().user);
  const [loading, setLoading] = useState(!getAuthSession().user);
  const [accountType, setAccountType] = useState<'Creator Account' | 'Personal Account'>('Creator Account');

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

    apiRequest<{ user: SessionUser }>(`/api/auth/me${query}`, { headers })
      .then((res) => {
        if (res.data?.user) {
          setUser(res.data.user);
          setAuthSession({ user: res.data.user });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const isVerified = Boolean(user?.isVerified);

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
          <Text style={styles.headerTitle}>Account Center</Text>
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
          <View style={{ paddingVertical: 40, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : (
        <>
        {/* CONTACT & IDENTITY */}
        <Text style={styles.sectionLabel}>CONTACT & IDENTITY</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.infoRow, styles.rowBorder]}
            onPress={onEditEmail}
            activeOpacity={0.75}
          >
            <View style={styles.infoLeft}>
              <Text style={styles.infoLabel}>Email Address</Text>
              <Text style={styles.infoValue}>
                {user?.email || 'Not added'}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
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
              <ChevronRight
                color={colors.textSecondary}
                size={18}
                strokeWidth={2}
              />
            </View>
          </TouchableOpacity>

          <View style={[styles.infoRow, styles.rowBorder]}>
            <View style={styles.infoLeft}>
              <Text style={styles.infoLabel}>Phone Number</Text>
              <Text style={styles.infoValue}>
                {user?.phone || 'Not added'}
              </Text>
            </View>
            <TouchableOpacity onPress={onEditPhone} activeOpacity={0.7}>
              <Text style={styles.editText}>
                {user?.phone ? 'Edit' : 'Add'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.infoRow}
            onPress={onEditUsername}
            activeOpacity={0.75}
          >
            <View style={styles.infoLeft}>
              <Text style={styles.infoLabel}>Username</Text>
              <Text style={styles.infoValue}>
                {user?.username ? `@${user.username}` : 'Not set'}
              </Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>
        </View>

        {/* ACCOUNT TYPE */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          ACCOUNT TYPE
        </Text>
        <View style={styles.accountTypeCard}>
          <View style={styles.accountTypeTop}>
            <View style={styles.infoLeft}>
              <Text style={styles.accountTypeTitle}>{accountType}</Text>
              <Text style={styles.accountTypeSub}>
                Access insights, scheduling & badges
              </Text>
            </View>
            <View style={styles.activePill}>
              <Text style={styles.activeText}>Active</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.switchBtn}
            onPress={() =>
              setAccountType((prev) =>
                prev === 'Creator Account'
                  ? 'Personal Account'
                  : 'Creator Account',
              )
            }
            activeOpacity={0.8}
          >
            <Text style={styles.switchBtnText}>Switch Account Type</Text>
          </TouchableOpacity>
        </View>

        {/* CONNECTED LOGINS */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          CONNECTED LOGINS
        </Text>
        <View style={styles.groupCard}>
          <View style={[styles.loginRow, styles.rowBorder]}>
            <KeyRound color={colors.textSecondary} size={18} strokeWidth={1.9} />
            <Text style={styles.loginTitle}>Apple ID</Text>
            <Text style={styles.linkText}>Coming soon</Text>
          </View>

          <TouchableOpacity
            style={styles.loginRow}
            onPress={onOpenConnectedAccounts}
            activeOpacity={0.75}
          >
            <UserCircle
              color={colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <Text style={styles.loginTitle}>Google Account</Text>
            <Text style={styles.linkText}>Link</Text>
          </TouchableOpacity>
        </View>
        </>
        )}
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
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  infoRow: {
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
  infoLeft: {
    flex: 1,
    marginRight: 10,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  infoValue: {
    marginTop: 2,
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  verifiedPill: {
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  verifiedText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#14532D',
  },
  editText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  accountTypeCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
  },
  accountTypeTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  accountTypeTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  accountTypeSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  activePill: {
    backgroundColor: '#9BF3E8',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  activeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0E4E47',
  },
  switchBtn: {
    height: 42,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9ADA6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 15,
    gap: 10,
  },
  loginTitle: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  connectedText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D7A46',
  },
  linkText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
});
