import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Contrast,
  Film,
  Layers,
  Share,
} from 'lucide-react-native';
import { colors } from '../../theme';

const RELATED_TAGS = ['#wabisabi', '#timbercraft', '#japandi', '#organic'];
const FEED_TABS = ['Top', 'Recent', 'Reels'];

const GRID_ITEMS = [
  { id: '1', image: require('../../../assets/feed_01.png'), badge: null },
  { id: '2', image: require('../../../assets/feed_02.png'), badge: 'reel' as const },
  { id: '3', image: require('../../../assets/onboarding_03.png'), badge: null },
  { id: '4', image: require('../../../assets/feed_02.png'), badge: null },
  { id: '5', image: require('../../../assets/feed_01.png'), badge: 'carousel' as const },
  { id: '6', image: require('../../../assets/feed_01.png'), badge: null },
  { id: '7', image: require('../../../assets/feed_01.png'), badge: null },
  { id: '8', image: require('../../../assets/onboarding_03.png'), badge: null },
  { id: '9', image: require('../../../assets/feed_02.png'), badge: null },
];

interface HashtagDetailScreenProps {
  onBack?: () => void;
  onOpenPost?: () => void;
}

export default function HashtagDetailScreen({
  onBack,
  onOpenPost,
}: HashtagDetailScreenProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('Top');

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
          <Text style={styles.headerTitle} numberOfLines={1}>
            #kansoarchitecture
          </Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Share hashtag"
          >
            <Share color={colors.textPrimary} size={19} strokeWidth={1.9} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <Image
            source={require('../../../assets/feed_01.png')}
            style={styles.heroThumb}
            resizeMode="cover"
          />
          <View style={styles.heroInfo}>
            <Text style={styles.tagTitle}>#kansoarchitecture</Text>
            <Text style={styles.tagMeta}>142.8K posts · 18.4K weekly</Text>
            <View style={styles.heroActions}>
              <TouchableOpacity
                style={[
                  styles.followBtn,
                  isFollowing && styles.followingBtn,
                ]}
                onPress={() => setIsFollowing((prev) => !prev)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.followBtnText,
                    isFollowing && styles.followingBtnText,
                  ]}
                >
                  {isFollowing ? 'Following' : 'Follow Tag'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.relatedBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.relatedBtnText}>Related</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Related Tags Row */}
        <View style={styles.relatedRow}>
          <Text style={styles.relatedLabel}>Related:</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.relatedChips}
          >
            {RELATED_TAGS.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={styles.relatedChip}
                activeOpacity={0.75}
              >
                <Text style={styles.relatedChipText}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {FEED_TABS.map((tab) => {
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

        {/* 3-Column Grid */}
        <View style={styles.grid}>
          {GRID_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridItem}
              onPress={onOpenPost}
              activeOpacity={0.85}
            >
              <Image
                source={item.image}
                style={styles.gridImage}
                resizeMode="cover"
              />
              {item.badge === 'reel' && (
                <View style={styles.badge}>
                  <Film color="#FFFFFF" size={13} strokeWidth={2.2} />
                </View>
              )}
              {item.badge === 'carousel' && (
                <View style={styles.badge}>
                  <Layers color="#FFFFFF" size={13} strokeWidth={2.2} />
                </View>
              )}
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
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
    flexShrink: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 14,
  },
  heroThumb: {
    width: 72,
    height: 72,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heroInfo: {
    flex: 1,
  },
  tagTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  tagMeta: {
    marginTop: 2,
    fontSize: 12.5,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  followBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  followingBtn: {
    backgroundColor: '#FCF2EB',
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
  relatedBtn: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  relatedBtnText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  relatedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  relatedLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textSecondary,
    marginRight: 8,
  },
  relatedChips: {
    gap: 6,
    paddingRight: 16,
  },
  relatedChip: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  relatedChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 11,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
    marginTop: 2,
  },
  gridItem: {
    width: '32.9%',
    aspectRatio: 1,
    backgroundColor: '#EAE1DC',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.55)',
    borderRadius: 6,
    padding: 4,
  },
});
