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
import { ArrowLeft, Contrast, Search } from 'lucide-react-native';
import { colors } from '../../theme';

interface MutualItem {
  id: string;
  name: string;
  meta: string;
  avatar: any;
  isConnected: boolean;
}

const INITIAL_MUTUALS: MutualItem[] = [
  {
    id: 'm1',
    name: 'Daniel Smith',
    meta: '@daniel.roast · 9 mutual',
    avatar: require('../../../assets/user_03.jpg'),
    isConnected: true,
  },
  {
    id: 'm2',
    name: 'Olivia Martin',
    meta: '@olivia.m · 6 mutual',
    avatar: require('../../../assets/user_02.jpg'),
    isConnected: true,
  },
  {
    id: 'm3',
    name: 'Kenji Takahashi',
    meta: '@kenji.film · 4 mutual',
    avatar: require('../../../assets/user_01.jpg'),
    isConnected: false,
  },
  {
    id: 'm4',
    name: 'Maya Lin',
    meta: '@maya.ceramics · 3 mutual',
    avatar: require('../../../assets/user_04.jpg'),
    isConnected: true,
  },
  {
    id: 'm5',
    name: 'Liam Vance',
    meta: '@liam.arc · 2 mutual',
    avatar: require('../../../assets/user_03.jpg'),
    isConnected: false,
  },
];

interface MutualFriendsScreenProps {
  onBack?: () => void;
  onMessage?: () => void;
  onOpenProfile?: () => void;
}

export default function MutualFriendsScreen({
  onBack,
  onMessage,
  onOpenProfile,
}: MutualFriendsScreenProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [mutuals, setMutuals] = useState(INITIAL_MUTUALS);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return mutuals;
    return mutuals.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q),
    );
  }, [mutuals, query]);

  const handleAction = (item: MutualItem) => {
    if (item.isConnected) {
      onMessage?.();
    } else {
      setMutuals((prev) =>
        prev.map((m) => (m.id === item.id ? { ...m, isConnected: true } : m)),
      );
    }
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
          <Text style={styles.headerTitle}>Mutual Friends</Text>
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
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Image
            source={require('../../../assets/user_04.jpg')}
            style={styles.summaryAvatar}
          />
          <View style={styles.rowInfo}>
            <Text style={styles.summaryName}>Sophia Wilson</Text>
            <Text style={styles.rowSubtitle}>
              18 mutual connections with you
            </Text>
          </View>
          <View style={styles.countPill}>
            <Text style={styles.countText}>18</Text>
          </View>
        </View>

        {/* Search Box */}
        <View
          style={[styles.searchBox, isFocused && styles.searchBoxFocused]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.85} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search mutual friends..."
            placeholderTextColor="#8F7872"
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        {/* Mutuals Card */}
        <View style={styles.groupCard}>
          {filtered.map((item, index) => {
            const isLast = index === filtered.length - 1;
            return (
              <View
                key={item.id}
                style={[styles.row, !isLast && styles.rowBorder]}
              >
                <TouchableOpacity
                  style={styles.rowLeft}
                  onPress={onOpenProfile}
                  activeOpacity={0.75}
                >
                  <Image source={item.avatar} style={styles.avatar} />
                  <View style={styles.rowInfo}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.rowSubtitle}>{item.meta}</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={item.isConnected ? styles.messageBtn : styles.followBtn}
                  onPress={() => handleAction(item)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={
                      item.isConnected
                        ? styles.messageText
                        : styles.followText
                    }
                  >
                    {item.isConnected ? 'Message' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
    gap: 12,
  },
  summaryAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  summaryName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  countPill: {
    backgroundColor: '#9BF3E8',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  countText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0E4E47',
  },
  searchBox: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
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
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
    marginRight: 10,
  },
  name: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  messageBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  messageText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  followBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  followText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
