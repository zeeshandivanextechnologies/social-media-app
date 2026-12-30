import React, { useState } from 'react';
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

interface PartnershipRequestsScreenProps {
  onBack?: () => void;
  onAccept?: (requestId: string) => void;
  onDecline?: (requestId: string) => void;
}

interface PartnershipRequest {
  id: string;
  brand: string;
  badge: string;
  badgeType: 'expiring' | 'new';
  offer: string;
  description: string;
}

const REQUESTS: PartnershipRequest[] = [
  {
    id: 'aesop',
    brand: 'Aesop Kyoto',
    badge: 'Expires 3d',
    badgeType: 'expiring',
    offer: 'Offer: $1,500 \u00B7 Paid Partnership',
    description:
      'Looking for 1 architectural store tour Reel + 2 Story frames featuring our winter collection.',
  },
  {
    id: 'peak-design',
    brand: 'Peak Design',
    badge: 'New',
    badgeType: 'new',
    offer: 'Offer: $950 + Gear \u00B7 Gifted + Paid',
    description:
      'Everyday Carry 20L backpack field test during your morning photo walk.',
  },
];

export default function PartnershipRequestsScreen({
  onBack,
  onAccept,
  onDecline,
}: PartnershipRequestsScreenProps) {
  const [handled, setHandled] = useState<Record<string, 'accepted' | 'declined'>>({});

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
          <Text style={styles.headerTitle}>Partnership Requests</Text>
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
        <Text style={styles.countText}>3 pending sponsorship invites</Text>

        <View style={styles.list}>
          {REQUESTS.map((item) => {
            const state = handled[item.id];
            const isExpiring = item.badgeType === 'expiring';

            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <View style={styles.cardHeaderLeft}>
                    <Text style={styles.brandName}>{item.brand}</Text>
                    <Text style={styles.offerText}>{item.offer}</Text>
                  </View>

                  <View
                    style={[
                      styles.badge,
                      isExpiring ? styles.expiringBadge : styles.newBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        isExpiring ? styles.expiringText : styles.newText,
                      ]}
                    >
                      {item.badge}
                    </Text>
                  </View>
                </View>

                <Text style={styles.description}>{item.description}</Text>

                {state ? (
                  <View
                    style={[
                      styles.statusPill,
                      state === 'accepted'
                        ? styles.acceptedPill
                        : styles.declinedPill,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusPillText,
                        state === 'accepted'
                          ? styles.acceptedText
                          : styles.declinedText,
                      ]}
                    >
                      {state === 'accepted' ? 'Offer Accepted' : 'Declined'}
                    </Text>
                  </View>
                ) : (
                  <View style={styles.actionsRow}>
                    <TouchableOpacity
                      style={styles.declineBtn}
                      activeOpacity={0.8}
                      onPress={() => {
                        setHandled((prev) => ({ ...prev, [item.id]: 'declined' }));
                        onDecline?.(item.id);
                      }}
                    >
                      <Text style={styles.declineText}>Decline</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.acceptBtn}
                      activeOpacity={0.85}
                      onPress={() => {
                        setHandled((prev) => ({ ...prev, [item.id]: 'accepted' }));
                        onAccept?.(item.id);
                      }}
                    >
                      <Text style={styles.acceptText}>Accept Offer</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}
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
    gap: 14,
    paddingBottom: 32,
  },
  countText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardHeaderLeft: {
    flex: 1,
    gap: 2,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  offerText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  expiringBadge: {
    backgroundColor: '#FEF3C7',
  },
  newBadge: {
    backgroundColor: '#E1F0FF',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  expiringText: {
    color: '#92400E',
  },
  newText: {
    color: '#1D4E89',
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  declineBtn: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  acceptBtn: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statusPill: {
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptedPill: {
    backgroundColor: '#DCFCE7',
  },
  declinedPill: {
    backgroundColor: '#F4EBE7',
  },
  statusPillText: {
    fontSize: 13,
    fontWeight: '700',
  },
  acceptedText: {
    color: '#166534',
  },
  declinedText: {
    color: colors.textSecondary,
  },
});
