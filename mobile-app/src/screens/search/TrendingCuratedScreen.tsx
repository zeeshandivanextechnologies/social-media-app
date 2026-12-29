import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

const COLLECTIONS = [
  {
    id: 'c1',
    title: 'Minimalist Workspaces',
    subtitle: 'Curated by Kanso',
    badge: '24 posts',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: 'c2',
    title: 'Morning Rituals',
    subtitle: 'Curated by Kanso',
    badge: '18 posts',
    image: require('../../../assets/onboarding_03.png'),
  },
];

const TRENDING_TOPICS = [
  {
    id: 't1',
    rank: '01',
    rankHighlight: true,
    tag: '#kyotoautumn',
    meta: 'Travel & Photography · 34.2K posts',
    delta: '+142%',
    tone: 'green' as const,
  },
  {
    id: 't2',
    rank: '02',
    rankHighlight: true,
    tag: '#pouroverclub',
    meta: 'Coffee Culture · 19.8K posts',
    delta: '+88%',
    tone: 'green' as const,
  },
  {
    id: 't3',
    rank: '03',
    rankHighlight: false,
    tag: '#sub5krun',
    meta: 'Fitness & Outdoors · 12.1K posts',
    delta: '+64%',
    tone: 'green' as const,
  },
  {
    id: 't4',
    rank: '04',
    rankHighlight: false,
    tag: '#oakandlinen',
    meta: 'Interior Design · 9.4K posts',
    delta: '+39%',
    tone: 'blue' as const,
  },
];

interface TrendingCuratedScreenProps {
  onBack?: () => void;
  onOpenHashtag?: () => void;
  onOpenCollection?: () => void;
}

export default function TrendingCuratedScreen({
  onBack,
  onOpenHashtag,
  onOpenCollection,
}: TrendingCuratedScreenProps) {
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
          <Text style={styles.headerTitle}>Trending & Curated</Text>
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
      >
        {/* Curated Collections */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Curated Collections</Text>
          <Text style={styles.sectionMeta}>Updated daily</Text>
        </View>

        <View style={styles.collectionsRow}>
          {COLLECTIONS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.collectionCard}
              onPress={onOpenCollection}
              activeOpacity={0.85}
            >
              <View style={styles.collectionImageWrap}>
                <Image
                  source={item.image}
                  style={styles.collectionImage}
                  resizeMode="cover"
                />
                <View style={styles.countBadge}>
                  <Text style={styles.countBadgeText}>{item.badge}</Text>
                </View>
              </View>
              <View style={styles.collectionBody}>
                <Text style={styles.collectionTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.collectionSubtitle}>{item.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Trending Now */}
        <View style={[styles.sectionHeader, styles.trendingHeader]}>
          <Text style={styles.sectionTitle}>Trending Now</Text>
          <Text style={styles.sectionMeta}>Last 24h</Text>
        </View>

        <View style={styles.trendingCard}>
          {TRENDING_TOPICS.map((topic, index) => {
            const isLast = index === TRENDING_TOPICS.length - 1;
            const isBlue = topic.tone === 'blue';
            return (
              <TouchableOpacity
                key={topic.id}
                style={[styles.topicRow, !isLast && styles.topicRowBorder]}
                onPress={onOpenHashtag}
                activeOpacity={0.75}
              >
                <Text
                  style={[
                    styles.rankText,
                    topic.rankHighlight && styles.rankHighlight,
                  ]}
                >
                  {topic.rank}
                </Text>
                <View style={styles.topicInfo}>
                  <Text style={styles.topicTag}>{topic.tag}</Text>
                  <Text style={styles.topicMeta}>{topic.meta}</Text>
                </View>
                <View
                  style={[
                    styles.deltaPill,
                    isBlue && styles.deltaPillBlue,
                  ]}
                >
                  <Text
                    style={[
                      styles.deltaText,
                      isBlue && styles.deltaTextBlue,
                    ]}
                  >
                    {topic.delta}
                  </Text>
                </View>
              </TouchableOpacity>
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
    paddingTop: 16,
    paddingBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  trendingHeader: {
    marginTop: 22,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sectionMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  collectionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  collectionCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  collectionImageWrap: {
    width: '100%',
    aspectRatio: 1.32,
    backgroundColor: '#EAE1DC',
  },
  collectionImage: {
    width: '100%',
    height: '100%',
  },
  countBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  countBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  collectionBody: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  collectionTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  collectionSubtitle: {
    marginTop: 2,
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  trendingCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  topicRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rankText: {
    width: 24,
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  rankHighlight: {
    color: colors.primary,
  },
  topicInfo: {
    flex: 1,
  },
  topicTag: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  topicMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  deltaPill: {
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  deltaPillBlue: {
    backgroundColor: '#DCEBFF',
  },
  deltaText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#14532D',
  },
  deltaTextBlue: {
    color: '#1A4B7C',
  },
});
