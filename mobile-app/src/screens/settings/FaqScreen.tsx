import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Contrast,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface FaqScreenProps {
  onBack?: () => void;
  onAskSupport?: () => void;
}

const TABS = ['All', 'Account', 'Privacy', 'Payouts', 'Live'] as const;

interface FaqItem {
  id: string;
  category: (typeof TABS)[number];
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: '2fa',
    category: 'Account',
    question: 'How do I enable Two-Factor Authentication?',
    answer:
      'Go to Settings > Security > Two-Factor Authentication. You can pair an authenticator app or verify your phone number for SMS codes.',
  },
  {
    id: 'payouts',
    category: 'Payouts',
    question: 'When are creator earnings paid out?',
    answer:
      'Monthly payouts are sent on the 1st of every month once your balance meets the minimum threshold of $100.',
  },
  {
    id: 'appeal',
    category: 'Privacy',
    question: 'How can I appeal a content moderation decision?',
    answer:
      'Open Settings > Safety > Report History and select the removed post or comment to submit an appeal within 30 days.',
  },
  {
    id: 'archive',
    category: 'Account',
    question: 'Can I download an archive of my posts?',
    answer:
      'Yes. Go to Settings > Your Activity > Download Your Data to request a copy of your posts, reels, and account history.',
  },
  {
    id: 'live-audio',
    category: 'Live',
    question: 'Why is my live stream audio muted?',
    answer:
      'Check your microphone permission in device settings and make sure the mute toggle in Live Preview is turned off.',
  },
];

export default function FaqScreen({ onBack, onAskSupport }: FaqScreenProps) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All');
  const [expandedId, setExpandedId] = useState<string | null>('2fa');

  const filtered = useMemo(() => {
    if (activeTab === 'All') return FAQS;
    return FAQS.filter((item) => item.category === activeTab);
  }, [activeTab]);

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
          <Text style={styles.headerTitle}>FAQ</Text>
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
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsRow}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabPill, active && styles.tabPillActive]}
                activeOpacity={0.8}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[styles.tabText, active && styles.tabTextActive]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.list}>
          {filtered.map((item) => {
            const expanded = expandedId === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.card}
                activeOpacity={0.8}
                onPress={() => setExpandedId(expanded ? null : item.id)}
              >
                <View style={styles.questionRow}>
                  <Text style={styles.question}>{item.question}</Text>
                  {expanded ? (
                    <ChevronUp color={colors.textSecondary} size={18} />
                  ) : (
                    <ChevronDown color={colors.textSecondary} size={18} />
                  )}
                </View>

                {expanded && <Text style={styles.answer}>{item.answer}</Text>}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.supportCard}>
          <View style={styles.supportInfo}>
            <Text style={styles.supportTitle}>Still have questions?</Text>
            <Text style={styles.supportSubtitle}>
              Our team replies in under 2 hours.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.askBtn}
            activeOpacity={0.85}
            onPress={onAskSupport}
          >
            <Text style={styles.askText}>Ask Support</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    gap: 16,
    paddingBottom: 24,
  },
  tabsRow: {
    gap: 8,
    paddingRight: 16,
  },
  tabPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F4EBE7',
  },
  tabPillActive: {
    backgroundColor: '#98F5E1',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  tabTextActive: {
    color: '#0D5C54',
    fontWeight: '700',
  },
  list: {
    gap: 10,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 8,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  question: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  answer: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  supportInfo: {
    flex: 1,
    gap: 2,
  },
  supportTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  supportSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  askBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  askText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
