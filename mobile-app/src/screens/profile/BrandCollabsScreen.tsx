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
import { ArrowLeft, Check, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface BrandCollabsScreenProps {
  onBack?: () => void;
  onSelectCampaign?: (campaignId: string) => void;
}

interface CampaignItem {
  id: string;
  brand: string;
  status: 'In Progress' | 'Review';
  deliverables: string;
  dateLabel: string;
  isUrgent?: boolean;
  amount: string;
}

const CAMPAIGNS: CampaignItem[] = [
  {
    id: 'leica',
    brand: 'Leica Studio Japan',
    status: 'In Progress',
    deliverables: 'Deliverables: 1 Reel + 3 Story frames',
    dateLabel: 'Due Nov 22',
    isUrgent: true,
    amount: '$1,200',
  },
  {
    id: 'kinto',
    brand: 'Kinto Ceramic Roasters',
    status: 'Review',
    deliverables: 'Deliverables: 2 Carousel posts',
    dateLabel: 'Submitted Nov 10',
    isUrgent: false,
    amount: '$750',
  },
];

export default function BrandCollabsScreen({
  onBack,
  onSelectCampaign,
}: BrandCollabsScreenProps) {
  const [openForPartnerships, setOpenForPartnerships] = useState(true);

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
          <Text style={styles.headerTitle}>Brand Collabs</Text>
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
        <TouchableOpacity
          style={styles.toggleCard}
          activeOpacity={0.8}
          onPress={() => setOpenForPartnerships((prev) => !prev)}
        >
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleTitle}>Open for Brand Partnerships</Text>
            <Text style={styles.toggleSubtitle}>
              Visible to verified sponsors
            </Text>
          </View>

          <View
            style={[
              styles.checkbox,
              openForPartnerships && styles.checkboxChecked,
            ]}
          >
            {openForPartnerships && (
              <Check color="#FFFFFF" size={14} strokeWidth={3} />
            )}
          </View>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Campaigns</Text>

          <View style={styles.list}>
            {CAMPAIGNS.map((item) => {
              const isInProgress = item.status === 'In Progress';
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.card}
                  activeOpacity={0.8}
                  onPress={() => onSelectCampaign?.(item.id)}
                >
                  <View style={styles.cardTop}>
                    <Text style={styles.brandName}>{item.brand}</Text>
                    <View
                      style={[
                        styles.statusBadge,
                        isInProgress ? styles.progressBadge : styles.reviewBadge,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          isInProgress ? styles.progressText : styles.reviewText,
                        ]}
                      >
                        {item.status}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.deliverables}>{item.deliverables}</Text>

                  <View style={styles.cardBottom}>
                    <Text
                      style={[
                        styles.dateLabel,
                        item.isUrgent && styles.dateUrgent,
                      ]}
                    >
                      {item.dateLabel}
                    </Text>
                    <Text style={styles.amount}>{item.amount}</Text>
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
    gap: 20,
    paddingBottom: 32,
  },
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  toggleInfo: {
    flex: 1,
    gap: 2,
  },
  toggleTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  toggleSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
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
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 6,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  brandName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  progressBadge: {
    backgroundColor: '#DCFCE7',
  },
  reviewBadge: {
    backgroundColor: '#E1F0FF',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  progressText: {
    color: '#166534',
  },
  reviewText: {
    color: '#1D4E89',
  },
  deliverables: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  dateLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  dateUrgent: {
    color: colors.primary,
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
});
