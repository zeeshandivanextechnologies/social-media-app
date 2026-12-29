import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface GroupAdminSettingsScreenProps {
  onBack?: () => void;
  onOpenRequests?: () => void;
  onToggleTheme?: () => void;
}

export default function GroupAdminSettingsScreen({
  onBack,
  onOpenRequests,
  onToggleTheme,
}: GroupAdminSettingsScreenProps) {
  const [editGroupInfo, setEditGroupInfo] = useState(false);
  const [sendMessages, setSendMessages] = useState(true);
  const [addMembers, setAddMembers] = useState(true);
  const [approveNew, setApproveNew] = useState(true);
  const [coAdminDismissed, setCoAdminDismissed] = useState(false);

  const memberPermissions = [
    {
      id: 'edit',
      title: 'Edit Group Info',
      subtitle: 'Change group name, photo, and description',
      checked: editGroupInfo,
      onToggle: () => setEditGroupInfo((prev) => !prev),
    },
    {
      id: 'send',
      title: 'Send Messages',
      subtitle: 'Turn off for announcement-only mode',
      checked: sendMessages,
      onToggle: () => setSendMessages((prev) => !prev),
    },
    {
      id: 'add',
      title: 'Add Other Members',
      subtitle: 'Allow members to invite followers',
      checked: addMembers,
      onToggle: () => setAddMembers((prev) => !prev),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Admin Settings</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Members Can */}
        <Text style={styles.sectionLabel}>MEMBERS CAN</Text>
        <View style={styles.card}>
          {memberPermissions.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.row, index > 0 && styles.rowDivider]}
              onPress={item.onToggle}
              activeOpacity={0.75}
            >
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
              </View>
              <View
                style={[
                  styles.checkbox,
                  item.checked && styles.checkboxChecked,
                ]}
              >
                {item.checked && (
                  <Check color="#FFFFFF" size={13} strokeWidth={3} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Admin Controls */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          ADMIN CONTROLS
        </Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setApproveNew((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Approve New Members</Text>
              <Text style={styles.rowSubtitle}>
                Admins must approve join requests
              </Text>
            </View>
            <View
              style={[styles.checkbox, approveNew && styles.checkboxChecked]}
            >
              {approveNew && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={onOpenRequests}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Pending Requests</Text>
              <Text style={styles.rowSubtitle}>
                2 people waiting for approval
              </Text>
            </View>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Group Admins */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          GROUP ADMINS ({coAdminDismissed ? 1 : 2})
        </Text>
        <View style={styles.card}>
          <View style={styles.adminRow}>
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Alex Morgan</Text>
              <Text style={styles.rowSubtitle}>Owner</Text>
            </View>
          </View>

          {!coAdminDismissed && (
            <View style={[styles.adminRow, styles.rowDivider]}>
              <Image
                source={require('../../../assets/user_02.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Olivia Martin</Text>
                <Text style={styles.rowSubtitle}>Co-Admin</Text>
              </View>
              <TouchableOpacity
                onPress={() => setCoAdminDismissed(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.dismissText}>Dismiss</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 32,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 24,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  adminRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  countBadge: {
    minWidth: 26,
    height: 22,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  countBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  dismissText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
});
