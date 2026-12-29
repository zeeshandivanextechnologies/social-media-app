import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Contrast,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface DeleteAccountScreenProps {
  onBack?: () => void;
  onDownloadData?: () => void;
  onDeleteConfirm?: () => void;
}

export default function DeleteAccountScreen({
  onBack,
  onDownloadData,
  onDeleteConfirm,
}: DeleteAccountScreenProps) {
  const [confirmText, setConfirmText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);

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
          <Text style={styles.headerTitle}>Delete Account</Text>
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
        {/* Permanent Deletion Warning Card */}
        <View style={styles.warningCard}>
          <View style={styles.warningHeader}>
            <AlertTriangle color="#B91C1C" size={19} strokeWidth={2.2} />
            <Text style={styles.warningTitle}>Permanent Deletion</Text>
          </View>
          <Text style={styles.warningBody}>
            Once your 30-day grace period ends on{' '}
            <Text style={styles.bold}>Jan 28, 2027</Text>, everything below will
            be permanently erased and cannot be recovered:
          </Text>
          <Text style={styles.bullet}>
            • 148 Posts, 24 Reels & all Story Highlights
          </Text>
          <Text style={styles.bullet}>
            • 14.8K Followers, Direct Messages & Call Logs
          </Text>
          <Text style={styles.bullet}>
            • Username @alex.morgan and creator analytics
          </Text>
        </View>

        {/* Save a copy first */}
        <View style={styles.saveCard}>
          <View style={styles.saveInfo}>
            <Text style={styles.saveTitle}>Save a copy first?</Text>
            <Text style={styles.saveSub} numberOfLines={1}>
              Export your photos & messages
            </Text>
          </View>
          <TouchableOpacity
            style={styles.downloadBtn}
            onPress={onDownloadData}
            activeOpacity={0.8}
          >
            <Text style={styles.downloadText}>Download Data</Text>
          </TouchableOpacity>
        </View>

        {/* Type DELETE confirmation */}
        <Text style={styles.fieldLabel}>
          Type <Text style={styles.code}>DELETE @alex.morgan</Text> to confirm
        </Text>
        <View
          style={[styles.inputBox, isFocused && styles.inputBoxFocused]}
        >
          <TextInput
            style={styles.input}
            value={confirmText}
            onChangeText={setConfirmText}
            placeholder="DELETE @alex.morgan"
            placeholderTextColor="#8F7872"
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        {/* Checkbox */}
        <TouchableOpacity
          style={styles.checkRow}
          onPress={() => setAcknowledged((prev) => !prev)}
          activeOpacity={0.75}
        >
          <View
            style={[styles.checkbox, acknowledged && styles.checkboxSelected]}
          >
            {acknowledged && (
              <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
            )}
          </View>
          <Text style={styles.checkText}>
            I understand my account will be scheduled for permanent deletion in
            30 days unless I sign back in.
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={onDeleteConfirm}
          activeOpacity={0.85}
        >
          <Text style={styles.deleteBtnText}>Permanently Delete Account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.keepBtn}
          onPress={onBack}
          activeOpacity={0.8}
        >
          <Text style={styles.keepBtnText}>Keep My Account</Text>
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
  warningCard: {
    backgroundColor: '#FCECE8',
    borderWidth: 1,
    borderColor: '#E5BEB6',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  warningTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#B91C1C',
  },
  warningBody: {
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  bold: {
    fontWeight: '700',
  },
  bullet: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  saveCard: {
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
    gap: 10,
  },
  saveInfo: {
    flex: 1,
  },
  saveTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  saveSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  downloadBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9ADA6',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  downloadText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  code: {
    fontWeight: '600',
    color: colors.textSecondary,
  },
  inputBox: {
    height: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 16,
    justifyContent: 'center',
    marginBottom: 16,
  },
  inputBoxFocused: {
    borderColor: '#B91C1C',
    borderWidth: 1.5,
  },
  input: {
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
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
    marginTop: 1,
  },
  checkboxSelected: {
    backgroundColor: '#B91C1C',
    borderColor: '#B91C1C',
  },
  checkText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 8,
  },
  deleteBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#B91C1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  keepBtn: {
    height: 46,
    borderRadius: 999,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keepBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
