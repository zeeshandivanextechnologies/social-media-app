import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowLeft,
  Banknote,
  Bug,
  ChevronRight,
  Contrast,
  HelpCircle,
  PlaySquare,
  Search,
  ShieldCheck,
  Ticket,
  UserCog,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface HelpCenterScreenProps {
  onBack?: () => void;
  onContactUs?: () => void;
  onOpenFaq?: () => void;
  onOpenTickets?: () => void;
  onReportProblem?: () => void;
  onOpenTagPrivacy?: () => void;
}

const TOPICS = [
  {
    id: 'account',
    title: 'Account & Login',
    subtitle: '2FA, password, recovery',
    color: colors.primary,
    Icon: UserCog,
  },
  {
    id: 'privacy',
    title: 'Privacy & Safety',
    subtitle: 'Blocking, tags, reports',
    color: '#0D5C54',
    Icon: ShieldCheck,
  },
  {
    id: 'payouts',
    title: 'Creator Payouts',
    subtitle: 'Wallet, bank, earnings',
    color: '#1D4E89',
    Icon: Banknote,
  },
  {
    id: 'live',
    title: 'Live & Reels',
    subtitle: 'Audio, upload, gifts',
    color: colors.primary,
    Icon: PlaySquare,
  },
];

const ARTICLES = [
  {
    id: 'a1',
    title: 'How to recover a locked account',
    meta: '3 min read \u00B7 Account',
  },
  {
    id: 'a2',
    title: 'Understanding creator payout schedules',
    meta: '4 min read \u00B7 Monetization',
  },
  {
    id: 'a3',
    title: 'Managing who can tag or mention you',
    meta: '2 min read \u00B7 Privacy',
  },
];

export default function HelpCenterScreen({
  onBack,
  onContactUs,
  onOpenFaq,
  onOpenTickets,
  onReportProblem,
  onOpenTagPrivacy,
}: HelpCenterScreenProps) {
  const [query, setQuery] = useState('');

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
          <Text style={styles.headerTitle}>Help Center</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchBox}>
          <Search color={colors.textSecondary} size={18} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search help articles, topics..."
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <View style={styles.supportBanner}>
          <View style={styles.bannerInfo}>
            <Text style={styles.bannerTitle}>Need direct help?</Text>
            <Text style={styles.bannerSubtitle}>
              Chat with our support team or view your active tickets.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.contactBtn}
            activeOpacity={0.85}
            onPress={onContactUs}
          >
            <Text style={styles.contactText}>Contact Us</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Browse Topics</Text>
          <View style={styles.topicsGrid}>
            {TOPICS.map((topic) => {
              const Icon = topic.Icon;
              return (
                <TouchableOpacity
                  key={topic.id}
                  style={styles.topicCard}
                  activeOpacity={0.75}
                >
                  <Icon color={topic.color} size={20} />
                  <Text style={styles.topicTitle}>{topic.title}</Text>
                  <Text style={styles.topicSubtitle}>{topic.subtitle}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Articles</Text>
          <View style={styles.groupCard}>
            {ARTICLES.map((art, idx) => (
              <TouchableOpacity
                key={art.id}
                style={[styles.articleRow, idx > 0 && styles.rowDivider]}
                activeOpacity={0.75}
                onPress={art.id === 'a3' ? onOpenTagPrivacy : undefined}
              >
                <View style={styles.articleInfo}>
                  <Text style={styles.articleTitle}>{art.title}</Text>
                  <Text style={styles.articleMeta}>{art.meta}</Text>
                </View>
                <ChevronRight color={colors.textSecondary} size={18} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support Resources</Text>
          <View style={styles.groupCard}>
            <TouchableOpacity
              style={styles.resourceRow}
              activeOpacity={0.75}
              onPress={onOpenFaq}
            >
              <HelpCircle color={colors.textPrimary} size={19} />
              <Text style={styles.resourceTitle}>
                Frequently Asked Questions
              </Text>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.resourceRow, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={onOpenTickets}
            >
              <Ticket color={colors.textPrimary} size={19} />
              <Text style={styles.resourceTitle}>My Support Tickets</Text>
              <View style={styles.openBadge}>
                <Text style={styles.openText}>2 Open</Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.resourceRow, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={onReportProblem}
            >
              <Bug color={colors.textPrimary} size={19} />
              <Text style={styles.resourceTitle}>
                Report a Technical Problem
              </Text>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>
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
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 32,
    height: 32,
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
    gap: 18,
    paddingBottom: 32,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  supportBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: '#98F5E1',
    borderRadius: radius.lg,
    padding: 16,
  },
  bannerInfo: {
    flex: 1,
    gap: 2,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0D5C54',
  },
  bannerSubtitle: {
    fontSize: 12,
    lineHeight: 17,
    color: '#0D5C54',
  },
  contactBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  contactText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  topicsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  topicCard: {
    width: '48.5%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 4,
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 4,
  },
  topicSubtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  articleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 10,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  articleInfo: {
    flex: 1,
    gap: 2,
  },
  articleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  articleMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  resourceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  resourceTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  openBadge: {
    backgroundColor: '#E1F0FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  openText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4E89',
  },
});
