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
  Code2,
  Contrast,
  Link,
  PlusCircle,
  Quote,
  Repeat2,
  Search,
  Share,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import RepostModal from '../../components/RepostModal';

interface SharePostScreenProps {
  onClose?: () => void;
  onSend?: (recipient: string) => void;
  onAddToStory?: () => void;
  onToggleTheme?: () => void;
}

const RECIPIENTS = [
  {
    id: 'sophia',
    name: 'Sophia',
    avatar: require('../../../assets/user_04.jpg'),
    initials: null,
  },
  {
    id: 'daniel',
    name: 'Daniel',
    avatar: require('../../../assets/user_03.jpg'),
    initials: null,
  },
  {
    id: 'alex',
    name: 'Alex',
    avatar: require('../../../assets/user_01.jpg'),
    initials: null,
  },
  {
    id: 'kyoto',
    name: 'Kyoto Crew',
    avatar: null,
    initials: 'KC',
  },
];

const MORE_OPTIONS = [
  { id: 'copy', label: 'Copy Link', Icon: Link },
  { id: 'story', label: 'Add to Story', Icon: PlusCircle },
  { id: 'embed', label: 'Embed', Icon: Code2 },
  { id: 'share', label: 'Share via', Icon: Share },
];

export default function SharePostScreen({
  onClose,
  onSend,
  onAddToStory,
  onToggleTheme,
}: SharePostScreenProps) {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedId, setSelectedId] = useState('sophia');
  const [showRepostModal, setShowRepostModal] = useState(false);

  const selectedRecipient =
    RECIPIENTS.find((r) => r.id === selectedId) ?? RECIPIENTS[0];

  const filtered = RECIPIENTS.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase())
  );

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
          <Text style={styles.headerTitle}>Share Post</Text>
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
        {/* Post Preview Card */}
        <View style={styles.previewCard}>
          <Image
            source={require('../../../assets/onboarding_01.png')}
            style={styles.previewThumb}
            resizeMode="cover"
          />
          <View style={styles.previewTextGroup}>
            <Text style={styles.previewAuthor}>Olivia Martin · @olivia.m</Text>
            <Text style={styles.previewCaption} numberOfLines={1}>
              Early mist over Higashiyama stone steps...
            </Text>
          </View>
        </View>

        {/* Repost & Quote Post Cards */}
        <View style={styles.dualRow}>
          <TouchableOpacity
            style={styles.dualCard}
            onPress={() => setShowRepostModal(true)}
            activeOpacity={0.8}
          >
            <Repeat2 color={colors.primary} size={22} strokeWidth={2} />
            <Text style={styles.dualTitle}>Repost</Text>
            <Text style={styles.dualSubtitle}>Share to followers</Text>
          </TouchableOpacity>

          <RepostModal
            visible={showRepostModal}
            onRepostNow={() => {
              setShowRepostModal(false);
              onClose?.();
            }}
            onQuote={() => {
              setShowRepostModal(false);
              onClose?.();
            }}
            onCancel={() => setShowRepostModal(false)}
          />

          <TouchableOpacity style={styles.dualCard} activeOpacity={0.8}>
            <Quote color="#006A61" size={22} strokeWidth={2} />
            <Text style={styles.dualTitle}>Quote Post</Text>
            <Text style={styles.dualSubtitle}>Add your thoughts</Text>
          </TouchableOpacity>
        </View>

        {/* Send in Message */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Send in Message</Text>

          <View
            style={[
              styles.searchBox,
              isSearchFocused && styles.searchBoxFocused,
            ]}
          >
            <Search color={colors.textSecondary} size={18} strokeWidth={1.75} />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Search people or groups..."
              placeholderTextColor="#6B7280"
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recipientsRow}
          >
            {filtered.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.recipientItem}
                  onPress={() => setSelectedId(item.id)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.recipientRing,
                      isSelected && styles.recipientRingActive,
                    ]}
                  >
                    {item.avatar ? (
                      <Image
                        source={item.avatar}
                        style={styles.recipientAvatar}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={styles.groupBadge}>
                        <Text style={styles.groupInitials}>
                          {item.initials}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.recipientName} numberOfLines={1}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <TouchableOpacity
            style={styles.sendButton}
            onPress={() => onSend?.(selectedRecipient.name)}
            activeOpacity={0.85}
          >
            <Text style={styles.sendButtonText}>
              Send to {selectedRecipient.name}
            </Text>
          </TouchableOpacity>
        </View>

        {/* More Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>More Options</Text>
          <View style={styles.moreRow}>
            {MORE_OPTIONS.map(({ id, label, Icon }) => (
              <TouchableOpacity
                key={id}
                style={styles.moreItem}
                onPress={id === 'story' ? onAddToStory : undefined}
                activeOpacity={0.75}
              >
                <View style={styles.moreCircle}>
                  <Icon
                    color={colors.textPrimary}
                    size={20}
                    strokeWidth={1.75}
                  />
                </View>
                <Text style={styles.moreLabel}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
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
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.sm,
  },
  previewThumb: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
  },
  previewTextGroup: {
    flex: 1,
    gap: 2,
  },
  previewAuthor: {
    ...typography.button,
    color: colors.textPrimary,
  },
  previewCaption: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  dualRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dualCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    gap: 4,
  },
  dualTitle: {
    ...typography.button,
    color: colors.textPrimary,
    marginTop: 2,
  },
  dualSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    ...typography.body,
    color: colors.textPrimary,
  },
  recipientsRow: {
    gap: spacing.md,
    paddingVertical: 4,
  },
  recipientItem: {
    alignItems: 'center',
    gap: 6,
    width: 68,
  },
  recipientRing: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    padding: 2,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  recipientRingActive: {
    borderColor: colors.primary,
  },
  recipientAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  groupBadge: {
    flex: 1,
    borderRadius: radius.full,
    backgroundColor: '#86F2E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupInitials: {
    fontSize: 16,
    fontWeight: '700',
    color: '#006A61',
  },
  recipientName: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  sendButton: {
    backgroundColor: colors.primary,
    minHeight: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  sendButtonText: {
    ...typography.button,
    color: colors.buttonText,
  },
  moreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  moreItem: {
    alignItems: 'center',
    gap: 6,
    width: 74,
  },
  moreCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
