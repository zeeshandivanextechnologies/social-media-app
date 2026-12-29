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
import { ArrowLeft, Contrast, Search, X } from 'lucide-react-native';
import { colors } from '../../theme';

type FilterKey = 'all' | 'olivia' | 'week';

interface SearchResult {
  id: string;
  sender: string;
  time: string;
  avatar: ImageSourcePropType;
  before: string;
  match: string;
  after: string;
  fromOlivia?: boolean;
  thisWeek?: boolean;
}

const RESULTS: SearchResult[] = [
  {
    id: '1',
    sender: 'Olivia Martin',
    time: '10:14 AM',
    avatar: require('../../../assets/user_02.jpg'),
    before: 'Should we book the early 7 AM train to ',
    match: 'Arashiyama',
    after: '?',
    fromOlivia: true,
    thisWeek: true,
  },
  {
    id: '2',
    sender: 'You',
    time: 'Dec 24',
    avatar: require('../../../assets/user_01.jpg'),
    before: 'Yes! ',
    match: 'Arashiyama',
    after: ' is so peaceful before 8 AM.',
    thisWeek: true,
  },
  {
    id: '3',
    sender: 'Daniel Smith',
    time: 'Dec 21',
    avatar: require('../../../assets/user_03.jpg'),
    before: 'Found a great % Arabica spot right by the ',
    match: 'Arashiyama',
    after: ' bridge.',
  },
];

interface MessageSearchScreenProps {
  onBack?: () => void;
  onSelectResult?: () => void;
  onToggleTheme?: () => void;
}

export default function MessageSearchScreen({
  onBack,
  onSelectResult,
  onToggleTheme,
}: MessageSearchScreenProps) {
  const [query, setQuery] = useState('Arashiyama');
  const [filter, setFilter] = useState<FilterKey>('all');
  const [isFocused, setIsFocused] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESULTS.filter((item) => {
      if (filter === 'olivia' && !item.fromOlivia) return false;
      if (filter === 'week' && !item.thisWeek) return false;
      if (!q) return true;
      const full = `${item.sender} ${item.before}${item.match}${item.after}`.toLowerCase();
      return full.includes(q);
    });
  }, [query, filter]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header with Search Bar */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onBack}
          activeOpacity={0.7}
          accessibilityLabel="Back"
        >
          <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>

        <View
          style={[styles.searchPill, isFocused && styles.searchPillFocused]}
        >
          <Search
            color={isFocused ? colors.primary : colors.textSecondary}
            size={16}
            strokeWidth={2}
          />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search messages..."
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <X color={colors.textSecondary} size={15} strokeWidth={2} />
            </TouchableOpacity>
          )}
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
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {[
            { id: 'all' as FilterKey, label: 'All (4)' },
            { id: 'olivia' as FilterKey, label: 'From Olivia' },
            { id: 'week' as FilterKey, label: 'This Week' },
          ].map((chip) => {
            const isActive = filter === chip.id;
            return (
              <TouchableOpacity
                key={chip.id}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setFilter(chip.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Results Card */}
        <View style={styles.card}>
          {filtered.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.resultRow, index > 0 && styles.rowDivider]}
              onPress={onSelectResult ?? onBack}
              activeOpacity={0.75}
            >
              <Image
                source={item.avatar}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.resultBody}>
                <View style={styles.resultTop}>
                  <Text style={styles.senderName}>{item.sender}</Text>
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>
                <Text style={styles.snippetText}>
                  {item.before}
                  <Text style={styles.highlight}>{item.match}</Text>
                  {item.after}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchPillFocused: {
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 999,
    marginTop: 2,
  },
  resultBody: {
    flex: 1,
  },
  resultTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  senderName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  timeText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  snippetText: {
    fontSize: 12.5,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  highlight: {
    backgroundColor: '#FCE8B2',
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
