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
import { ArrowLeft, Contrast, Search, Star } from 'lucide-react-native';
import { colors } from '../../theme';

interface AccountItem {
  id: string;
  name: string;
  handle: string;
  avatar: any;
}

const INITIAL_FAVORITES: AccountItem[] = [
  {
    id: 'f1',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: 'f2',
    name: 'Daniel Smith',
    handle: '@daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'f3',
    name: 'Olivia Martin',
    handle: '@olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
  },
];

const INITIAL_SUGGESTED: AccountItem[] = [
  {
    id: 's1',
    name: 'Kenji Takahashi',
    handle: '@kenji.film',
    avatar: require('../../../assets/user_01.jpg'),
  },
];

interface FavoritesScreenProps {
  onBack?: () => void;
}

export default function FavoritesScreen({ onBack }: FavoritesScreenProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [favorites, setFavorites] = useState(INITIAL_FAVORITES);
  const [suggested, setSuggested] = useState(INITIAL_SUGGESTED);

  const filteredFavorites = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return favorites;
    return favorites.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.handle.toLowerCase().includes(q),
    );
  }, [favorites, query]);

  const removeFavorite = (item: AccountItem) => {
    setFavorites((prev) => prev.filter((f) => f.id !== item.id));
    setSuggested((prev) => [...prev, item]);
  };

  const addFavorite = (item: AccountItem) => {
    setSuggested((prev) => prev.filter((s) => s.id !== item.id));
    setFavorites((prev) => [...prev, item]);
  };

  const removeAll = () => {
    setSuggested((prev) => [...prev, ...favorites]);
    setFavorites([]);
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
          <Text style={styles.headerTitle}>Favorites</Text>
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
        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Star color="#B45309" fill="#B45309" size={18} strokeWidth={1.5} />
          <Text style={styles.infoText}>
            Posts from your favorite accounts appear higher in your Following
            feed and are marked with a star.
          </Text>
        </View>

        {/* Search Box */}
        <View
          style={[styles.searchBox, isFocused && styles.searchBoxFocused]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.85} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search following to add..."
            placeholderTextColor="#8F7872"
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        {/* Your Favorites */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Your Favorites ({favorites.length})
          </Text>
          {favorites.length > 0 && (
            <TouchableOpacity onPress={removeAll} activeOpacity={0.7}>
              <Text style={styles.removeAllText}>Remove All</Text>
            </TouchableOpacity>
          )}
        </View>

        {filteredFavorites.length > 0 && (
          <View style={styles.groupCard}>
            {filteredFavorites.map((item, index) => {
              const isLast = index === filteredFavorites.length - 1;
              return (
                <View
                  key={item.id}
                  style={[styles.row, !isLast && styles.rowBorder]}
                >
                  <Image source={item.avatar} style={styles.avatar} />
                  <View style={styles.rowInfo}>
                    <View style={styles.nameRow}>
                      <Text style={styles.name}>{item.name}</Text>
                      <Star
                        color="#B45309"
                        fill="#B45309"
                        size={13}
                        strokeWidth={1.5}
                      />
                    </View>
                    <Text style={styles.handle}>{item.handle}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => removeFavorite(item)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.removeBtnText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        )}

        {/* Suggested to Add */}
        {suggested.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, styles.suggestedTitle]}>
              Suggested to Add
            </Text>
            <View style={styles.groupCard}>
              {suggested.map((item, index) => {
                const isLast = index === suggested.length - 1;
                return (
                  <View
                    key={item.id}
                    style={[styles.row, !isLast && styles.rowBorder]}
                  >
                    <Image source={item.avatar} style={styles.avatar} />
                    <View style={styles.rowInfo}>
                      <Text style={styles.name}>{item.name}</Text>
                      <Text style={styles.handle}>{item.handle}</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.addBtn}
                      onPress={() => addFavorite(item)}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.addBtnText}>Add</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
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
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 14,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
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
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  suggestedTitle: {
    marginTop: 20,
    marginBottom: 10,
  },
  removeAllText: {
    fontSize: 12.5,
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
    marginRight: 10,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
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
  removeBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  removeBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  addBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  addBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
