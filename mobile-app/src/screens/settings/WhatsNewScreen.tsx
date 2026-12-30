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
import {
  ArrowLeft,
  Contrast,
  PlaySquare,
  ShieldCheck,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface WhatsNewScreenProps {
  onBack?: () => void;
}

export default function WhatsNewScreen({ onBack }: WhatsNewScreenProps) {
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
          <Text style={styles.headerTitle}>What&apos;s New</Text>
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
        <View style={styles.releaseCard}>
          <View style={styles.cardTop}>
            <View style={styles.versionPill}>
              <Text style={styles.versionPillText}>v4.12.0</Text>
            </View>
            <Text style={styles.dateText}>Dec 26, 2026</Text>
          </View>

          <Text style={styles.releaseTitle}>
            Live Replays &amp; Privacy Checkup
          </Text>

          <View style={styles.featuresList}>
            <View style={styles.featureRow}>
              <PlaySquare color={colors.primary} size={19} />
              <View style={styles.featureInfo}>
                <Text style={styles.featureTitle}>Chaptered Live Replays</Text>
                <Text style={styles.featureSubtitle}>
                  Jump directly to highlights and Q&amp;A moments in saved
                  streams.
                </Text>
              </View>
            </View>

            <View style={styles.featureRow}>
              <ShieldCheck color="#0D5C54" size={19} />
              <View style={styles.featureInfo}>
                <Text style={styles.featureTitle}>Guided Privacy Checkup</Text>
                <Text style={styles.featureSubtitle}>
                  Review tags, mentions, and login alerts in one flow.
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.oldCard}>
          <View style={styles.cardTop}>
            <Text style={styles.oldVersion}>v4.11.2</Text>
            <Text style={styles.dateText}>Dec 10, 2026</Text>
          </View>

          <Text style={styles.releaseTitle}>
            Creator Payouts &amp; Community Polls
          </Text>
          <Text style={styles.oldBody}>
            Added instant payout tracking, community event reminders, and
            multi-option polls.
          </Text>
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
  releaseCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  oldCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 8,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  versionPill: {
    backgroundColor: '#98F5E1',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  versionPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0D5C54',
    fontVariant: ['tabular-nums'],
  },
  oldVersion: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  dateText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  releaseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  featuresList: {
    gap: 12,
    marginTop: 2,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  featureInfo: {
    flex: 1,
    gap: 2,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  featureSubtitle: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  oldBody: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
});
