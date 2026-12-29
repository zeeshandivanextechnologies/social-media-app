import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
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
  Plus,
  Search,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CHIPS = ['For You', 'Joined (6)', 'Design', 'Photography', 'Local'] as const;

interface CommunitiesScreenProps {
  onBack?: () => void;
  onCreateCommunity?: () => void;
  onOpenCommunity?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunitiesScreen({
  onBack,
  onCreateCommunity,
  onOpenCommunity,
  onToggleTheme,
}: CommunitiesScreenProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [activeChip, setActiveChip] = useState<(typeof CHIPS)[number]>('For You');
  const [joinedKyoto, setJoinedKyoto] = useState(false);
  const [requestedDawn, setRequestedDawn] = useState(false);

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
          <Text style={styles.headerTitle}>Communities</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.plusBtn}
            onPress={onCreateCommunity}
            activeOpacity={0.85}
            accessibilityLabel="Create community"
          >
            <Plus color="#FFFFFF" size={18} strokeWidth={2.4} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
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
            placeholder="Search communities, topics..."
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        {/* Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CHIPS.map((chip) => {
            const isActive = activeChip === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveChip(chip)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Your Communities */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Communities</Text>
          <Text style={styles.activeText}>6 active</Text>
        </View>

        <View style={styles.yourList}>
          <TouchableOpacity
            style={styles.yourCard}
            onPress={onOpenCommunity}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../../assets/feed_02.png')}
              style={styles.yourThumb}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <View style={styles.nameRow}>
                <Text style={styles.yourName} numberOfLines={1}>
                  Minimal Architecture
                </Text>
                <BadgeCheck color="#0F766E" size={14} strokeWidth={2.2} />
              </View>
              <Text style={styles.yourMeta}>
                14.2k members · 8 new posts today
              </Text>
            </View>
            <View style={styles.joinedPill}>
              <Text style={styles.joinedText}>Joined</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.yourCard}
            onPress={onOpenCommunity}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../../assets/onboarding_03.png')}
              style={styles.yourThumb}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <Text style={styles.yourName} numberOfLines={1}>
                Slow Coffee Brewers
              </Text>
              <Text style={styles.yourMeta}>6.8k members · 3 active polls</Text>
            </View>
            <View style={styles.joinedPill}>
              <Text style={styles.joinedText}>Joined</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Discover */}
        <Text style={[styles.sectionTitle, styles.discoverHeading]}>
          Discover Nearby &amp; Trending
        </Text>

        <View style={styles.discoverList}>
          <TouchableOpacity
            style={styles.discoverCard}
            onPress={onOpenCommunity}
            activeOpacity={0.88}
          >
            <ImageBackground
              source={require('../../../assets/feed_01.png')}
              style={styles.discoverBanner}
              resizeMode="cover"
            >
              <View style={styles.categoryPill}>
                <Text style={styles.categoryText}>Photography</Text>
              </View>
            </ImageBackground>
            <View style={styles.discoverBody}>
              <View style={styles.discoverTop}>
                <View style={styles.infoCol}>
                  <Text style={styles.discoverName}>Kyoto Film Walkers</Text>
                  <Text style={styles.yourMeta}>9.4k members · Public</Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.joinBtn,
                    joinedKyoto && styles.joinedBtnActive,
                  ]}
                  onPress={() => setJoinedKyoto((p) => !p)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.joinBtnText,
                      joinedKyoto && styles.joinedText,
                    ]}
                  >
                    {joinedKyoto ? 'Joined' : 'Join'}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.discoverDesc}>
                Weekly analog photo walks, darkroom tips, and sunrise meetup
                routes.
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.discoverCard}
            onPress={onOpenCommunity}
            activeOpacity={0.88}
          >
            <ImageBackground
              source={require('../../../assets/feed_02.png')}
              style={styles.discoverBanner}
              resizeMode="cover"
            >
              <View style={styles.categoryPill}>
                <Text style={styles.categoryText}>Wellness</Text>
              </View>
            </ImageBackground>
            <View style={styles.discoverBody}>
              <View style={styles.discoverTop}>
                <View style={styles.infoCol}>
                  <Text style={styles.discoverName}>Dawn Trail Club</Text>
                  <Text style={styles.yourMeta}>
                    3.1k members · Approval Required
                  </Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.requestBtn,
                    requestedDawn && styles.joinedBtnActive,
                  ]}
                  onPress={() => setRequestedDawn((p) => !p)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.requestBtnText}>
                    {requestedDawn ? 'Requested' : 'Request'}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.discoverDesc}>
                5K &amp; 10K community runs every Saturday at 6:30 AM.
              </Text>
            </View>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusBtn: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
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
    paddingVertical: 10,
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
    gap: 8,
    marginBottom: 18,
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
    backgroundColor: '#9BF0E1',
    borderColor: '#9BF0E1',
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  activeText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  yourList: {
    gap: 10,
    marginBottom: 22,
  },
  yourCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  yourThumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  yourName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  yourMeta: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 1,
  },
  joinedPill: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  joinedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F5C52',
  },
  discoverHeading: {
    marginBottom: 12,
  },
  discoverList: {
    gap: 14,
  },
  discoverCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  discoverBanner: {
    height: 112,
    padding: 10,
    justifyContent: 'flex-start',
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(18, 14, 12, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  discoverBody: {
    padding: 12,
  },
  discoverTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  discoverName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  joinBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 999,
  },
  joinedBtnActive: {
    backgroundColor: '#9BF0E1',
  },
  joinBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  requestBtn: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  requestBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  discoverDesc: {
    fontSize: 11.5,
    color: colors.textSecondary,
    lineHeight: 16,
  },
});
