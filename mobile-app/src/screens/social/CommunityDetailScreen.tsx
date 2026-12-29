import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  BadgeCheck,
  Contrast,
  Gavel,
  Heart,
  MessageSquare,
  Pin,
  Share2,
  SlidersHorizontal,
  SquarePen,
  UserPlus,
} from 'lucide-react-native';
import { colors } from '../../theme';

type TabKey = 'posts' | 'events' | 'members' | 'about';

interface CommunityDetailScreenProps {
  onBack?: () => void;
  onPost?: () => void;
  onInvite?: () => void;
  onOpenRules?: () => void;
  onOpenMembers?: () => void;
  onOpenEvents?: () => void;
  onOpenAdmin?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunityDetailScreen({
  onBack,
  onPost,
  onInvite,
  onOpenRules,
  onOpenMembers,
  onOpenEvents,
  onOpenAdmin,
  onToggleTheme,
}: CommunityDetailScreenProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('posts');
  const [liked, setLiked] = useState(false);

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
          <Text style={styles.headerTitle} numberOfLines={1}>
            Minimal Architecture
          </Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenAdmin}
            activeOpacity={0.7}
            accessibilityLabel="Community settings"
          >
            <SlidersHorizontal
              color={colors.textPrimary}
              size={18}
              strokeWidth={1.85}
            />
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
        {/* Banner */}
        <ImageBackground
          source={require('../../../assets/feed_02.png')}
          style={styles.banner}
          resizeMode="cover"
        >
          <View style={styles.publicPill}>
            <Text style={styles.publicText}>Public Community</Text>
          </View>
        </ImageBackground>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.titleRow}>
            <View style={styles.nameWrap}>
              <Text style={styles.title}>Minimal Architecture</Text>
              <BadgeCheck color="#0F766E" size={16} strokeWidth={2.2} />
            </View>
            <View style={styles.joinedPill}>
              <Text style={styles.joinedText}>Joined</Text>
            </View>
          </View>

          <Text style={styles.meta}>14,280 members · 420 posts/mo</Text>
          <Text style={styles.description}>
            A calm space for spatial design, warm timber interiors, natural
            light studies, and architectural critiques.
          </Text>

          {/* Actions Row */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.postBtn}
              onPress={onPost}
              activeOpacity={0.85}
            >
              <SquarePen color="#FFFFFF" size={14} strokeWidth={2.2} />
              <Text style={styles.postBtnText}>Post</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={onInvite}
              activeOpacity={0.8}
            >
              <UserPlus color={colors.textPrimary} size={14} strokeWidth={2} />
              <Text style={styles.secondaryBtnText}>Invite</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={onOpenRules}
              activeOpacity={0.8}
            >
              <Gavel color={colors.textPrimary} size={14} strokeWidth={2} />
              <Text style={styles.secondaryBtnText}>Rules</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsBar}>
          {[
            { id: 'posts' as TabKey, label: 'Posts' },
            { id: 'events' as TabKey, label: 'Events' },
            { id: 'members' as TabKey, label: 'Members' },
            { id: 'about' as TabKey, label: 'About' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                style={[styles.tabItem, isActive && styles.tabItemActive]}
                onPress={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'members') onOpenMembers?.();
                  if (tab.id === 'events') onOpenEvents?.();
                }}
                activeOpacity={0.75}
              >
                <Text
                  style={[styles.tabText, isActive && styles.tabTextActive]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Pinned Post Card */}
        <View style={styles.feedWrap}>
          <View style={styles.postCard}>
            <View style={styles.postHeader}>
              <Image
                source={require('../../../assets/user_04.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.authorCol}>
                <View style={styles.authorRow}>
                  <Text style={styles.authorName}>Sophia Chen</Text>
                  <View style={styles.adminBadge}>
                    <Text style={styles.adminText}>Admin</Text>
                  </View>
                </View>
                <Text style={styles.postMeta}>Pinned · 2h ago</Text>
              </View>
              <Pin color={colors.primary} size={16} strokeWidth={2} />
            </View>

            <Text style={styles.postBody}>
              Welcome to October&apos;s daylight study challenge! Share your
              favorite morning shadow shots using #KansoLight.
            </Text>

            <Image
              source={require('../../../assets/feed_02.png')}
              style={styles.postImage}
              resizeMode="cover"
            />

            <View style={styles.postFooter}>
              <TouchableOpacity
                style={styles.footerAction}
                onPress={() => setLiked((p) => !p)}
                activeOpacity={0.7}
              >
                <Heart
                  color={liked ? colors.primary : colors.textSecondary}
                  size={15}
                  strokeWidth={2}
                  fill={liked ? colors.primary : 'transparent'}
                />
                <Text style={styles.footerText}>{liked ? 185 : 184}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.footerAction} activeOpacity={0.7}>
                <MessageSquare
                  color={colors.textSecondary}
                  size={15}
                  strokeWidth={2}
                />
                <Text style={styles.footerText}>32</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.footerAction} activeOpacity={0.7}>
                <Share2
                  color={colors.textSecondary}
                  size={15}
                  strokeWidth={2}
                />
                <Text style={styles.footerText}>Share</Text>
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
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    flexShrink: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  banner: {
    height: 152,
    width: '100%',
    justifyContent: 'flex-end',
    padding: 12,
  },
  publicPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(18, 14, 12, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  publicText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  infoSection: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
    gap: 8,
  },
  nameWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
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
  meta: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  description: {
    fontSize: 12.5,
    color: colors.textPrimary,
    lineHeight: 18,
    marginBottom: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  postBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: 999,
  },
  postBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    borderRadius: 999,
  },
  secondaryBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  tabsBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  feedWrap: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  postCard: {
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
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  authorName: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  adminBadge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: 999,
  },
  adminText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0369A1',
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
    paddingTop: 6,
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
