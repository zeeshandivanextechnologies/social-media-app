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

type ResolutionOption = 'auto' | 'high' | 'saver';

interface VideoQualityScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

const RESOLUTION_OPTIONS: {
  id: ResolutionOption;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'auto',
    title: 'Auto (Recommended)',
    subtitle: 'Adapts smoothly to your connection speed',
  },
  {
    id: 'high',
    title: 'High Quality (1080p / 4K)',
    subtitle: 'Sharper Reels & videos, uses more data',
  },
  {
    id: 'saver',
    title: 'Data Saver (480p)',
    subtitle: 'Reduces mobile data usage by up to 60%',
  },
];

export default function VideoQualityScreen({
  onBack,
  onToggleTheme,
}: VideoQualityScreenProps) {
  const [resolution, setResolution] = useState<ResolutionOption>('auto');
  const [uploadHighest, setUploadHighest] = useState(true);
  const [wifiOnlyHd, setWifiOnlyHd] = useState(false);
  const [disableHdr, setDisableHdr] = useState(false);

  const uploadOptions = [
    {
      id: 'highest',
      title: 'Upload at highest quality',
      subtitle: 'Always upload Reels in full resolution',
      checked: uploadHighest,
      onToggle: () => setUploadHighest((prev) => !prev),
    },
    {
      id: 'wifi',
      title: 'Upload over Wi-Fi only (HD)',
      subtitle: 'Pause 4K uploads on cellular networks',
      checked: wifiOnlyHd,
      onToggle: () => setWifiOnlyHd((prev) => !prev),
    },
    {
      id: 'hdr',
      title: 'Disable HDR video playback',
      subtitle: 'Show standard brightness on supported screens',
      checked: disableHdr,
      onToggle: () => setDisableHdr((prev) => !prev),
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
          <Text style={styles.headerTitle}>Video Quality</Text>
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
        {/* Streaming Resolution */}
        <Text style={styles.sectionLabel}>STREAMING RESOLUTION</Text>
        <View style={styles.card}>
          {RESOLUTION_OPTIONS.map((item, index) => {
            const isSelected = resolution === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={() => setResolution(item.id)}
                activeOpacity={0.75}
              >
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                </View>
                <View
                  style={[
                    styles.radioOuter,
                    isSelected && styles.radioOuterSelected,
                  ]}
                >
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Uploads & HDR */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          UPLOADS &amp; HDR
        </Text>
        <View style={styles.card}>
          {uploadOptions.map((item, index) => (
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
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  radioInner: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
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
});
