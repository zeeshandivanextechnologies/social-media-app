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
import { ArrowLeft, Contrast, Search, X } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface TagPeopleScreenProps {
  onBack?: () => void;
  onSave?: () => void;
  onToggleTheme?: () => void;
}

const COLLABORATORS = [
  {
    id: '1',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
    top: '34%' as const,
    left: '26%' as const,
  },
  {
    id: '2',
    name: 'Olivia Martin',
    handle: '@olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
    top: '20%' as const,
    left: '50%' as const,
  },
  {
    id: '3',
    name: 'Daniel Smith',
    handle: '@daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
    top: '60%' as const,
    left: '40%' as const,
  },
];

export default function TagPeopleScreen({
  onBack,
  onSave,
  onToggleTheme,
}: TagPeopleScreenProps) {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [taggedIds, setTaggedIds] = useState<string[]>(['1', '3']);

  const toggleTag = (id: string) => {
    setTaggedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filtered = COLLABORATORS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.handle.toLowerCase().includes(query.toLowerCase())
  );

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
          <Text style={styles.headerTitle}>Tag People</Text>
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
            style={styles.savePill}
            onPress={onSave ?? onBack}
            activeOpacity={0.85}
          >
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Photo with Floating Tags */}
        <View style={styles.imageWrapper}>
          <Image
            source={require('../../../assets/feed_01.png')}
            style={styles.photo}
            resizeMode="cover"
          />

          {COLLABORATORS.filter((c) => taggedIds.includes(c.id)).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.tagPin, { top: item.top, left: item.left }]}
              onPress={() => toggleTag(item.id)}
              activeOpacity={0.85}
            >
              <Text style={styles.tagPinText}>{item.handle}</Text>
              <X color={colors.buttonText} size={12} strokeWidth={2.5} />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.hintText}>
          Tap anywhere on the photo to tag someone, or search below.
        </Text>

        {/* Search Input */}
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
            placeholder="Search people to tag..."
            placeholderTextColor="#6B7280"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </View>

        {/* Frequent Collaborators */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>FREQUENT COLLABORATORS</Text>

          <View style={styles.card}>
            {filtered.map((person, index) => {
              const isTagged = taggedIds.includes(person.id);
              return (
                <View
                  key={person.id}
                  style={[styles.row, index > 0 && styles.rowDivider]}
                >
                  <View style={styles.userLeft}>
                    <Image
                      source={person.avatar}
                      style={styles.avatar}
                      resizeMode="cover"
                    />
                    <View>
                      <Text style={styles.userName}>{person.name}</Text>
                      <Text style={styles.userHandle}>{person.handle}</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.actionPill,
                      isTagged
                        ? styles.actionPillTagged
                        : styles.actionPillAdd,
                    ]}
                    onPress={() => toggleTag(person.id)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.actionText,
                        isTagged
                          ? styles.actionTextTagged
                          : styles.actionTextAdd,
                      ]}
                    >
                      {isTagged ? 'Tagged' : 'Add'}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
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
  savePill: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  saveText: {
    ...typography.caption,
    color: colors.buttonText,
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1.15,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  tagPin: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(31, 27, 23, 0.85)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagPinText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.buttonText,
  },
  hintText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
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
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    gap: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  userLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  userName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  userHandle: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  actionPill: {
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  actionPillTagged: {
    backgroundColor: '#F7D8CE',
  },
  actionPillAdd: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionText: {
    ...typography.caption,
  },
  actionTextTagged: {
    color: colors.primary,
  },
  actionTextAdd: {
    color: colors.textPrimary,
  },
});
