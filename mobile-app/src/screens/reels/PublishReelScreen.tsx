import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  ChevronRight,
  Contrast,
  Music,
  Shapes,
  SlidersHorizontal,
  UserPlus,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface PublishReelScreenProps {
  onBack?: () => void;
  onShare?: () => void;
  onSaveDraft?: () => void;
  onEditCover?: () => void;
  onOpenAudience?: () => void;
  onToggleTheme?: () => void;
}

export default function PublishReelScreen({
  onBack,
  onShare,
  onSaveDraft,
  onEditCover,
  onOpenAudience,
  onToggleTheme,
}: PublishReelScreenProps) {
  const [caption, setCaption] = useState(
    '8km coastal tempo before sunrise. Easy cadence and ocean air. #running #kanso'
  );
  const [isCaptionFocused, setIsCaptionFocused] = useState(false);
  const [shareToFeed, setShareToFeed] = useState(true);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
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
            <Text style={styles.headerTitle}>New Reel</Text>
          </View>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Cover + Caption Row */}
          <View style={styles.topRow}>
            <TouchableOpacity
              style={styles.coverBox}
              onPress={onEditCover}
              activeOpacity={0.85}
            >
              <Image
                source={require('../../../assets/feed_02.png')}
                style={styles.coverImage}
                resizeMode="cover"
              />
              <View style={styles.editCoverBar}>
                <Text style={styles.editCoverText}>Edit cover</Text>
              </View>
            </TouchableOpacity>

            <View
              style={[
                styles.captionBox,
                isCaptionFocused && styles.captionBoxFocused,
              ]}
            >
              <TextInput
                style={styles.captionInput}
                value={caption}
                onChangeText={setCaption}
                placeholder="Write a caption..."
                placeholderTextColor="#6B7280"
                multiline
                textAlignVertical="top"
                onFocus={() => setIsCaptionFocused(true)}
                onBlur={() => setIsCaptionFocused(false)}
              />
            </View>
          </View>

          {/* Options Card */}
          <View style={styles.card}>
            <View style={styles.switchRow}>
              <View style={styles.switchText}>
                <Text style={styles.optionTitle}>Also share to Feed</Text>
                <Text style={styles.optionSubtitle}>
                  Show in your profile grid &amp; Home
                </Text>
              </View>
              <Switch
                value={shareToFeed}
                onValueChange={setShareToFeed}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <TouchableOpacity
              style={[styles.optionRow, styles.rowDivider]}
              activeOpacity={0.75}
            >
              <View style={styles.optionLeft}>
                <Music color={colors.textPrimary} size={18} strokeWidth={1.75} />
                <Text style={styles.optionLabel}>Rename Audio</Text>
              </View>
              <View style={styles.optionRight}>
                <Text style={styles.optionValue}>Dawn Loop</Text>
                <ChevronRight color={colors.textSecondary} size={16} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionRow, styles.rowDivider]}
              activeOpacity={0.75}
            >
              <View style={styles.optionLeft}>
                <UserPlus
                  color={colors.textPrimary}
                  size={18}
                  strokeWidth={1.75}
                />
                <Text style={styles.optionLabel}>Tag people</Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={16} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionRow, styles.rowDivider]}
              activeOpacity={0.75}
            >
              <View style={styles.optionLeft}>
                <Shapes color={colors.textPrimary} size={18} strokeWidth={1.75} />
                <Text style={styles.optionLabel}>Topics (up to 3)</Text>
              </View>
              <View style={styles.optionRight}>
                <Text style={styles.optionValueAccent}>Running</Text>
                <ChevronRight color={colors.textSecondary} size={16} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionRow, styles.rowDivider]}
              onPress={onOpenAudience}
              activeOpacity={0.75}
            >
              <View style={styles.optionLeft}>
                <SlidersHorizontal
                  color={colors.textPrimary}
                  size={18}
                  strokeWidth={1.75}
                />
                <Text style={styles.optionLabel}>
                  Remix &amp; Download settings
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={16} />
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.draftButton}
            onPress={onSaveDraft ?? onBack}
            activeOpacity={0.8}
          >
            <Text style={styles.draftText}>Save Draft</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareButton}
            onPress={onShare ?? onBack}
            activeOpacity={0.85}
          >
            <Text style={styles.shareText}>Share Reel</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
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
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  coverBox: {
    width: 92,
    height: 152,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F6ECE6',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  editCoverBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    paddingVertical: 6,
    alignItems: 'center',
  },
  editCoverText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  captionBox: {
    flex: 1,
    minHeight: 112,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.sm,
  },
  captionBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  captionInput: {
    ...typography.body,
    color: colors.textPrimary,
    minHeight: 92,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.sm,
  },
  switchText: {
    flex: 1,
    gap: 2,
  },
  optionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  optionSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  optionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  optionLabel: {
    ...typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  optionValue: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  optionValueAccent: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  draftButton: {
    flex: 1,
    minHeight: 46,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  draftText: {
    ...typography.button,
    color: colors.textPrimary,
  },
  shareButton: {
    flex: 1,
    minHeight: 46,
    backgroundColor: colors.primary,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareText: {
    ...typography.button,
    color: '#FFFFFF',
  },
});
