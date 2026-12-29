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
  CheckCircle2,
  Contrast,
  Download,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';

interface DownloadDataScreenProps {
  onBack?: () => void;
}

export default function DownloadDataScreen({
  onBack,
}: DownloadDataScreenProps) {
  const [includePosts, setIncludePosts] = useState(true);
  const [includeMessages, setIncludeMessages] = useState(true);
  const [includeActivity, setIncludeActivity] = useState(true);
  const [format, setFormat] = useState<'html' | 'json'>('html');
  const [requested, setRequested] = useState(false);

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
          <Text style={styles.headerTitle}>Download My Data</Text>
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
        {/* Archive Ready Card */}
        <View style={styles.archiveCard}>
          <View style={styles.archiveTop}>
            <View style={styles.readyRow}>
              <CheckCircle2 color="#1E7F34" size={16} strokeWidth={2.2} />
              <Text style={styles.readyText}>Archive Ready</Text>
            </View>
            <Text style={styles.sizeText}>1.4 GB · ZIP</Text>
          </View>

          <Text style={styles.fileName}>kanso_alex_morgan_2026.zip</Text>
          <Text style={styles.fileMeta}>
            Generated Dec 24, 2026 · Expires in 5 days
          </Text>

          <TouchableOpacity style={styles.downloadBtn} activeOpacity={0.8}>
            <Download color={colors.textPrimary} size={17} strokeWidth={2} />
            <Text style={styles.downloadText}>Download Archive</Text>
          </TouchableOpacity>
        </View>

        {/* INCLUDE IN NEW EXPORT */}
        <Text style={styles.sectionLabel}>INCLUDE IN NEW EXPORT</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setIncludePosts((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Posts, Reels & Stories</Text>
              <Text style={styles.rowSubtitle}>
                Original photos, videos & captions
              </Text>
            </View>
            <View
              style={[styles.checkbox, includePosts && styles.checkboxSelected]}
            >
              {includePosts && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setIncludeMessages((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Messages & Call History</Text>
              <Text style={styles.rowSubtitle}>
                Direct & group chat transcripts
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                includeMessages && styles.checkboxSelected,
              ]}
            >
              {includeMessages && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setIncludeActivity((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Followers, Profile & Activity</Text>
              <Text style={styles.rowSubtitle}>
                Likes, comments, saved & logins
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                includeActivity && styles.checkboxSelected,
              ]}
            >
              {includeActivity && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* EXPORT FORMAT */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          EXPORT FORMAT
        </Text>
        <View style={styles.formatRow}>
          <TouchableOpacity
            style={[
              styles.formatCard,
              format === 'html' && styles.formatCardActive,
            ]}
            onPress={() => setFormat('html')}
            activeOpacity={0.8}
          >
            <Text style={styles.formatTitle}>HTML + Media</Text>
            <Text style={styles.formatSub}>Easy to browse offline</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.formatCard,
              format === 'json' && styles.formatCardActive,
            ]}
            onPress={() => setFormat('json')}
            activeOpacity={0.8}
          >
            <Text style={styles.formatTitle}>JSON</Text>
            <Text style={styles.formatSub}>Machine-readable data</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.requestBtn}
          onPress={() => setRequested(true)}
          activeOpacity={0.85}
        >
          <Text style={styles.requestBtnText}>
            {requested ? 'Export Requested ✓' : 'Request New Export'}
          </Text>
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
  archiveCard: {
    backgroundColor: '#ECFDF3',
    borderWidth: 1,
    borderColor: '#BFE6CC',
    borderRadius: 14,
    padding: 14,
    marginBottom: 22,
  },
  archiveTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  readyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  readyText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E7F34',
  },
  sizeText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  fileName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  fileMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  downloadBtn: {
    height: 42,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9ADA6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  downloadText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 10,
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
    marginRight: 12,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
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
  formatRow: {
    flexDirection: 'row',
    gap: 10,
  },
  formatCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  formatCardActive: {
    backgroundColor: '#FFFFFF',
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  formatTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  formatSub: {
    marginTop: 2,
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  requestBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  requestBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
