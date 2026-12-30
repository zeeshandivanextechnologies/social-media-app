import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast, Plus } from 'lucide-react-native';
import { colors } from '../../theme';

const TIERS = [
  {
    id: 'tier1',
    badge: 'Tier 1 · Active',
    badgeBg: '#9BF0E1',
    badgeColor: '#0F5C52',
    name: 'Supporter',
    price: '$4.99',
    perks: ['Subscriber badge on comments', 'Behind-the-scenes stories'],
    subscribers: '98 subscribers',
    featured: false,
  },
  {
    id: 'tier2',
    badge: 'Tier 2 · Popular',
    badgeBg: '#E0F2FE',
    badgeColor: '#0369A1',
    name: 'Studio Insider',
    price: '$14.99',
    perks: [
      'All Supporter perks',
      'Monthly RAW preset & lighting pack',
      'Private Q&A live streams',
    ],
    subscribers: '44 subscribers',
    featured: true,
  },
];

interface SubscriptionPlansScreenProps {
  onBack?: () => void;
  onAddTier?: () => void;
  onEditTier?: () => void;
  onOpenSubscribers?: () => void;
  onToggleTheme?: () => void;
}

export default function SubscriptionPlansScreen({
  onBack,
  onAddTier,
  onEditTier,
  onOpenSubscribers,
  onToggleTheme,
}: SubscriptionPlansScreenProps) {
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
          <Text style={styles.headerTitle}>Subscription Plans</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.plusBtn}
            onPress={onAddTier}
            activeOpacity={0.85}
            accessibilityLabel="Add tier"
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
        <View style={styles.list}>
          {TIERS.map((tier) => (
            <View
              key={tier.id}
              style={[styles.card, tier.featured && styles.cardFeatured]}
            >
              <View style={styles.cardTop}>
                <View style={styles.leftCol}>
                  <View
                    style={[
                      styles.tierBadge,
                      { backgroundColor: tier.badgeBg },
                    ]}
                  >
                    <Text
                      style={[styles.tierBadgeText, { color: tier.badgeColor }]}
                    >
                      {tier.badge}
                    </Text>
                  </View>
                  <Text style={styles.tierName}>{tier.name}</Text>
                </View>

                <Text style={styles.price}>
                  {tier.price}
                  <Text style={styles.pricePeriod}>/mo</Text>
                </Text>
              </View>

              <View style={styles.perksList}>
                {tier.perks.map((perk) => (
                  <View key={perk} style={styles.perkRow}>
                    <Check color="#1E8449" size={14} strokeWidth={2.6} />
                    <Text style={styles.perkText}>{perk}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.cardFooter}>
                <TouchableOpacity onPress={onOpenSubscribers} activeOpacity={0.7}>
                  <Text style={styles.subCount}>{tier.subscribers}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onEditTier} activeOpacity={0.7}>
                  <Text style={styles.editText}>Edit Tier</Text>
                </TouchableOpacity>
              </View>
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
    paddingTop: 18,
    paddingBottom: 32,
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  cardFeatured: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  leftCol: {
    gap: 6,
  },
  tierBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  tierBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  tierName: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  pricePeriod: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  perksList: {
    gap: 7,
    marginBottom: 14,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  perkText: {
    fontSize: 12.5,
    color: colors.textSecondary,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  subCount: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  editText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
});
