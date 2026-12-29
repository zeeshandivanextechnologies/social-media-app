import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Accessibility,
  Camera,
  ChevronRight,
  Contrast,
  Globe,
  Layers,
  MapPin,
  SlidersHorizontal,
  UserPlus,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface CreatePostScreenProps {
  onClose?: () => void;
  onPublish?: () => void;
  onSaveDraft?: () => void;
  onEditMedia?: () => void;
  onTagPeople?: () => void;
  onToggleTheme?: () => void;
}

const MEDIA_ITEMS = [
  { id: '1', badge: '1', source: require('../../../assets/onboarding_01.png') },
  { id: '2', badge: '2', source: require('../../../assets/onboarding_02.png') },
  { id: '3', badge: null, source: require('../../../assets/feed_01.png') },
];

const QUICK_TAGS = ['#kyoto', '#minimalism', '#travel'];

export default function CreatePostScreen({
  onClose,
  onPublish,
  onSaveDraft,
  onEditMedia,
  onTagPeople,
  onToggleTheme,
}: CreatePostScreenProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [caption, setCaption] = useState(
    'Quiet morning walk through Higashiyama before the city wakes up. #kyoto #morninglight'
  );
  const [isCaptionFocused, setIsCaptionFocused] = useState(false);

  const appendTag = (tag: string) => {
    if (!caption.includes(tag)) {
      setCaption((prev) => `${prev.trim()} ${tag}`);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onClose}
            activeOpacity={0.7}
            accessibilityLabel="Close"
          >
            <X color={colors.textPrimary} size={22} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Post</Text>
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
            style={styles.sharePill}
            onPress={onPublish}
            activeOpacity={0.85}
          >
            <Text style={styles.shareText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Rounded Preview Image */}
        <View style={styles.previewWrapper}>
          <Image
            source={MEDIA_ITEMS[selectedIndex].source}
            style={styles.previewImage}
            resizeMode="cover"
          />

          <View style={styles.previewBadges}>
            <TouchableOpacity
              style={styles.overlayPill}
              onPress={onEditMedia}
              activeOpacity={0.85}
            >
              <SlidersHorizontal color={colors.textPrimary} size={14} />
              <Text style={styles.overlayPillText}>Edit</Text>
            </TouchableOpacity>

            <View style={styles.overlayPill}>
              <Layers color={colors.textPrimary} size={14} />
              <Text style={styles.overlayPillText}>
                {selectedIndex + 1}/{MEDIA_ITEMS.length}
              </Text>
            </View>
          </View>
        </View>

        {/* Thumbnail Strip */}
        <View style={styles.thumbRow}>
          {MEDIA_ITEMS.map((item, index) => {
            const isSelected = index === selectedIndex;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.thumbBox, isSelected && styles.thumbBoxActive]}
                onPress={() => setSelectedIndex(index)}
                activeOpacity={0.85}
              >
                <Image
                  source={item.source}
                  style={styles.thumbImage}
                  resizeMode="cover"
                />
                {item.badge && (
                  <View style={styles.numberBadge}>
                    <Text style={styles.numberBadgeText}>{item.badge}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity style={styles.cameraTile} activeOpacity={0.8}>
            <Camera color={colors.textPrimary} size={20} strokeWidth={1.75} />
            <Text style={styles.cameraText}>Camera</Text>
          </TouchableOpacity>
        </View>

        {/* Caption Input Row */}
        <View style={styles.captionRow}>
          <Image
            source={require('../../../assets/user_01.jpg')}
            style={styles.userAvatar}
            resizeMode="cover"
          />
          <View
            style={[
              styles.captionBox,
              isCaptionFocused && styles.captionBoxFocused,
            ]}
          >
            <TextInput
              style={styles.captionInput}
              value={caption}
              onChangeText={(text) => setCaption(text.slice(0, 2200))}
              multiline
              placeholder="Write a caption..."
              placeholderTextColor="#6B7280"
              textAlignVertical="top"
              onFocus={() => setIsCaptionFocused(true)}
              onBlur={() => setIsCaptionFocused(false)}
            />
          </View>
        </View>

        {/* Hashtag Pills + Character Counter */}
        <View style={styles.tagsRow}>
          <View style={styles.tagsGroup}>
            {QUICK_TAGS.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={styles.tagChip}
                onPress={() => appendTag(tag)}
                activeOpacity={0.75}
              >
                <Text style={styles.tagText}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.charCount}>{caption.length}/2200</Text>
        </View>

        {/* Options Card */}
        <View style={styles.optionsCard}>
          <TouchableOpacity
            style={styles.optionRow}
            onPress={onTagPeople}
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
            <View style={styles.optionRight}>
              <Text style={styles.optionValueAccent}>2 tagged</Text>
              <ChevronRight color={colors.textSecondary} size={16} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionRow, styles.optionDivider]}
            activeOpacity={0.75}
          >
            <View style={styles.optionLeft}>
              <MapPin
                color={colors.textPrimary}
                size={18}
                strokeWidth={1.75}
              />
              <Text style={styles.optionLabel}>Add location</Text>
            </View>
            <View style={styles.optionRight}>
              <Text style={styles.optionValue}>Kyoto, Japan</Text>
              <ChevronRight color={colors.textSecondary} size={16} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionRow, styles.optionDivider]}
            activeOpacity={0.75}
          >
            <View style={styles.optionLeft}>
              <Globe color={colors.textPrimary} size={18} strokeWidth={1.75} />
              <Text style={styles.optionLabel}>Audience</Text>
            </View>
            <View style={styles.optionRight}>
              <Text style={styles.optionValue}>Everyone</Text>
              <ChevronRight color={colors.textSecondary} size={16} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionRow, styles.optionDivider]}
            activeOpacity={0.75}
          >
            <View style={styles.optionLeft}>
              <Accessibility
                color={colors.textPrimary}
                size={18}
                strokeWidth={1.75}
              />
              <Text style={styles.optionLabel}>Alt text &amp; Schedule</Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={16} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.draftButton}
          onPress={onSaveDraft}
          activeOpacity={0.8}
        >
          <Text style={styles.draftText}>Save Draft</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.publishButton}
          onPress={onPublish}
          activeOpacity={0.85}
        >
          <Text style={styles.publishText}>Publish Post</Text>
        </TouchableOpacity>
      </View>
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
    fontWeight: '600',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  sharePill: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  shareText: {
    ...typography.caption,
    color: colors.buttonText,
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
  },
  previewWrapper: {
    width: '100%',
    aspectRatio: 1.15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  previewBadges: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  overlayPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 248, 245, 0.92)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  overlayPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  thumbRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  thumbBox: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F6ECE6',
  },
  thumbBoxActive: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  numberBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.buttonText,
  },
  cameraTile: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FCF2EB',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  cameraText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  captionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  userAvatar: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    marginTop: 4,
  },
  captionBox: {
    flex: 1,
    minHeight: 78,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  captionBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  captionInput: {
    ...typography.body,
    color: colors.textPrimary,
    minHeight: 58,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  tagsGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagChip: {
    backgroundColor: '#F6ECE6',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  charCount: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  optionsCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  optionDivider: {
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
    minHeight: 44,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  draftText: {
    ...typography.button,
    color: colors.textPrimary,
  },
  publishButton: {
    flex: 1,
    minHeight: 44,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
