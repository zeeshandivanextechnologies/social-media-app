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

type AutoPlayOption = 'both' | 'wifi' | 'never';
type SpeedOption = '0.75x' | '1.0x' | '1.25x' | '1.5x';

interface PlaybackSettingsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

const AUTO_PLAY_OPTIONS: { id: AutoPlayOption; label: string }[] = [
  { id: 'both', label: 'On Wi-Fi & Cellular' },
  { id: 'wifi', label: 'On Wi-Fi Only' },
  { id: 'never', label: 'Never Auto-play' },
];

const SPEED_OPTIONS: SpeedOption[] = ['0.75x', '1.0x', '1.25x', '1.5x'];

export default function PlaybackSettingsScreen({
  onBack,
  onToggleTheme,
}: PlaybackSettingsScreenProps) {
  const [autoPlay, setAutoPlay] = useState<AutoPlayOption>('both');
  const [startMuted, setStartMuted] = useState(true);
  const [loopReels, setLoopReels] = useState(true);
  const [showCaptions, setShowCaptions] = useState(true);
  const [speed, setSpeed] = useState<SpeedOption>('1.0x');

  const behaviorOptions = [
    {
      id: 'muted',
      title: 'Start videos muted',
      subtitle: 'Tap video to unmute audio in feed',
      checked: startMuted,
      onToggle: () => setStartMuted((prev) => !prev),
    },
    {
      id: 'loop',
      title: 'Loop Reels automatically',
      subtitle: 'Replay short videos continuously',
      checked: loopReels,
      onToggle: () => setLoopReels((prev) => !prev),
    },
    {
      id: 'captions',
      title: 'Always show captions',
      subtitle: 'Auto-generated subtitles when available',
      checked: showCaptions,
      onToggle: () => setShowCaptions((prev) => !prev),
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
          <Text style={styles.headerTitle}>Playback Settings</Text>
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
        {/* Auto-play Videos */}
        <Text style={styles.sectionLabel}>AUTO-PLAY VIDEOS</Text>
        <View style={styles.card}>
          {AUTO_PLAY_OPTIONS.map((item, index) => {
            const isSelected = autoPlay === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={() => setAutoPlay(item.id)}
                activeOpacity={0.75}
              >
                <Text style={styles.rowTitle}>{item.label}</Text>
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

        {/* Behavior & Captions */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          BEHAVIOR &amp; CAPTIONS
        </Text>
        <View style={styles.card}>
          {behaviorOptions.map((item, index) => (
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

        {/* Default Playback Speed */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          DEFAULT PLAYBACK SPEED
        </Text>
        <View style={styles.speedRow}>
          {SPEED_OPTIONS.map((option) => {
            const isSelected = speed === option;
            return (
              <TouchableOpacity
                key={option}
                style={[
                  styles.speedChip,
                  isSelected && styles.speedChipSelected,
                ]}
                onPress={() => setSpeed(option)}
                activeOpacity={0.75}
              >
                <Text
                  style={[
                    styles.speedText,
                    isSelected && styles.speedTextSelected,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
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
  speedRow: {
    flexDirection: 'row',
    gap: 8,
  },
  speedChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speedChipSelected: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#FCEEE8',
  },
  speedText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  speedTextSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
});
