import React, { useState } from 'react';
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
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface CampaignResultsScreenProps {
  onBack?: () => void;
  onBoostAgain?: () => void;
}

export default function CampaignResultsScreen({
  onBack,
  onBoostAgain,
}: CampaignResultsScreenProps) {
  const [paused, setPaused] = useState(false);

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
          <Text style={styles.headerTitle}>Campaign Results</Text>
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
        <View style={styles.campaignCard}>
          <Image
            source={require('../../../assets/feed_01.png')}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          <View style={styles.campaignInfo}>
            <Text style={styles.campaignTitle}>Kyoto Preset Pack</Text>
            <Text style={styles.campaignMeta}>
              Day 3 of 4 {'\u00B7'} $45 spent
            </Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              paused ? styles.pausedBadge : styles.activeBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                paused ? styles.pausedText : styles.activeText,
              ]}
            >
              {paused ? 'Paused' : 'Active'}
            </Text>
          </View>
        </View>

        <View style={styles.grid}>
          <View style={styles.statRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Impressions</Text>
              <Text style={styles.statValue}>22,410</Text>
              <Text style={styles.statPositive}>CPM $2.01</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Profile Visits</Text>
              <Text style={styles.statValue}>894</Text>
              <Text style={styles.statPositive}>$0.05 / visit</Text>
            </View>
          </View>

          <View style={styles.statRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>New Followers</Text>
              <Text style={styles.statValue}>+186</Text>
              <Text style={styles.statMeta}>20.8% conv.</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Post Saves</Text>
              <Text style={styles.statValue}>612</Text>
              <Text style={styles.statMeta}>Organic + Paid</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.pauseBtn}
            activeOpacity={0.8}
            onPress={() => setPaused((prev) => !prev)}
          >
            <Text style={styles.pauseText}>
              {paused ? 'Resume Ad' : 'Pause Ad'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.boostBtn}
            activeOpacity={0.85}
            onPress={onBoostAgain}
          >
            <Text style={styles.boostText}>Boost Again</Text>
          </TouchableOpacity>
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
  campaignCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  thumbnail: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.card,
  },
  campaignInfo: {
    flex: 1,
    gap: 2,
  },
  campaignTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  campaignMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  activeBadge: {
    backgroundColor: '#DCFCE7',
  },
  pausedBadge: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  activeText: {
    color: '#166534',
  },
  pausedText: {
    color: '#92400E',
  },
  grid: {
    gap: 12,
  },
  statRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  statPositive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#166534',
    fontVariant: ['tabular-nums'],
  },
  statMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  pauseBtn: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  boostBtn: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boostText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
