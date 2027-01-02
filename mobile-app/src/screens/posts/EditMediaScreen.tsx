import React, { useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import {
  ArrowLeft,
  Columns2,
  Contrast,
  ImagePlus,
  Minus,
  Plus,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface EditMediaScreenProps {
  imageUri?: string;
  onBack?: () => void;
  onDone?: (edited: {
    uri: string;
    ratio: string;
    preset: string;
    exposure: number;
    warmth: number;
    contrast: number;
  }) => void;
  onToggleTheme?: () => void;
}

const RATIOS = ['Original', '1:1', '4:5', '16:9'] as const;

const RATIO_VALUE: Record<(typeof RATIOS)[number], number> = {
  Original: 4 / 5,
  '1:1': 1,
  '4:5': 4 / 5,
  '16:9': 16 / 9,
};

const PRESETS = [
  { id: 'natural', label: 'Natural', intensity: '100%', filter: '' },
  {
    id: 'warm',
    label: 'Warm Stone',
    intensity: '65%',
    filter: 'sepia(0.28) saturate(1.12)',
  },
  {
    id: 'kyoto',
    label: 'Kyoto Film',
    intensity: '80%',
    filter: 'contrast(1.12) saturate(0.88) sepia(0.14)',
  },
  {
    id: 'mono',
    label: 'Mono',
    intensity: '100%',
    filter: 'grayscale(1) contrast(1.08)',
  },
];

export default function EditMediaScreen({
  imageUri,
  onBack,
  onDone,
  onToggleTheme,
}: EditMediaScreenProps) {
  const [uri, setUri] = useState<string>(imageUri || '');
  const [activeRatio, setActiveRatio] =
    useState<(typeof RATIOS)[number]>('4:5');
  const [activePreset, setActivePreset] = useState(PRESETS[0]);
  const [exposure, setExposure] = useState(0);
  const [warmth, setWarmth] = useState(0);
  const [contrastVal, setContrastVal] = useState(0);
  const [comparing, setComparing] = useState(false);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
        base64: true,
      });
      if (!result.canceled && result.assets?.[0]) {
        const asset = result.assets[0];
        setUri(
          asset.base64
            ? `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
            : asset.uri
        );
      }
    } catch {
      // Ignore picker errors
    }
  };

  const brightness = 1 + exposure * 0.01;
  const sepiaExtra = warmth > 0 ? warmth * 0.008 : 0;
  const contrastNum = 1 + contrastVal * 0.01;
  const combinedFilter = comparing
    ? 'none'
    : [
        activePreset.filter,
        `brightness(${brightness.toFixed(2)})`,
        `contrast(${contrastNum.toFixed(2)})`,
        sepiaExtra > 0 ? `sepia(${sepiaExtra.toFixed(2)})` : '',
      ]
        .filter(Boolean)
        .join(' ');

  const adjustments = [
    {
      id: 'exposure',
      label: 'Exposure',
      value: exposure,
      set: setExposure,
    },
    {
      id: 'warmth',
      label: 'Warmth',
      value: warmth,
      set: setWarmth,
    },
    {
      id: 'contrast',
      label: 'Contrast',
      value: contrastVal,
      set: setContrastVal,
    },
  ];

  const handleDone = async () => {
    if (!onDone || !uri) {
      onBack?.();
      return;
    }

    let finalUri = uri;
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      try {
        const img = new window.Image();
        img.crossOrigin = 'anonymous';
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('Image load failed'));
          img.src = uri;
        });

        const targetRatio = RATIO_VALUE[activeRatio];
        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth || img.width;
        let sh = img.naturalHeight || img.height;

        if (activeRatio !== 'Original' && sw > 0 && sh > 0) {
          const srcRatio = sw / sh;
          if (srcRatio > targetRatio) {
            const newW = sh * targetRatio;
            sx = (sw - newW) / 2;
            sw = newW;
          } else {
            const newH = sw / targetRatio;
            sy = (sh - newH) / 2;
            sh = newH;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(sw));
        canvas.height = Math.max(1, Math.round(sh));
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.filter = combinedFilter || 'none';
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
          finalUri = canvas.toDataURL('image/jpeg', 0.88);
        }
      } catch {
        finalUri = uri;
      }
    }

    onDone({
      uri: finalUri,
      ratio: activeRatio,
      preset: activePreset.id,
      exposure,
      warmth,
      contrast: contrastVal,
    });
  };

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
            onPress={handleDone}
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
        <TouchableOpacity
          activeOpacity={uri ? 1 : 0.85}
          onPress={() => !uri && pickImage()}
          style={[
            styles.previewBox,
            { aspectRatio: RATIO_VALUE[activeRatio] },
          ]}
        >
          {uri ? (
            <>
              <Image
                source={{ uri }}
                style={[
                  styles.previewImage,
                  Platform.OS === 'web'
                    ? ({ filter: combinedFilter } as object)
                    : null,
                ]}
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
              <Pressable
                style={styles.comparePill}
                onPressIn={() => setComparing(true)}
                onPressOut={() => setComparing(false)}
              >
                <Columns2 color={colors.textPrimary} size={14} strokeWidth={1.75} />
                <Text style={styles.compareText}>
                  {comparing ? 'Original' : 'Hold to compare'}
                </Text>
              </Pressable>
            </>
          ) : (
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <ImagePlus color={colors.textSecondary} size={36} strokeWidth={1.6} />
              <Text style={{ fontSize: 15, fontWeight: '700', color: colors.textPrimary }}>
                Select a photo to edit
              </Text>
              <Text style={{ fontSize: 13, color: colors.textSecondary }}>
                Tap here to choose from gallery
              </Text>
            </View>
          )}
        </TouchableOpacity>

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
                    {uri ? (
                      <Image
                        source={{ uri }}
                        style={[
                          styles.presetThumb,
                          Platform.OS === 'web'
                            ? ({ filter: preset.filter || 'none' } as object)
                            : null,
                        ]}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={{ flex: 1, backgroundColor: '#F6ECE6' }} />
                    )}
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

        {/* Interactive Adjustments Card */}
        <View style={styles.adjustCard}>
          {adjustments.map((adj) => {
            const isActive = adj.value !== 0;
            const pct = `${Math.max(0, Math.min(100, 50 + adj.value))}%` as const;
            return (
              <View key={adj.id} style={styles.adjustRow}>
                <View style={styles.adjustHeader}>
                  <Text style={styles.adjustLabel}>{adj.label}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <TouchableOpacity
                      onPress={() => adj.set((v) => Math.max(-50, v - 5))}
                      style={styles.stepBtn}
                      activeOpacity={0.75}
                    >
                      <Minus color={colors.textPrimary} size={13} strokeWidth={2.2} />
                    </TouchableOpacity>
                    <Text
                      style={[
                        styles.adjustValue,
                        { minWidth: 28, textAlign: 'center' },
                        isActive && styles.adjustValueActive,
                      ]}
                    >
                      {adj.value > 0 ? `+${adj.value}` : adj.value}
                    </Text>
                    <TouchableOpacity
                      onPress={() => adj.set((v) => Math.min(50, v + 5))}
                      style={styles.stepBtn}
                      activeOpacity={0.75}
                    >
                      <Plus color={colors.textPrimary} size={13} strokeWidth={2.2} />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.sliderTrack}>
                  <View
                    style={[
                      styles.sliderFill,
                      { width: pct },
                      isActive && styles.sliderFillActive,
                    ]}
                  />
                </View>
              </View>
            );
          })}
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
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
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
  stepBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
