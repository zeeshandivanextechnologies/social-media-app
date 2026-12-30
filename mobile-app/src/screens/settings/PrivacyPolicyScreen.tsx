import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface PrivacyPolicyScreenProps {
  onBack?: () => void;
}

const SECTIONS = [
  {
    id: '1',
    title: '1. Information You Provide',
    body: 'Profile details, posts, messages, and payment info for creator payouts or subscriptions.',
  },
  {
    id: '2',
    title: '2. Device & Security Logs',
    body: 'IP address, device model, and login timestamps used strictly for fraud prevention and login alerts.',
  },
  {
    id: '3',
    title: '3. Your Privacy Rights',
    body: 'You can download a copy of your data, restrict personalized ads, or permanently delete your account anytime in Settings.',
  },
];

export default function PrivacyPolicyScreen({
  onBack,
}: PrivacyPolicyScreenProps) {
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
          <Text style={styles.headerTitle}>Privacy Policy</Text>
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
        <View style={styles.heroCard}>
          <Text style={styles.updatedText}>Last Updated: Dec 15, 2026</Text>
          <Text style={styles.heroTitle}>How Kanso Handles Your Data</Text>
          <Text style={styles.heroBody}>
            We collect only what is needed to run your feed, keep your account
            safe, and power features you choose to use.
          </Text>
        </View>

        <View style={styles.sectionsCard}>
          {SECTIONS.map((sec) => (
            <View key={sec.id} style={styles.sectionItem}>
              <Text style={styles.sectionTitle}>{sec.title}</Text>
              <Text style={styles.sectionBody}>{sec.body}</Text>
            </View>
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
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 6,
  },
  updatedText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  heroBody: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  sectionsCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 18,
  },
  sectionItem: {
    gap: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sectionBody: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
});
