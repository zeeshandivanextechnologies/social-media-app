import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, CloudCheck, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

const FREQUENCIES = ['Daily', 'Weekly', 'Monthly', 'Off'] as const;

interface ChatBackupScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function ChatBackupScreen({
  onBack,
  onToggleTheme,
}: ChatBackupScreenProps) {
  const [lastBackup, setLastBackup] = useState('Today, 03:15 AM');
  const [freqIndex, setFreqIndex] = useState(0);
  const [includeVideos, setIncludeVideos] = useState(true);
  const [e2eEncrypted, setE2eEncrypted] = useState(true);

  const handleBackupNow = () => {
    setLastBackup('Just now');
  };

  const cycleFrequency = () => {
    setFreqIndex((prev) => (prev + 1) % FREQUENCIES.length);
  };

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
          <Text style={styles.headerTitle}>Chat Backup</Text>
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
        {/* Backup Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusRow}>
            <View style={styles.cloudCircle}>
              <CloudCheck color="#1E8449" size={22} strokeWidth={2} />
            </View>
            <View style={styles.statusText}>
              <Text style={styles.statusTitle}>Last Backup: {lastBackup}</Text>
              <Text style={styles.statusSubtitle}>
                Total Size: 142 MB · Encrypted
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.backupButton}
            onPress={handleBackupNow}
            activeOpacity={0.85}
          >
            <Text style={styles.backupButtonText}>Back Up Now</Text>
          </TouchableOpacity>
        </View>

        {/* Schedule & Media */}
        <Text style={styles.sectionLabel}>SCHEDULE &amp; MEDIA</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={cycleFrequency}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Auto Backup</Text>
              <Text style={styles.rowSubtitle}>Runs over Wi-Fi only</Text>
            </View>
            <Text style={styles.freqText}>{FREQUENCIES[freqIndex]}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setIncludeVideos((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Include Videos</Text>
              <Text style={styles.rowSubtitle}>
                Adds ~86 MB to cloud storage
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                includeVideos && styles.checkboxChecked,
              ]}
            >
              {includeVideos && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setE2eEncrypted((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>End-to-End Encrypted Backup</Text>
              <Text style={styles.rowSubtitle}>
                Protected with your 64-digit key
              </Text>
            </View>
            <View
              style={[styles.checkbox, e2eEncrypted && styles.checkboxChecked]}
            >
              {e2eEncrypted && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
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
  statusCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 24,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  cloudCircle: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: '#D9F5E3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  statusSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  backupButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backupButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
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
  },
  freqText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});
