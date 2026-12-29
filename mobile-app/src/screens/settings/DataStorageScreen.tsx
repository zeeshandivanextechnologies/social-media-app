import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, ChevronRight, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface DataStorageScreenProps {
  onBack?: () => void;
  onOpenVideoQuality?: () => void;
  onOpenPlaybackSettings?: () => void;
  onOpenChatBackup?: () => void;
}

export default function DataStorageScreen({
  onBack,
  onOpenVideoQuality,
  onOpenPlaybackSettings,
  onOpenChatBackup,
}: DataStorageScreenProps) {
  const [cacheMb, setCacheMb] = useState(412);
  const [highQuality, setHighQuality] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);
  const [dataRequested, setDataRequested] = useState(false);

  const progressWidth = cacheMb === 0 ? '0%' : '60%';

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
          <Text style={styles.headerTitle}>Data & Storage</Text>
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
        {/* Media Cache Card */}
        <View style={styles.cacheCard}>
          <View style={styles.cacheTopRow}>
            <View style={styles.rowInfo}>
              <Text style={styles.cacheTitle}>Media Cache</Text>
              <Text style={styles.rowSubtitle}>Preloaded photos & Reels</Text>
            </View>
            <Text style={styles.cacheSize}>{cacheMb} MB</Text>
          </View>

          <View style={styles.track}>
            <View style={[styles.trackFill, { width: progressWidth }]} />
          </View>

          <TouchableOpacity
            style={styles.clearBtn}
            onPress={() => setCacheMb(0)}
            activeOpacity={0.8}
          >
            <Text style={styles.clearBtnText}>
              {cacheMb === 0 ? 'Cache Cleared' : 'Clear Cache'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* MEDIA QUALITY */}
        <Text style={styles.sectionLabel}>MEDIA QUALITY</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setHighQuality((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Upload at Highest Quality</Text>
              <Text style={styles.rowSubtitle}>
                Preserve 4K Reels & full-res photos
              </Text>
            </View>
            <View
              style={[styles.checkbox, highQuality && styles.checkboxSelected]}
            >
              {highQuality && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setDataSaver((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Cellular Data Saver</Text>
              <Text style={styles.rowSubtitle}>
                Disable video preload on mobile data
              </Text>
            </View>
            <View
              style={[styles.checkbox, dataSaver && styles.checkboxSelected]}
            >
              {dataSaver && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenVideoQuality}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Video Quality</Text>
              <Text style={styles.rowSubtitle}>
                Streaming resolution, Wi-Fi HD &amp; HDR playback
              </Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={18} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenPlaybackSettings}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Playback Settings</Text>
              <Text style={styles.rowSubtitle}>
                Auto-play, mute, looping, captions &amp; speed
              </Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={18} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={onOpenChatBackup}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Chat Backup</Text>
              <Text style={styles.rowSubtitle}>
                Encrypted cloud backup &amp; schedule
              </Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={18} />
          </TouchableOpacity>
        </View>

        {/* YOUR INFORMATION */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          YOUR INFORMATION
        </Text>
        <View style={styles.singleCard}>
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Download Your Data</Text>
            <Text style={styles.rowSubtitle}>
              Export posts, messages & profile JSON
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.requestBtn,
              dataRequested && styles.requestedBtn,
            ]}
            onPress={() => setDataRequested(true)}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.requestBtnText,
                dataRequested && styles.requestedBtnText,
              ]}
            >
              {dataRequested ? 'Requested' : 'Request'}
            </Text>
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
  cacheCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 22,
  },
  cacheTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cacheTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cacheSize: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.primary,
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E9DBD4',
    overflow: 'hidden',
    marginBottom: 14,
  },
  trackFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  clearBtn: {
    height: 42,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9ADA6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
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
  singleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  requestBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  requestedBtn: {
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
  },
  requestBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  requestedBtnText: {
    color: colors.textPrimary,
  },
});
