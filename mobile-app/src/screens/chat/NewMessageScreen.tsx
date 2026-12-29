import React, { useMemo, useState } from 'react';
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
  ArrowLeft,
  Check,
  ChevronRight,
  Contrast,
  UserPlus,
  X,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';

interface SuggestedUser {
  id: string;
  name: string;
  handle: string;
  avatar: any;
}

const SUGGESTED_USERS: SuggestedUser[] = [
  {
    id: 'sophia',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: 'daniel',
    name: 'Daniel Smith',
    handle: '@daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'olivia',
    name: 'Olivia Martin',
    handle: '@olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
  },
];

interface NewMessageScreenProps {
  onBack?: () => void;
  onStartChat?: (selectedUsers: SuggestedUser[]) => void;
  onCreateGroup?: () => void;
}

export default function NewMessageScreen({
  onBack,
  onStartChat,
  onCreateGroup,
}: NewMessageScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(['sophia']);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SUGGESTED_USERS;
    return SUGGESTED_USERS.filter(
      (user) =>
        user.name.toLowerCase().includes(q) ||
        user.handle.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const selectedUsers = useMemo(
    () => SUGGESTED_USERS.filter((user) => selectedIds.includes(user.id)),
    [selectedIds],
  );

  const toggleUser = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const removeUser = (id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleStartChat = () => {
    if (selectedUsers.length === 0) return;
    onStartChat?.(selectedUsers);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Message</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* To: Search Box with Removable Chips */}
        <View
          style={[
            styles.toBox,
            isSearchFocused && styles.toBoxFocused,
          ]}
        >
          <Text style={styles.toLabel}>To:</Text>
          <View style={styles.chipsAndInput}>
            {selectedUsers.map((user) => (
              <View key={user.id} style={styles.chip}>
                <Text style={styles.chipText}>{user.name}</Text>
                <TouchableOpacity
                  onPress={() => removeUser(user.id)}
                  hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                  activeOpacity={0.7}
                  accessibilityLabel={`Remove ${user.name}`}
                >
                  <X color="#FFFFFF" size={13} strokeWidth={2.5} />
                </TouchableOpacity>
              </View>
            ))}
            <TextInput
              style={styles.searchInput}
              placeholder="Search name or @handle"
              placeholderTextColor="#8F7872"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        </View>

        {/* Create a Group Chat Card */}
        <TouchableOpacity
          style={styles.groupCard}
          onPress={onCreateGroup}
          activeOpacity={0.8}
        >
          <View style={styles.groupLeft}>
            <UserPlus color={colors.primary} size={20} strokeWidth={2} />
            <Text style={styles.groupText}>Create a Group Chat</Text>
          </View>
          <ChevronRight color={colors.textSecondary} size={18} strokeWidth={2} />
        </TouchableOpacity>

        {/* SUGGESTED Section */}
        <Text style={styles.sectionLabel}>SUGGESTED</Text>
        <View style={styles.suggestedCard}>
          {filteredUsers.map((user, index) => {
            const isSelected = selectedIds.includes(user.id);
            const isLast = index === filteredUsers.length - 1;
            return (
              <TouchableOpacity
                key={user.id}
                style={[styles.userRow, !isLast && styles.userRowBorder]}
                onPress={() => toggleUser(user.id)}
                activeOpacity={0.75}
              >
                <Image source={user.avatar} style={styles.avatar} />
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userHandle}>{user.handle}</Text>
                </View>
                <View
                  style={[
                    styles.checkbox,
                    isSelected && styles.checkboxSelected,
                  ]}
                >
                  {isSelected && (
                    <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
          {filteredUsers.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No people found</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.startButton,
            selectedUsers.length === 0 && styles.startButtonDisabled,
          ]}
          onPress={handleStartChat}
          activeOpacity={0.85}
          disabled={selectedUsers.length === 0}
        >
          <Text style={styles.startButtonText}>
            Start Chat ({selectedUsers.length})
          </Text>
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
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
  },
  toBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 46,
    ...shadows.input,
  },
  toBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  toLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginRight: 8,
  },
  chipsAndInput: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    minWidth: 120,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 2,
  },
  groupCard: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 15,
  },
  groupLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  groupText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  sectionLabel: {
    marginTop: 20,
    marginBottom: 8,
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
  },
  suggestedCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  userRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  userHandle: {
    fontSize: 12.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  emptyState: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13.5,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  startButton: {
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  startButtonDisabled: {
    opacity: 0.45,
  },
  startButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
