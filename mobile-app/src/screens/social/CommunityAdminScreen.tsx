import React from 'react';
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
  ChevronRight,
  Contrast,
  Gavel,
  Settings,
  ShieldCheck,
  UserPlus,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface CommunityAdminScreenProps {
  onBack?: () => void;
  onOpenRequests?: () => void;
  onOpenModerators?: () => void;
  onOpenRules?: () => void;
  onOpenSettings?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunityAdminScreen({
  onBack,
  onOpenRequests,
  onOpenModerators,
  onOpenRules,
  onOpenSettings,
  onToggleTheme,
}: CommunityAdminScreenProps) {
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
          <Text style={styles.headerTitle}>Admin Tools</Text>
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
        {/* Top Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Join Requests</Text>
            <Text style={styles.statValue}>18</Text>
            <Text style={styles.statDeltaPositive}>+5 today</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Reported Posts</Text>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statDeltaWarning}>Needs review</Text>
          </View>
        </View>

        {/* Actions Card */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={onOpenRequests}
            activeOpacity={0.75}
          >
            <UserPlus color={colors.primary} size={20} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Membership Requests</Text>
              <Text style={styles.rowSubtitle}>
                Approve or decline pending members
              </Text>
            </View>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>18</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={onOpenModerators}
            activeOpacity={0.75}
          >
            <ShieldCheck color="#0F766E" size={20} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Moderators &amp; Roles</Text>
              <Text style={styles.rowSubtitle}>
                Manage 4 active moderators
              </Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={17} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={onOpenRules}
            activeOpacity={0.75}
          >
            <Gavel color={colors.textPrimary} size={20} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Community Rules</Text>
              <Text style={styles.rowSubtitle}>
                Edit 4 published guidelines
              </Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={17} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={onOpenSettings}
            activeOpacity={0.75}
          >
            <Settings color={colors.textPrimary} size={20} strokeWidth={1.9} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Community Settings</Text>
              <Text style={styles.rowSubtitle}>
                Privacy, post approval, slow mode
              </Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={17} />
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
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  statLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  statDeltaPositive: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.primary,
  },
  statDeltaWarning: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#B45309',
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
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 15,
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
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  countBadge: {
    backgroundColor: '#FFF0C2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#9C5A00',
  },
});
