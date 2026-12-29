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
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  Contrast,
  Hash,
  History,
  MapPin,
  Scan,
  Search,
  X,
} from 'lucide-react-native';
import { colors } from '../../theme';
import ClearSearchHistoryModal from '../../components/ClearSearchHistoryModal';

interface RecentItem {
  id: string;
  title: string;
  subtitle: string;
  avatar?: any;
  isQuery?: boolean;
}

const INITIAL_RECENTS: RecentItem[] = [
  {
    id: 'r1',
    title: 'Daniel Smith',
    subtitle: '@daniel.arch · Architect',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'r2',
    title: 'artisan pour over coffee',
    subtitle: 'Searched 2h ago',
    isQuery: true,
  },
  {
    id: 'r3',
    title: 'Olivia Martin',
    subtitle: '@olivia.studio · Interior Design',
    avatar: require('../../../assets/user_02.jpg'),
  },
];

interface ActiveSearchScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onOpenExplore?: () => void;
  onOpenResults?: () => void;
  onOpenHashtag?: () => void;
  onOpenLocation?: () => void;
  onOpenStates?: () => void;
  onOpenTrendingHashtags?: () => void;
  onOpenTrendingReels?: () => void;
  onOpenTrendingCreators?: () => void;
  onOpenPeopleResults?: () => void;
  onOpenPostsResults?: () => void;
  onOpenHashtagsResults?: () => void;
  onOpenAudioResults?: () => void;
  onOpenPlacesResults?: () => void;
}

export default function ActiveSearchScreen({
  onBack,
  onOpenProfile,
  onOpenExplore,
  onOpenResults,
  onOpenHashtag,
  onOpenLocation,
  onOpenStates,
  onOpenTrendingHashtags,
  onOpenTrendingReels,
  onOpenTrendingCreators,
  onOpenPeopleResults,
  onOpenPostsResults,
  onOpenHashtagsResults,
  onOpenAudioResults,
  onOpenPlacesResults,
}: ActiveSearchScreenProps) {
  const [query, setQuery] = useState('kyoto');
  const [isFocused, setIsFocused] = useState(true);
  const [recents, setRecents] = useState<RecentItem[]>(INITIAL_RECENTS);
  const [showClearModal, setShowClearModal] = useState(false);

  const removeRecent = (id: string) => {
    setRecents((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header with Active Search Input */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={2} />
        </TouchableOpacity>

        <View
          style={[
            styles.searchBox,
            isFocused && styles.searchBoxFocused,
          ]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.85} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search Kanso..."
            placeholderTextColor="#8F7872"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onSubmitEditing={onOpenResults}
            returnKeyType="search"
            autoFocus
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              activeOpacity={0.7}
            >
              <X color={colors.textSecondary} size={16} strokeWidth={2} />
            </TouchableOpacity>
          )}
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
        {/* SUGGESTIONS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>SUGGESTIONS</Text>
          <Text style={styles.matchCount}>4 matches</Text>
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenResults}
            activeOpacity={0.75}
          >
            <View style={styles.plainIconWrap}>
              <Search color={colors.primary} size={18} strokeWidth={2} />
            </View>
            <Text style={styles.querySuggestion}>
              <Text style={styles.bold}>kyoto</Text> morning cafes
            </Text>
            <ArrowUpLeft color={colors.textSecondary} size={16} strokeWidth={2} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.avatar}
            />
            <View style={styles.rowInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.title}>Sophia Wilson</Text>
                <BadgeCheck color="#1D7A6E" size={15} strokeWidth={2.2} />
              </View>
              <Text style={styles.subtitle}>@sophia.kyoto · Kyoto, Japan</Text>
            </View>
            <View style={styles.followingPill}>
              <Text style={styles.followingText}>Following</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenHashtag}
            activeOpacity={0.75}
          >
            <View style={styles.hashCircle}>
              <Hash color="#0E4E47" size={18} strokeWidth={2.2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.title}>#kyotominimal</Text>
              <Text style={styles.subtitle}>48.2K posts</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={onOpenLocation}
            activeOpacity={0.75}
          >
            <View style={styles.placeCircle}>
              <MapPin color={colors.textSecondary} size={18} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.title}>Higashiyama Ward, Kyoto</Text>
              <Text style={styles.subtitle}>Place · 12.4K tagged posts</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* EXPLORE TRENDING */}
        <Text style={[styles.sectionLabel, { marginTop: 18, marginBottom: 8 }]}>
          EXPLORE TRENDING
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingBottom: 6 }}
        >
          {[
            { label: 'Trending Hashtags', onPress: onOpenTrendingHashtags },
            { label: 'Trending Reels', onPress: onOpenTrendingReels },
            { label: 'Trending Creators', onPress: onOpenTrendingCreators },
            { label: 'People', onPress: onOpenPeopleResults },
            { label: 'Posts', onPress: onOpenPostsResults },
            { label: 'Hashtags', onPress: onOpenHashtagsResults },
            { label: 'Audio', onPress: onOpenAudioResults },
            { label: 'Places', onPress: onOpenPlacesResults },
          ].map((chip) => (
            <TouchableOpacity
              key={chip.label}
              onPress={chip.onPress}
              activeOpacity={0.8}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: 999,
                backgroundColor: colors.card,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: colors.textPrimary,
                }}
              >
                {chip.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* RECENT */}
        {recents.length > 0 && (
          <>
            <View style={[styles.sectionHeader, styles.recentHeader]}>
              <Text style={styles.sectionLabel}>RECENT</Text>
              <TouchableOpacity
                onPress={() => setShowClearModal(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.clearAllText}>Clear all</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.recentList}>
              {recents.map((item) => (
                <View key={item.id} style={styles.recentRow}>
                  {item.avatar ? (
                    <Image source={item.avatar} style={styles.avatar} />
                  ) : (
                    <View style={styles.historyCircle}>
                      <History
                        color={colors.textSecondary}
                        size={18}
                        strokeWidth={2}
                      />
                    </View>
                  )}
                  <View style={styles.rowInfo}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.subtitle}>{item.subtitle}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => removeRecent(item.id)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    activeOpacity={0.7}
                  >
                    <X color={colors.textSecondary} size={17} strokeWidth={2} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </>
        )}

        {/* Visual / Audio Search Promo Card */}
        <View style={styles.promoCard}>
          <View style={styles.promoIcon}>
            <Scan color={colors.primary} size={20} strokeWidth={2} />
          </View>
          <View style={styles.rowInfo}>
            <Text style={styles.title}>Try Visual or Audio Search</Text>
            <Text style={styles.subtitle}>
              Find similar aesthetics or tracks
            </Text>
          </View>
          <TouchableOpacity
            style={styles.openButton}
            onPress={onOpenExplore}
            activeOpacity={0.85}
          >
            <Text style={styles.openButtonText}>Open</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ClearSearchHistoryModal
        visible={showClearModal}
        onCancel={() => setShowClearModal(false)}
        onConfirm={() => {
          setShowClearModal(false);
          setRecents([]);
          onOpenStates?.();
        }}
      />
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
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  searchBox: {
    flex: 1,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  recentHeader: {
    marginTop: 20,
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  matchCount: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  clearAllText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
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
    paddingHorizontal: 12,
    paddingVertical: 11,
    gap: 10,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  plainIconWrap: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  querySuggestion: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
  },
  bold: {
    fontWeight: '700',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  hashCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#9BF3E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 1,
    fontSize: 12,
    color: colors.textSecondary,
  },
  followingPill: {
    backgroundColor: '#EFE4DE',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  followingText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  recentList: {
    gap: 12,
    marginBottom: 18,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  promoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  promoIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#F3DCD4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  openButton: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  openButtonText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
