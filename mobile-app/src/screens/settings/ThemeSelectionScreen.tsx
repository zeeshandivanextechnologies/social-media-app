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
  Check,
  CheckCircle2,
  Circle,
  Contrast,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface ThemeSelectionScreenProps {
  onBack?: () => void;
}

const MODES = [
  {
    id: 'light',
    title: 'Light Mode',
    subtitle: 'Always use Warm Stone daylight palette',
  },
  {
    id: 'dark',
    title: 'Dark Mode',
    subtitle: 'Always use Espresso Charcoal palette',
  },
  {
    id: 'system',
    title: 'System Default',
    subtitle: 'Match your device display schedule',
  },
] as const;

export default function ThemeSelectionScreen({
  onBack,
}: ThemeSelectionScreenProps) {
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('light');
  const [dimNight, setDimNight] = useState(false);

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
          <Text style={styles.headerTitle}>Theme</Text>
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
        <View style={styles.previewsRow}>
          {/* Warm Stone Preview */}
          <TouchableOpacity
            style={[
              styles.previewCard,
              styles.lightPreviewCard,
              mode === 'light' && styles.previewCardSelected,
            ]}
            activeOpacity={0.85}
            onPress={() => setMode('light')}
          >
            <View style={styles.miniLightBox}>
              <View style={styles.miniAccentLight} />
              <View style={styles.miniLineLight} />
              <View style={[styles.miniLineLight, styles.miniLineShort]} />
            </View>
            <View style={styles.previewFooter}>
              <View>
                <Text style={styles.previewTitleLight}>Warm Stone</Text>
                <Text style={styles.previewSubLight}>Light Mode</Text>
              </View>
              {mode === 'light' ? (
                <CheckCircle2 color={colors.primary} size={18} />
              ) : (
                <Circle color={colors.textSecondary} size={18} />
              )}
            </View>
          </TouchableOpacity>

          {/* Espresso Preview */}
          <TouchableOpacity
            style={[
              styles.previewCard,
              styles.darkPreviewCard,
              mode === 'dark' && styles.previewCardSelected,
            ]}
            activeOpacity={0.85}
            onPress={() => setMode('dark')}
          >
            <View style={styles.miniDarkBox}>
              <View style={styles.miniAccentDark} />
              <View style={styles.miniLineDark} />
              <View style={[styles.miniLineDark, styles.miniLineShort]} />
            </View>
            <View style={styles.previewFooter}>
              <View>
                <Text style={styles.previewTitleDark}>Espresso</Text>
                <Text style={styles.previewSubDark}>Dark Mode</Text>
              </View>
              {mode === 'dark' ? (
                <CheckCircle2 color="#F3B4A6" size={18} />
              ) : (
                <Circle color="rgba(255,255,255,0.55)" size={18} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.groupCard}>
          {MODES.map((item, idx) => {
            const active = mode === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, idx > 0 && styles.rowDivider]}
                activeOpacity={0.75}
                onPress={() => setMode(item.id)}
              >
                <View style={styles.rowInfo}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                </View>

                <View
                  style={[
                    styles.radioOuter,
                    active && styles.radioOuterSelected,
                  ]}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.dimCard}
          activeOpacity={0.75}
          onPress={() => setDimNight((prev) => !prev)}
        >
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Dim brightness at night</Text>
            <Text style={styles.rowSubtitle}>
              Soften contrast on low-light screens
            </Text>
          </View>

          <View
            style={[styles.checkbox, dimNight && styles.checkboxChecked]}
          >
            {dimNight && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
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
    gap: 16,
    paddingBottom: 32,
  },
  previewsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  previewCard: {
    flex: 1,
    borderRadius: radius.lg,
    padding: 12,
    gap: 12,
    borderWidth: 1.5,
  },
  lightPreviewCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  darkPreviewCard: {
    backgroundColor: '#1F1916',
    borderColor: '#3A302B',
  },
  previewCardSelected: {
    borderColor: colors.primary,
  },
  miniLightBox: {
    height: 76,
    borderRadius: 10,
    backgroundColor: '#FFF7F3',
    borderWidth: 1,
    borderColor: '#EBDAD4',
    padding: 10,
    gap: 7,
  },
  miniDarkBox: {
    height: 76,
    borderRadius: 10,
    backgroundColor: '#161210',
    borderWidth: 1,
    borderColor: '#332A25',
    padding: 10,
    gap: 7,
  },
  miniAccentLight: {
    width: '44%',
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  miniAccentDark: {
    width: '44%',
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F3B4A6',
  },
  miniLineLight: {
    width: '100%',
    height: 7,
    borderRadius: 4,
    backgroundColor: '#EAE0DC',
    marginTop: 'auto',
  },
  miniLineDark: {
    width: '100%',
    height: 7,
    borderRadius: 4,
    backgroundColor: '#2E2622',
    marginTop: 'auto',
  },
  miniLineShort: {
    width: '62%',
    marginTop: 0,
  },
  previewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewTitleLight: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  previewSubLight: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  previewTitleDark: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  previewSubDark: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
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
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    borderWidth: 5,
    backgroundColor: '#FFFFFF',
  },
  dimCard: {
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
});
