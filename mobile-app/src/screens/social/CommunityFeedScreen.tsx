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
  Bookmark,
  Contrast,
  Heart,
  MessageSquare,
  MoreHorizontal,
  Plus,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CHIPS = ['Latest', '#Timber', '#Daylight', 'Polls'] as const;

interface CommunityFeedScreenProps {
  onBack?: () => void;
  onCreatePost?: () => void;
  onOpenComments?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunityFeedScreen({
  onBack,
  onCreatePost,
  onOpenComments,
  onToggleTheme,
}: CommunityFeedScreenProps) {
  const [activeChip, setActiveChip] = useState<(typeof CHIPS)[number]>('Latest');
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
          <Text style={styles.headerTitle}>Community Feed</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.plusBtn}
            onPress={onCreatePost}
            activeOpacity={0.85}
            accessibilityLabel="Create post"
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
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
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
        </View>

        {/* Feed Cards */}
        <View style={styles.list}>
          {/* Post 1 */}
          <View style={styles.card}>
            <View style={styles.postHeader}>
              <Image
                source={require('../../../assets/user_03.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.authorCol}>
                <Text style={styles.authorName}>Daniel Vance</Text>
                <Text style={styles.postMeta}>45m ago · #Timber</Text>
              </View>
              <MoreHorizontal
                color={colors.textSecondary}
                size={18}
                strokeWidth={2}
              />
            </View>

            <Text style={styles.postBody}>
              Cedar louvers filtering the 7 AM eastern sun in a newly restored
              Kyoto machiya.
            </Text>

            <Image
              source={require('../../../assets/feed_01.png')}
              style={styles.postImage}
              resizeMode="cover"
            />

            <View style={styles.postFooter}>
              <TouchableOpacity
                style={styles.footerAction}
                onPress={() => toggleLike('1')}
                activeOpacity={0.7}
              >
                <Heart
                  color={
                    likedIds.includes('1')
                      ? colors.primary
                      : colors.textSecondary
                  }
                  size={15}
                  strokeWidth={2}
                  fill={likedIds.includes('1') ? colors.primary : 'transparent'}
                />
                <Text style={styles.footerText}>
                  {likedIds.includes('1') ? 95 : 94}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.footerAction}
                onPress={onOpenComments}
                activeOpacity={0.7}
              >
                <MessageSquare
                  color={colors.textSecondary}
                  size={15}
                  strokeWidth={2}
                />
                <Text style={styles.footerText}>18</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.footerAction}
                onPress={() => toggleSave('1')}
                activeOpacity={0.7}
              >
                <Bookmark
                  color={
                    savedIds.includes('1')
                      ? colors.primary
                      : colors.textSecondary
                  }
                  size={15}
                  strokeWidth={2}
                  fill={savedIds.includes('1') ? colors.primary : 'transparent'}
                />
                <Text style={styles.footerText}>
                  {savedIds.includes('1') ? 'Saved' : 'Save'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Post 2 */}
          <View style={styles.card}>
            <View style={styles.postHeader}>
              <Image
                source={require('../../../assets/user_02.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.authorCol}>
                <Text style={styles.authorName}>Olivia Park</Text>
                <Text style={styles.postMeta}>3h ago · #Daylight</Text>
              </View>
              <MoreHorizontal
                color={colors.textSecondary}
                size={18}
                strokeWidth={2}
              />
            </View>

            <Text style={styles.postBody}>
              Warm limestone vs. brushed plaster for north-facing living rooms —
              which ages better?
            </Text>

            <View style={styles.postFooter}>
              <TouchableOpacity
                style={styles.footerAction}
                onPress={() => toggleLike('2')}
                activeOpacity={0.7}
              >
                <Heart
                  color={
                    likedIds.includes('2')
                      ? colors.primary
                      : colors.textSecondary
                  }
                  size={15}
                  strokeWidth={2}
                  fill={likedIds.includes('2') ? colors.primary : 'transparent'}
                />
                <Text style={styles.footerText}>
                  {likedIds.includes('2') ? 63 : 62}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.footerAction}
                onPress={onOpenComments}
                activeOpacity={0.7}
              >
                <MessageSquare
                  color={colors.textSecondary}
                  size={15}
                  strokeWidth={2}
                />
                <Text style={styles.footerText}>41</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.footerAction}
                onPress={() => toggleSave('2')}
                activeOpacity={0.7}
              >
                <Bookmark
                  color={
                    savedIds.includes('2')
                      ? colors.primary
                      : colors.textSecondary
                  }
                  size={15}
                  strokeWidth={2}
                  fill={savedIds.includes('2') ? colors.primary : 'transparent'}
                />
                <Text style={styles.footerText}>
                  {savedIds.includes('2') ? 'Saved' : 'Save'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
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
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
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
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 999,
  },
  authorCol: {
    flex: 1,
  },
  authorName: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  postMeta: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  postBody: {
    fontSize: 12.5,
    color: colors.textPrimary,
    lineHeight: 18,
    marginBottom: 10,
  },
  postImage: {
    width: '100%',
    height: 158,
    borderRadius: 12,
    marginBottom: 10,
  },
  postFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(224, 191, 185, 0.5)',
  },
  footerAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 2,
  },
  footerText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
