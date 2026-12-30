import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Check, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface FontSizeSettingsScreenProps {
  onBack?: () => void;
  onApply?: () => void;
}

const SCALES = [
  { id: 'small', label: 'Small', percent: '85%', size: 12, fill: '18%' },
  {
    id: 'default',
    label: 'Default',
    percent: '100% (Default)',
    size: 14,
    fill: '48%',
  },
  { id: 'large', label: 'Large', percent: '115%', size: 16, fill: '75%' },
  { id: 'extra', label: 'Extra', percent: '130%', size: 18, fill: '100%' },
] as const;

export default function FontSizeSettingsScreen({
  onBack,
  onApply,
}: FontSizeSettingsScreenProps) {
  const [scaleId, setScaleId] = useState<(typeof SCALES)[number]['id']>(
    'default',
  );
  const [useSystem, setUseSystem] = useState(true);
  const [boldText, setBoldText] = useState(false);

  const current = SCALES.find((s) => s.id === scaleId) ?? SCALES[1];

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
          <Text style={styles.headerTitle}>Font Size</Text>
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
        {/* Live Preview Card */}
        <View style={styles.previewCard}>
          <View style={styles.authorRow}>
            <Image
              source={require('../../../assets/user_02.jpg')}
              style={styles.avatar}
            />
            <View style={styles.authorInfo}>
              <Text style={styles.authorName}>Olivia Chen</Text>
              <Text style={styles.authorMeta}>
                @olivia.studio {'\u00B7'} 12m ago
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.previewText,
              {
                fontSize: current.size,
                lineHeight: current.size + 6,
                fontWeight: boldText ? '700' : '400',
              },
            ]}
          >
            Morning light in Kyoto always feels calm and unhurried. Here is how
            post captions and replies will look at your selected size.
          </Text>
        </View>

        {/* Text Scale Card */}
        <View style={styles.scaleCard}>
          <View style={styles.scaleHeader}>
            <Text style={styles.scaleTitle}>Text Scale</Text>
            <Text style={styles.scalePercent}>{current.percent}</Text>
          </View>

          <View style={styles.sliderRow}>
            <Text style={styles.smallA}>A</Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: current.fill }]} />
              <View style={[styles.thumb, { left: current.fill }]} />
            </View>
            <Text style={styles.largeA}>A</Text>
          </View>

          <View style={styles.labelsRow}>
            {SCALES.map((item) => {
              const active = item.id === scaleId;
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => setScaleId(item.id)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.scaleLabel,
                      active && styles.scaleLabelActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Options Card */}
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.75}
            onPress={() => setUseSystem((p) => !p)}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Use System Font Size</Text>
              <Text style={styles.rowSubtitle}>
                Sync automatically with device settings
              </Text>
            </View>
            <View
              style={[styles.checkbox, useSystem && styles.checkboxChecked]}
            >
              {useSystem && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            activeOpacity={0.75}
            onPress={() => setBoldText((p) => !p)}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Bold Text</Text>
              <Text style={styles.rowSubtitle}>
                Increase weight for easier scanning
              </Text>
            </View>
            <View
              style={[styles.checkbox, boldText && styles.checkboxChecked]}
            >
              {boldText && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.applyBtn}
          activeOpacity={0.85}
          onPress={onApply ?? onBack}
        >
          <Text style={styles.applyText}>Apply Font Size</Text>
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
    gap: 16,
    paddingBottom: 24,
  },
  previewCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  authorInfo: {
    gap: 1,
  },
  authorName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  authorMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  previewText: {
    color: colors.textPrimary,
  },
  scaleCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 14,
  },
  scaleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scaleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scalePercent: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  smallA: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  largeA: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  track: {
    flex: 1,
    position: 'relative',
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E8D8D2',
    justifyContent: 'center',
  },
  fill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  thumb: {
    position: 'absolute',
    marginLeft: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scaleLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  scaleLabelActive: {
    color: colors.textPrimary,
    fontWeight: '700',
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
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  applyBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
