import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Award, Contrast, Lock, Plus } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface ExclusiveContentScreenProps {
  onBack?: () => void;
  onAddContent?: () => void;
  onOpenPost?: (postId: string) => void;
}

const EXCLUSIVE_POSTS = [
  {
    id: 'raw-presets',
    tier: 'Studio Insider',
    title: 'November RAW Presets & Lighting Notes',
    meta: '42 views \u00B7 18 comments',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: 'kyoto-sunrise',
    tier: 'All Tiers',
    title: 'Secret Kyoto Sunrise Spots (GPS Map)',
    meta: '118 views \u00B7 31 comments',
    image: require('../../../assets/feed_01.png'),
  },
];

export default function ExclusiveContentScreen({
  onBack,
  onAddContent,
  onOpenPost,
}: ExclusiveContentScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Exclusive Content</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={onAddContent}
            activeOpacity={0.8}
            accessibilityLabel="Add exclusive content"
          >
            <Plus color="#FFFFFF" size={20} strokeWidth={2.5} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.banner}>
          <Award color="#0D5C54" size={18} />
          <Text style={styles.bannerText}>
            Posts here are visible only to active subscribers.
          </Text>
        </View>

        <View style={styles.list}>
          {EXCLUSIVE_POSTS.map((post) => (
            <TouchableOpacity
              key={post.id}
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => onOpenPost?.(post.id)}
            >
              <View style={styles.imageWrap}>
                <Image
                  source={post.image}
                  style={styles.image}
                  resizeMode="cover"
                />
                <View style={styles.lockBadge}>
                  <Lock color="#FFFFFF" size={12} />
                  <Text style={styles.lockBadgeText}>{post.tier}</Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{post.title}</Text>
                <Text style={styles.cardMeta}>{post.meta}</Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EBDAD4',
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
    gap: 10,
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 32,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#98F5E1',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 999,
  },
  bannerText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#0D5C54',
  },
  list: {
    gap: 16,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  imageWrap: {
    position: 'relative',
    width: '100%',
    height: 176,
    backgroundColor: colors.card,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  lockBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  lockBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  cardBody: {
    padding: 14,
    gap: 4,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
});
