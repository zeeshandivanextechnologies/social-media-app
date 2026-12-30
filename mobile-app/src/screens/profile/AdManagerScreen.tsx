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
import { ArrowLeft, Contrast, Plus } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface AdManagerScreenProps {
  onBack?: () => void;
  onCreateAd?: () => void;
  onSelectCampaign?: (campaignId: string) => void;
}

interface AdCampaign {
  id: string;
  title: string;
  meta: string;
  status: 'Active' | 'Completed';
  thumbnail: any;
}

const AD_CAMPAIGNS: AdCampaign[] = [
  {
    id: 'kyoto-presets',
    title: 'Kyoto Preset Pack',
    meta: '$45 / $60 spent \u00B7 22.4K reach',
    status: 'Active',
    thumbnail: require('../../../assets/feed_01.png'),
  },
  {
    id: 'studio-tour',
    title: 'Studio Tour Reel',
    meta: '$75 / $75 spent \u00B7 26.2K reach',
    status: 'Completed',
    thumbnail: require('../../../assets/feed_02.png'),
  },
];

export default function AdManagerScreen({
  onBack,
  onCreateAd,
  onSelectCampaign,
}: AdManagerScreenProps) {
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
          <Text style={styles.headerTitle}>Ad Manager</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={onCreateAd}
            activeOpacity={0.8}
            accessibilityLabel="Create ad"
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
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Active Spend</Text>
            <Text style={styles.statValue}>$120.00</Text>
            <Text style={styles.statMetaUrgent}>2 running</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Impressions</Text>
            <Text style={styles.statValue}>48.6K</Text>
            <Text style={styles.statMetaPositive}>2.9% CTR</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Campaigns</Text>

          <View style={styles.list}>
            {AD_CAMPAIGNS.map((item) => {
              const isActive = item.status === 'Active';
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.card}
                  activeOpacity={0.8}
                  onPress={() => onSelectCampaign?.(item.id)}
                >
                  <Image
                    source={item.thumbnail}
                    style={styles.thumbnail}
                    resizeMode="cover"
                  />

                  <View style={styles.cardInfo}>
                    <View style={styles.cardTopRow}>
                      <Text style={styles.campaignTitle} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <View
                        style={[
                          styles.statusBadge,
                          isActive ? styles.activeBadge : styles.completedBadge,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            isActive
                              ? styles.activeText
                              : styles.completedText,
                          ]}
                        >
                          {item.status}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.campaignMeta}>{item.meta}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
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
    gap: 20,
    paddingBottom: 32,
  },
  statsRow: {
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
  statMetaUrgent: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  statMetaPositive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#166534',
    fontVariant: ['tabular-nums'],
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  list: {
    gap: 12,
  },
  card: {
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
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.card,
  },
  cardInfo: {
    flex: 1,
    gap: 4,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  campaignTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  activeBadge: {
    backgroundColor: '#DCFCE7',
  },
  completedBadge: {
    backgroundColor: '#F4EBE7',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  activeText: {
    color: '#166534',
  },
  completedText: {
    color: colors.textPrimary,
  },
  campaignMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
});
