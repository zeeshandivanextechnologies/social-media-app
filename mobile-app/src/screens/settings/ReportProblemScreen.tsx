import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Contrast,
  ImagePlus,
  MonitorSmartphone,
  Smartphone,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface ReportProblemScreenProps {
  onBack?: () => void;
  onSubmit?: () => void;
}

const AREAS = [
  'Home Feed & Posts',
  'Reels & Video',
  'Direct Messages & Calls',
  'Live Streaming',
  'Profile & Settings',
];

export default function ReportProblemScreen({
  onBack,
  onSubmit,
}: ReportProblemScreenProps) {
  const [area, setArea] = useState(AREAS[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [details, setDetails] = useState('');
  const [includeLogs, setIncludeLogs] = useState(true);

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
          <Text style={styles.headerTitle}>Report a Problem</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.infoBanner}>
          <MonitorSmartphone color="#1D4E89" size={19} />
          <View style={styles.bannerInfo}>
            <Text style={styles.bannerTitle}>Diagnostics Included</Text>
            <Text style={styles.bannerSubtitle}>
              App logs and device model will be attached to help us diagnose
              faster.
            </Text>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Where did the issue happen?</Text>
          <TouchableOpacity
            style={styles.dropdown}
            activeOpacity={0.75}
            onPress={() => setMenuOpen((prev) => !prev)}
          >
            <Text style={styles.dropdownText}>{area}</Text>
            <ChevronDown color={colors.textSecondary} size={18} />
          </TouchableOpacity>

          {menuOpen && (
            <View style={styles.dropdownMenu}>
              {AREAS.map((opt) => {
                const active = opt === area;
                return (
                  <TouchableOpacity
                    key={opt}
                    style={styles.menuItem}
                    activeOpacity={0.75}
                    onPress={() => {
                      setArea(opt);
                      setMenuOpen(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.menuItemText,
                        active && styles.menuItemTextActive,
                      ]}
                    >
                      {opt}
                    </Text>
                    {active && <Check color={colors.primary} size={16} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>What went wrong?</Text>
          <TextInput
            style={styles.textArea}
            value={details}
            onChangeText={setDetails}
            placeholder="Briefly explain what happened and what you expected..."
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Screenshot or Screen Recording</Text>
          <View style={styles.mediaRow}>
            <TouchableOpacity style={styles.uploadBox} activeOpacity={0.75}>
              <ImagePlus color={colors.textPrimary} size={20} />
              <Text style={styles.mediaText}>Upload Media</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.captureBox} activeOpacity={0.75}>
              <Smartphone color={colors.primary} size={20} />
              <Text style={styles.mediaText}>Capture Screen</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.logsCard}
          activeOpacity={0.75}
          onPress={() => setIncludeLogs((prev) => !prev)}
        >
          <View style={styles.logsInfo}>
            <Text style={styles.logsTitle}>Include recent crash logs</Text>
            <Text style={styles.logsSubtitle}>
              No personal messages or passwords
            </Text>
          </View>

          <View
            style={[styles.checkbox, includeLogs && styles.checkboxChecked]}
          >
            {includeLogs && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
          </View>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.submitBtn}
          activeOpacity={0.85}
          onPress={onSubmit ?? onBack}
        >
          <Text style={styles.submitText}>Submit Report</Text>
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
    gap: 18,
    paddingBottom: 24,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#E1F0FF',
    borderRadius: radius.lg,
    padding: 14,
  },
  bannerInfo: {
    flex: 1,
    gap: 2,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D4E89',
  },
  bannerSubtitle: {
    fontSize: 12,
    lineHeight: 17,
    color: '#1D4E89',
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  dropdown: {
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  dropdownMenu: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F4EBE7',
  },
  menuItemText: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  menuItemTextActive: {
    fontWeight: '700',
    color: colors.primary,
  },
  textArea: {
    height: 104,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 14,
    fontSize: 14,
    color: colors.textPrimary,
  },
  mediaRow: {
    flexDirection: 'row',
    gap: 10,
  },
  uploadBox: {
    flex: 1,
    height: 76,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  captureBox: {
    flex: 1,
    height: 76,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  mediaText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  logsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  logsInfo: {
    flex: 1,
    gap: 2,
  },
  logsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  logsSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  submitBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
