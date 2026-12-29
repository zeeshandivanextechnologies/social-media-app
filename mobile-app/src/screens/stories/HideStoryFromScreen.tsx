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
import { ArrowLeft, Check, Contrast, Search } from 'lucide-react-native';
import { colors } from '../../theme';

interface UserItem {
  id: string;
  name: string;
  handle: string;
  avatar: any;
}

const ALL_USERS: UserItem[] = [
  { id: '1', name: 'Lucas Reed', handle: '@lucas_reed', avatar: require('../../../assets/user_03.jpg') },
  { id: '2', name: 'Maya Patel', handle: '@maya_patel', avatar: require('../../../assets/user_02.jpg') },
  { id: '3', name: 'Noah Kim', handle: '@noah_kim', avatar: require('../../../assets/user_01.jpg') },
  { id: '4', name: 'Sophia Wilson', handle: '@sophia.studio', avatar: require('../../../assets/user_04.jpg') },
  { id: '5', name: 'Alex Chen', handle: '@alex_chen', avatar: require('../../../assets/user_01.jpg') },
  { id: '6', name: 'Daniel Park', handle: '@daniel_park', avatar: require('../../../assets/user_03.jpg') },
];

interface HideStoryFromScreenProps {
  onBack?: () => void;
  onDone?: () => void;
}

export default function HideStoryFromScreen({
  onBack,
  onDone,
}: HideStoryFromScreenProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [hiddenIds, setHiddenIds] = useState<string[]>(['1', '2', '3']);

  const toggleUser = (id: string) => {
    setHiddenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_USERS;
    return ALL_USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.handle.toLowerCase().includes(q),
    );
  }, [query]);

  const hiddenList = filtered.filter((u) => hiddenIds.includes(u.id));
  const followerList = filtered.filter((u) => !hiddenIds.includes(u.id));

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
          <Text style={styles.headerTitle}>Hide Story From</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.doneBtn}
            onPress={onDone}
            activeOpacity={0.85}
          >
            <Text style={styles.doneText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.subtitle}>
          Hide your stories and live videos from specific people. They will not
          be notified.
        </Text>

        {/* Search Input */}
        <View
          style={[styles.searchBox, isFocused && styles.searchBoxFocused]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.85} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search followers..."
            placeholderTextColor="#8F7872"
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        {/* HIDDEN ACCOUNTS */}
        {hiddenList.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabel}>HIDDEN ACCOUNTS</Text>
              <Text style={styles.selectedCount}>
                {hiddenIds.length} selected
              </Text>
            </View>
            <View style={styles.groupCard}>
              {hiddenList.map((user, idx) => (
                <TouchableOpacity
                  key={user.id}
                  style={[
                    styles.row,
                    idx !== hiddenList.length - 1 && styles.rowBorder,
                  ]}
                  onPress={() => toggleUser(user.id)}
                  activeOpacity={0.75}
                >
                  <Image source={user.avatar} style={styles.avatar} />
                  <View style={styles.rowInfo}>
                    <Text style={styles.name}>{user.name}</Text>
                    <Text style={styles.handle}>{user.handle}</Text>
                  </View>
                  <View style={[styles.checkbox, styles.checkboxSelected]}>
                    <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* FOLLOWERS */}
        {followerList.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, styles.followersLabel]}>
              FOLLOWERS
            </Text>
            <View style={styles.groupCard}>
              {followerList.map((user, idx) => (
                <TouchableOpacity
                  key={user.id}
                  style={[
                    styles.row,
                    idx !== followerList.length - 1 && styles.rowBorder,
                  ]}
                  onPress={() => toggleUser(user.id)}
                  activeOpacity={0.75}
                >
                  <Image source={user.avatar} style={styles.avatar} />
                  <View style={styles.rowInfo}>
                    <Text style={styles.name}>{user.name}</Text>
                    <Text style={styles.handle}>{user.handle}</Text>
                  </View>
                  <View style={styles.checkbox} />
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18.5,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  doneBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  doneText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  subtitle: {
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  searchBox: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  followersLabel: {
    marginTop: 20,
    marginBottom: 8,
  },
  selectedCount: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
  },
  rowInfo: {
    flex: 1,
  },
  name: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  handle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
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
});
