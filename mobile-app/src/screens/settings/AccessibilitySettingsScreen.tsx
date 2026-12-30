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
import { ArrowLeft, Check, ChevronRight, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface AccessibilitySettingsScreenProps {
  onBack?: () => void;
  onOpenFontSize?: () => void;
}

export default function AccessibilitySettingsScreen({
  onBack,
  onOpenFontSize,
}: AccessibilitySettingsScreenProps) {
  const [captions, setCaptions] = useState(true);
  const [audioDesc, setAudioDesc] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [altText, setAltText] = useState(true);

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
          <Text style={styles.headerTitle}>Accessibility</Text>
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
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Captions &amp; Audio</Text>
          <View style={styles.groupCard}>
            <TouchableOpacity
              style={styles.row}
              activeOpacity={0.75}
              onPress={() => setCaptions((p) => !p)}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Always Show Captions</Text>
                <Text style={styles.rowSubtitle}>
                  Auto-generate subtitles on Reels &amp; Live
                </Text>
              </View>
              <View
                style={[styles.checkbox, captions && styles.checkboxChecked]}
              >
                {captions && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={() => setAudioDesc((p) => !p)}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Audio Descriptions</Text>
                <Text style={styles.rowSubtitle}>
                  Narrate visual details when available
                </Text>
              </View>
              <View
                style={[styles.checkbox, audioDesc && styles.checkboxChecked]}
              >
                {audioDesc && (
                  <Check color="#FFFFFF" size={14} strokeWidth={3} />
                )}
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Motion &amp; Display</Text>
          <View style={styles.groupCard}>
            <TouchableOpacity
              style={styles.row}
              activeOpacity={0.75}
              onPress={() => setReduceMotion((p) => !p)}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Reduce Motion</Text>
                <Text style={styles.rowSubtitle}>
                  Minimize screen transitions &amp; sticker animations
                </Text>
              </View>
              <View
                style={[
                  styles.checkbox,
                  reduceMotion && styles.checkboxChecked,
                ]}
              >
                {reduceMotion && (
                  <Check color="#FFFFFF" size={14} strokeWidth={3} />
                )}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={() => setHighContrast((p) => !p)}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>High Contrast Mode</Text>
                <Text style={styles.rowSubtitle}>
                  Strengthen borders, buttons, and labels
                </Text>
              </View>
              <View
                style={[
                  styles.checkbox,
                  highContrast && styles.checkboxChecked,
                ]}
              >
                {highContrast && (
                  <Check color="#FFFFFF" size={14} strokeWidth={3} />
                )}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={onOpenFontSize}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Text &amp; Font Size</Text>
                <Text style={styles.rowSubtitle}>Default (100%)</Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.altCard}
          activeOpacity={0.75}
          onPress={() => setAltText((p) => !p)}
        >
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Auto-Prompt Alt Text on Upload</Text>
            <Text style={styles.rowSubtitle}>
              Remind me to add image descriptions
            </Text>
          </View>
          <View style={[styles.checkbox, altText && styles.checkboxChecked]}>
            {altText && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
          </View>
        </TouchableOpacity>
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
    paddingBottom: 32,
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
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
  altCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
  },
});
