import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast, Search, X } from 'lucide-react-native';
import { colors } from '../../theme';

interface Candidate {
  id: string;
  name: string;
  handle: string;
  initials?: string;
  initialsBg?: string;
  avatar?: ImageSourcePropType;
  alreadyInGroup?: boolean;
}

const CANDIDATES: Candidate[] = [
  {
    id: 'kenji',
    name: 'Kenji Sato',
    handle: '@kenji.kyoto',
    initials: 'KS',
    initialsBg: '#9BF0E1',
  },
  {
    id: 'maya',
    name: 'Maya Lin',
    handle: '@maya.frames',
    initials: 'ML',
    initialsBg: '#EFE5DF',
  },
  {
    id: 'sophia',
    name: 'Sophia Wilson',
    handle: 'Already in group',
    avatar: require('../../../assets/user_04.jpg'),
    alreadyInGroup: true,
  },
];

interface AddGroupMembersScreenProps {
  onBack?: () => void;
  onAdd?: () => void;
  onToggleTheme?: () => void;
}

export default function AddGroupMembersScreen({
  onBack,
  onAdd,
  onToggleTheme,
}: AddGroupMembersScreenProps) {
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(['kenji', 'maya']);
  const [isFocused, setIsFocused] = useState(false);

  const toggleMember = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCandidates = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CANDIDATES;
    return CANDIDATES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.handle.toLowerCase().includes(q)
    );
  }, [query]);

  const selectedUsers = CANDIDATES.filter((c) => selectedIds.includes(c.id));

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Add Members</Text>
            <Text style={styles.headerSubtitle}>Kyoto Trip Crew · 4/50</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Search Input */}
        <View style={[styles.searchBox, isFocused && styles.searchBoxFocused]}>
          <Search
            color={isFocused ? colors.primary : colors.textSecondary}
            size={17}
            strokeWidth={1.9}
          />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search followers or @handle..."
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            returnKeyType="search"
          />
        </View>

        {/* Selected Chips */}
        {selectedUsers.length > 0 && (
          <View style={styles.chipsRow}>
            {selectedUsers.map((user) => (
              <TouchableOpacity
                key={user.id}
                style={styles.chip}
                onPress={() => toggleMember(user.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.chipText}>{user.name}</Text>
                <X color={colors.textPrimary} size={13} strokeWidth={2.2} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Suggested People */}
        <Text style={styles.sectionLabel}>SUGGESTED PEOPLE</Text>
        <View style={styles.card}>
          {filteredCandidates.map((person, index) => {
            const isSelected = selectedIds.includes(person.id);
            const isDisabled = Boolean(person.alreadyInGroup);
            return (
              <TouchableOpacity
                key={person.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={() => {
                  if (!isDisabled) toggleMember(person.id);
                }}
                activeOpacity={isDisabled ? 1 : 0.75}
                disabled={isDisabled}
              >
                {person.avatar ? (
                  <Image
                    source={person.avatar}
                    style={styles.avatar}
                    resizeMode="cover"
                  />
                ) : (
                  <View
                    style={[
                      styles.initialsAvatar,
                      { backgroundColor: person.initialsBg },
                    ]}
                  >
                    <Text style={styles.initialsText}>{person.initials}</Text>
                  </View>
                )}

                <View style={styles.personInfo}>
                  <Text style={styles.personName}>{person.name}</Text>
                  <Text style={styles.personHandle}>{person.handle}</Text>
                </View>

                <View
                  style={[
                    styles.checkbox,
                    isSelected && styles.checkboxSelected,
                    isDisabled && styles.checkboxDisabled,
                  ]}
                >
                  {(isSelected || isDisabled) && (
                    <Check color="#FFFFFF" size={13} strokeWidth={3} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.addButton,
            selectedIds.length === 0 && styles.addButtonDisabled,
          ]}
          onPress={onAdd ?? onBack}
          activeOpacity={0.85}
          disabled={selectedIds.length === 0}
        >
          <Text style={styles.addButtonText}>
            Add {selectedIds.length}{' '}
            {selectedIds.length === 1 ? 'Member' : 'Members'}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  headerSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 14,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
    padding: 0,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  initialsAvatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  personInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  personHandle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 1,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkboxDisabled: {
    backgroundColor: '#8B817C',
    borderColor: '#8B817C',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonDisabled: {
    opacity: 0.5,
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
