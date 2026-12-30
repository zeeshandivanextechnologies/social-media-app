import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowLeft,
  ChevronRight,
  Contrast,
  FolderOpen,
  MailOpen,
  RefreshCw,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface StorageManagementScreenProps {
  onBack?: () => void;
  onOpenCache?: () => void;
}

export default function StorageManagementScreen({
  onBack,
  onOpenCache,
}: StorageManagementScreenProps) {
  const [cacheCleared, setCacheCleared] = useState(false);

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
          <Text style={styles.headerTitle}>Storage Management</Text>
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
      >
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <Text style={styles.summaryLabel}>Kanso App Storage</Text>
            <Text style={styles.summaryFree}>of 128 GB free</Text>
          </View>
          <Text style={styles.summaryValue}>
            {cacheCleared ? '2.24 GB' : '2.84 GB'}
          </Text>

          <View style={styles.barTrack}>
            <View style={[styles.barSeg, styles.segMedia]} />
            <View style={[styles.barSeg, styles.segDrafts]} />
            {!cacheCleared && <View style={[styles.barSeg, styles.segCache]} />}
          </View>

          <View style={styles.legendRow}>
            <Text style={styles.legendText}>Media (1.4 GB)</Text>
            <Text style={styles.legendText}>Drafts (0.8 GB)</Text>
            <Text style={styles.legendText}>
              Cache ({cacheCleared ? '0 MB' : '0.6 GB'})
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Manage by Category</Text>
          <View style={styles.groupCard}>
            <TouchableOpacity style={styles.row} activeOpacity={0.75}>
              <FolderOpen color={colors.primary} size={20} />
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Chat Photos &amp; Videos</Text>
                <Text style={styles.rowSubtitle}>
                  1.42 GB {'\u00B7'} 418 files
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
            >
              <MailOpen color="#0D5C54" size={20} />
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>
                  Saved Reels &amp; Post Drafts
                </Text>
                <Text style={styles.rowSubtitle}>
                  820 MB {'\u00B7'} 14 drafts
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={onOpenCache}
            >
              <RefreshCw color="#B45309" size={20} />
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Temporary Cache</Text>
                <Text style={styles.rowSubtitle}>
                  {cacheCleared
                    ? '0 MB \u00B7 Cleared'
                    : '600 MB \u00B7 Safe to clear'}
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.clearBtn}
          activeOpacity={0.8}
          onPress={() => setCacheCleared(true)}
        >
          <Text style={styles.clearText}>
            {cacheCleared ? 'Cache Cleared' : 'Free Up 600 MB Cache'}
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
    gap: 20,
    paddingBottom: 24,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  summaryFree: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  summaryValue: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  barTrack: {
    flexDirection: 'row',
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F0E4DF',
    overflow: 'hidden',
    gap: 2,
  },
  barSeg: {
    height: '100%',
  },
  segMedia: {
    width: '49%',
    backgroundColor: colors.primary,
  },
  segDrafts: {
    width: '26%',
    backgroundColor: '#0D5C54',
  },
  segCache: {
    width: '17%',
    backgroundColor: '#B45309',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  legendText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  rowInfo: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  clearBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
