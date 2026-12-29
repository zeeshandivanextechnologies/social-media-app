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
import { ArrowLeft, Moon } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface TrendingPostsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
  onViewPost?: (id: string) => void;
  onOpenProfile?: () => void;
  onOpenTrendingCurated?: () => void;
}

const HASHTAGS = [
  { tag: '#kyoto2026', count: '18.4K' },
  { tag: '#ceramics', count: '11.2K' },
  { tag: '#minimalhome', count: '9.8K' },
];

const TRENDING_POSTS = [
  {
    id: '1',
    rank: '#1 Trending in Photography',
    rankColor: colors.primary,
    likes: '12.4K likes',
    author: 'Alex Morgan',
    avatar: require('../../../assets/user_02.jpg'),
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: '2',
    rank: '#2 Trending in Design',
    rankColor: '#006A61',
    likes: '8.9K likes',
    author: 'Sophia Wilson',
    avatar: require('../../../assets/user_01.jpg'),
    image: require('../../../assets/feed_01.png'),
  },
];

export default function TrendingPostsScreen({
  onBack,
  onToggleTheme,
  onViewPost,
  onOpenProfile,
  onOpenTrendingCurated,
}: TrendingPostsScreenProps) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Trending Today</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Moon color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Rising Hashtags */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Rising Hashtags</Text>
            <TouchableOpacity
              onPress={onOpenTrendingCurated}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAllLink}>Curated →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.tagsWrap}>
            {HASHTAGS.map((item) => (
              <TouchableOpacity
                key={item.tag}
                style={styles.tagPill}
                onPress={onOpenTrendingCurated}
                activeOpacity={0.8}
              >
                <Text style={styles.tagText}>
                  {item.tag}{' '}
                  <Text style={styles.tagCount}>· {item.count}</Text>
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Ranked Trending Posts */}
        <View style={styles.postsList}>
          {TRENDING_POSTS.map((post) => (
            <View key={post.id} style={styles.postCard}>
              {/* Rank Bar */}
              <View style={styles.rankBar}>
                <Text style={[styles.rankText, { color: post.rankColor }]}>
                  {post.rank}
                </Text>
                <Text style={styles.likesText}>{post.likes}</Text>
              </View>

              {/* Post Image */}
              <View style={styles.imageBox}>
                <Image
                  source={post.image}
                  style={styles.image}
                  resizeMode="cover"
                />
              </View>

              {/* Footer */}
              <View style={styles.cardFooter}>
                <TouchableOpacity
                  style={styles.authorRow}
                  onPress={onOpenProfile}
                  activeOpacity={0.75}
                >
                  <View style={styles.avatar}>
                    <Image
                      source={post.avatar}
                      style={styles.avatarImage}
                      resizeMode="cover"
                    />
                  </View>
                  <Text style={styles.authorName}>{post.author}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => onViewPost?.(post.id)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.viewPostText}>View post</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    ...typography.brandHeader,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.lg,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    color: colors.textPrimary,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tagPill: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  tagText: {
    ...typography.mono,
    color: colors.textPrimary,
  },
  tagCount: {
    color: colors.primary,
  },
  postsList: {
    gap: spacing.md,
  },
  postCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  rankBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rankText: {
    ...typography.mono,
  },
  likesText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  imageBox: {
    width: '100%',
    aspectRatio: 4 / 3,
    backgroundColor: '#F6ECE6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  authorName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  viewPostText: {
    ...typography.caption,
    color: colors.primary,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seeAllLink: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
});
