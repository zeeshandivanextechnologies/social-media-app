import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Contrast,
  Download,
  Link,
  QrCode,
  ScanLine,
  Share2,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface ShareQrProfileScreenProps {
  onClose?: () => void;
  onScanQr?: () => void;
  onToggleTheme?: () => void;
}

const THEMES = [
  { name: 'Warm Stone', accent: '#A6331B', cardBg: '#FCF2EB' },
  { name: 'Deep Moss', accent: '#006A61', cardBg: '#ECFDF5' },
  { name: 'Charcoal', accent: '#1F1B17', cardBg: '#F3F4F6' },
];

export default function ShareQrProfileScreen({
  onClose,
  onScanQr,
  onToggleTheme,
}: ShareQrProfileScreenProps) {
  const [themeIndex, setThemeIndex] = useState(0);
  const currentTheme = THEMES[themeIndex];

  const cycleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % THEMES.length);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onClose}
          activeOpacity={0.7}
          accessibilityLabel="Close"
        >
          <X color={colors.textPrimary} size={22} strokeWidth={1.75} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.themePill}
          onPress={cycleTheme}
          activeOpacity={0.8}
        >
          <Text style={styles.themePillText}>{currentTheme.name}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      {/* Center Content */}
      <View style={styles.main}>
        {/* QR Card */}
        <View style={styles.qrCard}>
          <View
            style={[styles.avatarRing, { borderColor: currentTheme.accent }]}
          >
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          </View>

          <View
            style={[
              styles.qrBox,
              { backgroundColor: currentTheme.cardBg },
            ]}
          >
            <QrCode
              color={currentTheme.accent}
              size={104}
              strokeWidth={1.8}
            />
          </View>

          <View style={styles.handleGroup}>
            <Text style={styles.handleText}>@alex.morgan</Text>
            <Text style={styles.urlText}>kanso.app/alexmorgan</Text>
          </View>
        </View>

        {/* Action Tiles */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionTile} activeOpacity={0.8}>
            <Share2 color={colors.textPrimary} size={18} strokeWidth={1.75} />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionTile} activeOpacity={0.8}>
            <Link color={colors.textPrimary} size={18} strokeWidth={1.75} />
            <Text style={styles.actionText}>Copy Link</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionTile} activeOpacity={0.8}>
            <Download color={colors.textPrimary} size={18} strokeWidth={1.75} />
            <Text style={styles.actionText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.scanButton}
          onPress={onScanQr}
          activeOpacity={0.85}
        >
          <ScanLine color={colors.buttonText} size={18} strokeWidth={2} />
          <Text style={styles.scanText}>Scan QR Code</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'space-between',
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themePill: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  themePillText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  main: {
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  qrCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    gap: spacing.lg,
  },
  avatarRing: {
    width: 68,
    height: 68,
    borderRadius: radius.full,
    borderWidth: 2,
    padding: 2,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  qrBox: {
    width: 188,
    height: 188,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handleGroup: {
    alignItems: 'center',
    gap: 2,
  },
  handleText: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    color: colors.textPrimary,
  },
  urlText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionTile: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  actionText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  footer: {
    padding: spacing.md,
  },
  scanButton: {
    backgroundColor: colors.primary,
    minHeight: 46,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  scanText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
