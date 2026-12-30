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
  CheckCircle2,
  ChevronRight,
  Contrast,
  ExternalLink,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface HelpAccountStatusScreenProps {
  onBack?: () => void;
  onReportProblem?: () => void;
  onOpenHelpCenter?: () => void;
  onOpenTerms?: () => void;
  onOpenPrivacyPolicy?: () => void;
  onDeactivate?: () => void;
  onDelete?: () => void;
}

export default function HelpAccountStatusScreen({
  onBack,
  onReportProblem,
  onOpenHelpCenter,
  onOpenTerms,
  onOpenPrivacyPolicy,
  onDeactivate,
  onDelete,
}: HelpAccountStatusScreenProps) {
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
          <Text style={styles.headerTitle}>Help & Account Status</Text>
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
        {/* Good Standing Banner */}
        <View style={styles.statusBanner}>
          <View style={styles.checkCircle}>
            <CheckCircle2 color="#FFFFFF" size={22} strokeWidth={2.2} />
          </View>
          <View style={styles.bannerInfo}>
            <Text style={styles.statusTitle}>Good Standing</Text>
            <Text style={styles.statusSub}>
              No community guideline strikes or restrictions.
            </Text>
          </View>
        </View>

        {/* SUPPORT & POLICIES */}
        <Text style={styles.sectionLabel}>SUPPORT & POLICIES</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onReportProblem}
            activeOpacity={0.75}
          >
            <Text style={styles.rowTitle}>Report a Problem</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenHelpCenter}
            activeOpacity={0.75}
          >
            <Text style={styles.rowTitle}>Help Center & FAQs</Text>
            <ExternalLink
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenTerms}
            activeOpacity={0.75}
          >
            <Text style={styles.rowTitle}>Terms of Service</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={onOpenPrivacyPolicy}
            activeOpacity={0.75}
          >
            <Text style={styles.rowTitle}>Privacy Policy</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>
        </View>

        {/* ACCOUNT OWNERSHIP */}
        <Text style={[styles.sectionLabel, styles.ownershipLabel]}>
          ACCOUNT OWNERSHIP
        </Text>
        <View style={styles.dangerCard}>
          <Text style={styles.dangerTitle}>Deactivate or Delete Account</Text>
          <Text style={styles.dangerSub}>
            Temporarily hide your profile or permanently erase your Kanso data.
          </Text>

          <View style={styles.dangerActions}>
            <TouchableOpacity
              style={styles.deactivateBtn}
              onPress={onDeactivate}
              activeOpacity={0.8}
            >
              <Text style={styles.deactivateText}>Deactivate</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={onDelete}
              activeOpacity={0.85}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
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
    fontSize: 18,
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
  checkCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E7F34',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerInfo: {
    flex: 1,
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
  ownershipLabel: {
    marginTop: 22,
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
    paddingVertical: 15,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  dangerCard: {
    backgroundColor: '#FCECE8',
    borderWidth: 1,
    borderColor: '#E5BEB6',
    borderRadius: 14,
    padding: 14,
  },
  dangerTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  dangerSub: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  dangerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  deactivateBtn: {
    flex: 1,
    height: 42,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9ADA6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deactivateText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  deleteBtn: {
    flex: 1,
    height: 42,
    borderRadius: 999,
    backgroundColor: '#B91C1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
