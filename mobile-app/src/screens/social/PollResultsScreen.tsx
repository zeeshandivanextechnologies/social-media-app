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
import { ArrowLeft, CheckCircle2, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

const POLL_OPTIONS = [
  {
    id: '1',
    label: 'Higashiyama & Yasaka',
    percent: '58%',
    votes: '(144)',
    width: '58%' as const,
    winner: true,
    barColor: '#0F766E',
  },
  {
    id: '2',
    label: 'Arashiyama Bamboo Trail',
    percent: '27%',
    votes: '(67)',
    width: '27%' as const,
    barColor: colors.primary,
  },
  {
    id: '3',
    label: 'Kamogawa Riverside',
    percent: '15%',
    votes: '(37)',
    width: '15%' as const,
    barColor: '#8B746E',
  },
];

const VOTERS = [
  {
    id: '1',
    name: 'Alex Rivera',
    choice: 'Higashiyama',
    avatar: require('../../../assets/user_01.jpg'),
  },
  {
    id: '2',
    name: 'Olivia Park',
    choice: 'Higashiyama',
    avatar: require('../../../assets/user_02.jpg'),
  },
];

interface PollResultsScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function PollResultsScreen({
  onBack,
  onOpenProfile,
  onToggleTheme,
}: PollResultsScreenProps) {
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
          <Text style={styles.headerTitle}>Poll Results</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Poll Card */}
        <View style={styles.pollCard}>
          <View style={styles.topRow}>
            <View style={styles.finalPill}>
              <Text style={styles.finalText}>Final Results</Text>
            </View>
            <Text style={styles.votesText}>248 votes</Text>
          </View>

          <Text style={styles.question}>
            Which neighborhood should we pick for next Saturday&apos;s photowalk?
          </Text>

          <View style={styles.optionsList}>
            {POLL_OPTIONS.map((opt) => (
              <View
                key={opt.id}
                style={[styles.optionBox, opt.winner && styles.optionBoxWinner]}
              >
                <View style={styles.optionHeader}>
                  <View style={styles.labelWrap}>
                    <Text style={styles.optionLabel}>{opt.label}</Text>
                    {opt.winner && (
                      <CheckCircle2
                        color="#0F766E"
                        size={14}
                        strokeWidth={2.2}
                      />
                    )}
                  </View>
                  <Text style={styles.optionStats}>
                    {opt.percent} {opt.votes}
                  </Text>
                </View>

                <View style={styles.track}>
                  <View
                    style={[
                      styles.fill,
                      { width: opt.width, backgroundColor: opt.barColor },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Voters */}
        <Text style={styles.sectionLabel}>Top Option Voters</Text>
        <View style={styles.votersList}>
          {VOTERS.map((voter) => (
            <TouchableOpacity
              key={voter.id}
              style={styles.voterCard}
              onPress={onOpenProfile}
              activeOpacity={0.75}
            >
              <Image
                source={voter.avatar}
                style={styles.avatar}
                resizeMode="cover"
              />
              <Text style={styles.voterName}>{voter.name}</Text>
              <Text style={styles.voterChoice}>{voter.choice}</Text>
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
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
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
    paddingTop: 18,
    paddingBottom: 32,
  },
  pollCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 22,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  finalPill: {
    backgroundColor: '#D9F5E3',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  finalText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#1E8449',
  },
  votesText: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  question: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    lineHeight: 21,
    marginBottom: 14,
  },
  optionsList: {
    gap: 10,
  },
  optionBox: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  optionBoxWinner: {
    backgroundColor: '#DCFBF5',
    borderColor: '#0F766E',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    gap: 8,
  },
  labelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  optionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  optionStats: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  track: {
    height: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(88, 65, 60, 0.12)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
  sectionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: 10,
  },
  votersList: {
    gap: 10,
  },
  voterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 999,
  },
  voterName: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  voterChoice: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
