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
  BadgeCheck,
  Contrast,
  Layers,
  Play,
  Search,
  SlidersHorizontal,
} from 'lucide-react-native';
import { colors } from '../../theme';

const RESULT_TABS = ['Top', 'Accounts', 'Reels', 'Tags', 'Places'];

const RESULT_CARDS = [
  {
    id: '1',
    image: require('../../../assets/feed_01.png'),
    caption: 'Warm oak shelving and linen textures for quiet...',
    author: 'olivia.studio',
    avatar: require('../../../assets/user_02.jpg'),
    likes: '2.4k',
    badge: 'carousel' as const,
  },
  {
    id: '2',
    image: require('../../../assets/feed_02.png'),
    caption: 'Machiyas in Kyoto: timber joinery & natural light.',
    author: 'sophia.kyoto',
    avatar: require('../../../assets/user_04.jpg'),
    likes: '5.1k',
    badge: 'video' as const,
  },
  {
    id: '3',
    image: require('../../../assets/onboarding_03.png'),
    caption: 'Ceramic bar design at Kanso Roastery.',
    author: 'alex.morgan',
    avatar: require('../../../assets/user_01.jpg'),
    likes: '890',
    badge: null,
  },
  {
    id: '4',
    image: require('../../../assets/feed_01.png'),
    caption: 'Decluttered desk setup with warm stone tones.',
    author: 'daniel.arch',
    avatar: require('../../../assets/user_03.jpg'),
    likes: '1.7k',
    badge: null,
  },
];

interface SearchResultsScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onOpenPost?: () => void;
  onOpenFilters?: () => void;
}

export default function SearchResultsScreen({
  onBack,
  onOpenProfile,
  onOpenPost,
  onOpenFilters,
}: SearchResultsScreenProps) {
  const [query, setQuery] = useState('minimalist interior');
  const [isFocused, setIsFocused] = useState(false);
  const [activeTab, setActiveTab] = useState('Top');
  const [followOlivia, setFollowOlivia] = useState(false);
  const [followDaniel, setFollowDaniel] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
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
          />
        </View>

        <TouchableOpacity
          style={styles.filterCircle}
          onPress={onOpenFilters}
          activeOpacity={0.75}
          accessibilityLabel="Filter results"
        >
          <SlidersHorizontal
            color={colors.textPrimary}
            size={18}
            strokeWidth={1.9}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {RESULT_TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tabItem, isActive && styles.tabItemActive]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.75}
            >
              <Text
                style={[styles.tabText, isActive && styles.tabTextActive]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Matching Accounts */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Matching Accounts</Text>
          <TouchableOpacity onPress={onOpenProfile} activeOpacity={0.7}>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.accountsList}>
          <View style={styles.accountCard}>
            <TouchableOpacity
              style={styles.accountLeft}
              onPress={onOpenProfile}
              activeOpacity={0.75}
            >
              <Image
                source={require('../../../assets/user_02.jpg')}
                style={styles.avatar}
              />
              <View style={styles.accountInfo}>
                <View style={styles.nameRow}>
                  <Text style={styles.name}>Olivia Martin</Text>
                  <BadgeCheck color="#1D7A6E" size={15} strokeWidth={2.2} />
                </View>
                <Text style={styles.meta}>
                  @olivia.studio · 84.2K followers
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.followBtn,
                followOlivia && styles.followingBtn,
              ]}
              onPress={() => setFollowOlivia((prev) => !prev)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.followBtnText,
                  followOlivia && styles.followingBtnText,
                ]}
              >
                {followOlivia ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.accountCard}>
            <TouchableOpacity
              style={styles.accountLeft}
              onPress={onOpenProfile}
              activeOpacity={0.75}
            >
              <Image
                source={require('../../../assets/user_03.jpg')}
                style={styles.avatar}
              />
              <View style={styles.accountInfo}>
                <Text style={styles.name}>Daniel Smith</Text>
                <Text style={styles.meta}>
                  @daniel.arch · 19.6K followers
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.followBtn,
                followDaniel && styles.followingBtn,
              ]}
              onPress={() => setFollowDaniel((prev) => !prev)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.followBtnText,
                  followDaniel && styles.followingBtnText,
                ]}
              >
                {followDaniel ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Posts & Reels */}
        <View style={[styles.sectionHeader, styles.postsHeader]}>
          <Text style={styles.sectionTitle}>Posts & Reels</Text>
          <Text style={styles.resultsCount}>1,240 results</Text>
        </View>

        <View style={styles.grid}>
          {RESULT_CARDS.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={styles.card}
              onPress={onOpenPost}
              activeOpacity={0.85}
            >
              <View style={styles.cardImageWrap}>
                <Image
                  source={card.image}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
                {card.badge === 'carousel' && (
                  <View style={styles.badge}>
                    <Layers color="#FFFFFF" size={13} strokeWidth={2.2} />
                  </View>
                )}
                {card.badge === 'video' && (
                  <View style={styles.badge}>
                    <Play
                      color="#FFFFFF"
                      size={12}
                      fill="#FFFFFF"
                      strokeWidth={2}
                    />
                  </View>
                )}
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.cardCaption} numberOfLines={2}>
                  {card.caption}
                </Text>
                <View style={styles.cardFooter}>
                  <View style={styles.authorRow}>
                    <Image
                      source={card.avatar}
                      style={styles.miniAvatar}
                    />
                    <Text style={styles.authorHandle} numberOfLines={1}>
                      {card.author}
                    </Text>
                  </View>
                  <Text style={styles.likesText}>{card.likes}</Text>
                </View>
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
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: colors.background,
  },
  iconButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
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
    fontSize: 13.5,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  filterCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  tabItem: {
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: '700',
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
    marginBottom: 10,
  },
  postsHeader: {
    marginTop: 18,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  seeAllText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  resultsCount: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  accountsList: {
    gap: 10,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  accountLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
  },
  accountInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    marginTop: 1,
    fontSize: 12,
    color: colors.textSecondary,
  },
  followBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  followingBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  followBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  followingBtnText: {
    color: colors.textPrimary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  card: {
    width: '48.5%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardImageWrap: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#EAE1DC',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(31, 27, 23, 0.55)',
    borderRadius: 6,
    padding: 5,
  },
  cardBody: {
    padding: 10,
    gap: 8,
  },
  cardCaption: {
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flex: 1,
    marginRight: 4,
  },
  miniAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  authorHandle: {
    fontSize: 11.5,
    color: colors.textSecondary,
    flexShrink: 1,
  },
  likesText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
