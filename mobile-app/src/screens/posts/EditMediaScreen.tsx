import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Columns2,
  Contrast,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface EditMediaScreenProps {
  onBack?: () => void;
  onDone?: () => void;
  onToggleTheme?: () => void;
}

const RATIOS = ['Original', '1:1', '4:5', '16:9'] as const;

const PRESETS = [
  { id: 'natural', label: 'Natural', intensity: '100%' },
  { id: 'warm', label: 'Warm Stone', intensity: '65%' },
  { id: 'kyoto', label: 'Kyoto Film', intensity: '80%' },
  { id: 'mono', label: 'Mono', intensity: '100%' },
];

const ADJUSTMENTS = [
  { id: 'exposure', label: 'Exposure', value: '+12', active: true, width: '62%' as const },
  { id: 'warmth', label: 'Warmth', value: '+8', active: true, width: '56%' as const },
  { id: 'contrast', label: 'Contrast', value: '0', active: false, width: '50%' as const },
];

export default function EditMediaScreen({
  onBack,
  onDone,
  onToggleTheme,
}: EditMediaScreenProps) {
  const [activeRatio, setActiveRatio] =
    useState<(typeof RATIOS)[number]>('4:5');
  const [activePreset, setActivePreset] = useState(PRESETS[1]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Media</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.donePill}
            onPress={onDone ?? onBack}
            activeOpacity={0.85}
          >
            <Text style={styles.doneText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Preview Image with Rule-of-Thirds Grid */}
        <View style={styles.previewBox}>
          <Image
            source={require('../../../assets/onboarding_01.png')}
            style={styles.previewImage}
            resizeMode="cover"
          />

          {/* Subtle Crop Grid */}
          <View pointerEvents="none" style={styles.gridOverlay}>
            <View style={[styles.gridLineV, { left: '33.33%' }]} />
            <View style={[styles.gridLineV, { left: '66.66%' }]} />
            <View style={[styles.gridLineH, { top: '33.33%' }]} />
            <View style={[styles.gridLineH, { top: '66.66%' }]} />
          </View>

          {/* Hold to Compare Badge */}
          <TouchableOpacity style={styles.comparePill} activeOpacity={0.85}>
            <Columns2 color={colors.textPrimary} size={14} strokeWidth={1.75} />
            <Text style={styles.compareText}>Hold to compare</Text>
          </TouchableOpacity>
        </View>

        {/* Aspect Ratio Selector */}
        <View style={styles.ratiosRow}>
          {RATIOS.map((ratio) => {
            const isActive = activeRatio === ratio;
            return (
              <TouchableOpacity
                key={ratio}
                style={[styles.ratioPill, isActive && styles.ratioPillActive]}
                onPress={() => setActiveRatio(ratio)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.ratioText, isActive && styles.ratioTextActive]}
                >
                  {ratio}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Presets Section */}
        <View style={styles.presetsSection}>
          <View style={styles.presetsHeader}>
            <Text style={styles.sectionTitle}>Presets</Text>
            <Text style={styles.presetMeta}>
              {activePreset.label} · {activePreset.intensity}
            </Text>
          </View>

          <View style={styles.presetsRow}>
            {PRESETS.map((preset) => {
              const isActive = activePreset.id === preset.id;
              return (
                <TouchableOpacity
                  key={preset.id}
                  style={styles.presetItem}
                  onPress={() => setActivePreset(preset)}
                  activeOpacity={0.85}
                >
                  <View
                    style={[
                      styles.presetThumbBox,
                      isActive && styles.presetThumbActive,
                    ]}
                  >
                    <Image
                      source={require('../../../assets/onboarding_01.png')}
                      style={styles.presetThumb}
                      resizeMode="cover"
                    />
                  </View>
                  <Text
                    style={[
                      styles.presetLabel,
                      isActive && styles.presetLabelActive,
                    ]}
                    numberOfLines={1}
                  >
                    {preset.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Adjustments Card */}
        <View style={styles.adjustCard}>
          {ADJUSTMENTS.map((adj) => (
            <View key={adj.id} style={styles.adjustRow}>
              <View style={styles.adjustHeader}>
                <Text style={styles.adjustLabel}>{adj.label}</Text>
                <Text
                  style={[
                    styles.adjustValue,
                    adj.active && styles.adjustValueActive,
                  ]}
                >
                  {adj.value}
                </Text>
              </View>
              <View style={styles.sliderTrack}>
                <View
                  style={[
                    styles.sliderFill,
                    { width: adj.width },
                    adj.active && styles.sliderFillActive,
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  donePill: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  doneText: {
    ...typography.caption,
    color: colors.buttonText,
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  previewBox: {
    width: '100%',
    aspectRatio: 4 / 5,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  gridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  comparePill: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 248, 245, 0.92)',
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  compareText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  ratiosRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ratioPill: {
    flex: 1,
    height: 36,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratioPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  ratioText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  ratioTextActive: {
    color: colors.buttonText,
  },
  presetsSection: {
    gap: spacing.sm,
  },
  presetsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  presetMeta: {
    ...typography.mono,
    color: colors.primary,
  },
  presetsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  presetItem: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  presetThumbBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  presetThumbActive: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  presetThumb: {
    width: '100%',
    height: '100%',
  },
  presetLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  presetLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  adjustCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    gap: spacing.md,
  },
  adjustRow: {
    gap: 6,
  },
  adjustHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  adjustLabel: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  adjustValue: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  adjustValueActive: {
    color: colors.primary,
  },
  sliderTrack: {
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
    borderRadius: radius.full,
    backgroundColor: colors.border,
  },
  sliderFillActive: {
    backgroundColor: colors.primary,
  },
});
