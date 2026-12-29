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
import { ArrowLeft, Contrast, Search } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import RemoveFollowerModal from '../../components/RemoveFollowerModal';

interface FollowersFollowingScreenProps {
  initialTab?: 'followers' | 'following';
  onBack?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

const INITIAL_FOLLOWERS = [
  {
    id: '1',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
    action: 'remove' as const,
  },
  {
    id: '2',
    name: 'Daniel Smith',
    handle: '@daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
    action: 'followBack' as const,
  },
  {
    id: '3',
    name: 'Olivia Martin',
    handle: '@olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
    action: 'remove' as const,
  },
];

export default function FollowersFollowingScreen({
  initialTab = 'followers',
  onBack,
  onOpenProfile,
  onToggleTheme,
}: FollowersFollowingScreenProps) {
  const [activeTab, setActiveTab] = useState<'followers' | 'following'>(
    initialTab
  );
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [users, setUsers] = useState(INITIAL_FOLLOWERS);
  const [selectedToRemove, setSelectedToRemove] = useState<(typeof INITIAL_FOLLOWERS)[number] | null>(null);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.handle.toLowerCase().includes(query.toLowerCase())
  );

  const handleAction = (id: string, action: 'remove' | 'followBack') => {
    if (action === 'remove') {
      const target = users.find((u) => u.id === id) || null;
      setSelectedToRemove(target);
    } else {
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, action: 'remove' } : u))
      );
    }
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
          <Text style={styles.headerTitle}>alex.morgan</Text>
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
        {/* Segmented Tabs */}
        <View style={styles.tabTrack}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'followers' && styles.tabActive]}
            onPress={() => setActiveTab('followers')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'followers' && styles.tabTextActive,
              ]}
            >
              14.8K Followers
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'following' && styles.tabActive]}
            onPress={() => setActiveTab('following')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'following' && styles.tabTextActive,
              ]}
            >
              412 Following
            </Text>
          </TouchableOpacity>
        </View>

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
            placeholder={
              activeTab === 'followers'
                ? 'Search followers...'
                : 'Search following...'
            }
            placeholderTextColor="#6B7280"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </View>

        {/* Users List Card */}
        <View style={styles.card}>
          {filtered.map((user, index) => (
            <View
              key={user.id}
              style={[styles.row, index > 0 && styles.rowDivider]}
            >
              <TouchableOpacity
                style={styles.userLeft}
                onPress={onOpenProfile}
                activeOpacity={0.75}
              >
                <Image
                  source={user.avatar}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userHandle}>{user.handle}</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={
                  user.action === 'followBack'
                    ? styles.followBackButton
                    : styles.removeButton
                }
                onPress={() => handleAction(user.id, user.action)}
                activeOpacity={0.8}
              >
                <Text
                  style={
                    user.action === 'followBack'
                      ? styles.followBackText
                      : styles.removeText
                  }
                >
                  {user.action === 'followBack' ? 'Follow Back' : 'Remove'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      <RemoveFollowerModal
        visible={!!selectedToRemove}
        username={(selectedToRemove?.handle || '').replace(/^@/, '')}
        avatar={selectedToRemove?.avatar || require('../../../assets/user_02.jpg')}
        onConfirm={() => {
          if (selectedToRemove) {
            setUsers((prev) => prev.filter((u) => u.id !== selectedToRemove.id));
          }
          setSelectedToRemove(null);
        }}
        onCancel={() => setSelectedToRemove(null)}
      />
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
    gap: spacing.md,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  tabText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tabTextActive: {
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
    flex: 1,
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
  removeButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  removeText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  followBackButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  followBackText: {
    ...typography.caption,
    color: colors.buttonText,
  },
});
