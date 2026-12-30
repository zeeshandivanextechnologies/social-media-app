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
  ChevronRight,
  Contrast,
  Headphones,
  Mail,
  MessageSquareText,
  ShieldAlert,
  Ticket,
  Wallet,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface ContactSupportScreenProps {
  onBack?: () => void;
  onSubmitTicket?: () => void;
  onOpenSecurity?: () => void;
  onOpenPayouts?: () => void;
}

export default function ContactSupportScreen({
  onBack,
  onSubmitTicket,
  onOpenSecurity,
  onOpenPayouts,
}: ContactSupportScreenProps) {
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
          <Text style={styles.headerTitle}>Contact Support</Text>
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
        <View style={styles.onlineBanner}>
          <Headphones color="#166534" size={20} />
          <View style={styles.bannerInfo}>
            <Text style={styles.bannerTitle}>Support Team Online</Text>
            <Text style={styles.bannerSubtitle}>
              Average wait time: under 5 minutes
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose a Channel</Text>

          <View style={styles.list}>
            <TouchableOpacity
              style={styles.channelCard}
              activeOpacity={0.75}
              onPress={onSubmitTicket}
            >
              <View style={[styles.iconCircle, styles.mintCircle]}>
                <MessageSquareText color="#0D5C54" size={20} />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>Live Support Chat</Text>
                <Text style={styles.cardSubtitle}>
                  Instant messaging with a specialist
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.channelCard}
              activeOpacity={0.75}
              onPress={onSubmitTicket}
            >
              <View style={styles.iconCircle}>
                <Ticket color={colors.textPrimary} size={20} />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>Submit a Support Ticket</Text>
                <Text style={styles.cardSubtitle}>
                  Attach screenshots &amp; track status
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.channelCard}
              activeOpacity={0.75}
              onPress={onSubmitTicket}
            >
              <View style={styles.iconCircle}>
                <Mail color={colors.textPrimary} size={20} />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>Email Support</Text>
                <Text style={styles.cardSubtitle}>
                  support@kanso.social {'\u00B7'} 24h reply
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Urgent Issues</Text>
          <View style={styles.groupCard}>
            <TouchableOpacity
              style={styles.urgentRow}
              activeOpacity={0.75}
              onPress={onOpenSecurity}
            >
              <ShieldAlert color="#991B1B" size={19} />
              <Text style={styles.urgentTitle}>My account was compromised</Text>
              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.urgentRow, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={onOpenPayouts}
            >
              <Wallet color="#B45309" size={19} />
              <Text style={styles.urgentTitle}>Missing creator payout</Text>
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
  onlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#E6FCEB',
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
    color: '#166534',
  },
  bannerSubtitle: {
    fontSize: 12,
    color: '#166534',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  list: {
    gap: 10,
  },
  channelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mintCircle: {
    backgroundColor: '#98F5E1',
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  urgentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 15,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  urgentTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
