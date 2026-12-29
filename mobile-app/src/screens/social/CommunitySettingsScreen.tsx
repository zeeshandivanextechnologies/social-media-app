import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface CommunitySettingsScreenProps {
  onBack?: () => void;
  onLeave?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunitySettingsScreen({
  onBack,
  onLeave,
  onToggleTheme,
}: CommunitySettingsScreenProps) {
  const [joinApproval, setJoinApproval] = useState(false);
  const [postApproval, setPostApproval] = useState(true);
  const [memberPolls, setMemberPolls] = useState(true);
  const [muteAlerts, setMuteAlerts] = useState(false);

  const mainOptions = [
    {
      id: 'join',
      title: 'Require Join Approval',
      subtitle: 'Admins review new members',
      checked: joinApproval,
      onToggle: () => setJoinApproval((p) => !p),
    },
    {
      id: 'posts',
      title: 'Approve Posts Before Publishing',
      subtitle: 'Hold member posts in queue',
      checked: postApproval,
      onToggle: () => setPostApproval((p) => !p),
    },
    {
      id: 'polls',
      title: 'Allow Member Polls',
      subtitle: 'Let any member create polls',
      checked: memberPolls,
      onToggle: () => setMemberPolls((p) => !p),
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
          <Text style={styles.headerTitle}>Community Settings</Text>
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
        {/* Main Settings Card */}
        <View style={styles.card}>
          {mainOptions.map((item, index) => (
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
                style={[styles.checkbox, item.checked && styles.checkboxChecked]}
              >
                {item.checked && (
                  <Check color="#FFFFFF" size={13} strokeWidth={3} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Mute Alerts Card */}
        <TouchableOpacity
          style={styles.singleCard}
          onPress={() => setMuteAlerts((p) => !p)}
          activeOpacity={0.75}
        >
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>Mute Community Alerts</Text>
            <Text style={styles.rowSubtitle}>
              Silence non-mention activity
            </Text>
          </View>
          <View style={[styles.checkbox, muteAlerts && styles.checkboxChecked]}>
            {muteAlerts && <Check color="#FFFFFF" size={13} strokeWidth={3} />}
          </View>
        </TouchableOpacity>

        {/* Danger Zone */}
        <View style={styles.dangerCard}>
          <Text style={styles.dangerLabel}>Danger Zone</Text>
          <TouchableOpacity
            style={styles.leaveBtn}
            onPress={onLeave ?? onBack}
            activeOpacity={0.85}
          >
            <Text style={styles.leaveBtnText}>Leave Community</Text>
          </TouchableOpacity>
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
    paddingTop: 18,
    paddingBottom: 32,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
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
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  singleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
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
  dangerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  dangerLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#A61B0F',
    marginBottom: 12,
  },
  leaveBtn: {
    backgroundColor: '#A61B0F',
    borderRadius: 999,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaveBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
