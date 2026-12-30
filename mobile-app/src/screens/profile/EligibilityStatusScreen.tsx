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
  BadgeCheck,
  CheckCircle2,
  Contrast,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface EligibilityStatusScreenProps {
  onBack?: () => void;
}

const REQUIREMENTS = [
  {
    id: 'followers',
    title: '10,000+ Followers',
    subtitle: 'Current: 42,800',
  },
  {
    id: 'views',
    title: '50K Monthly Views',
    subtitle: 'Current: 184,200',
  },
  {
    id: 'strikes',
    title: 'Zero Policy Strikes',
    subtitle: 'Good standing',
  },
  {
    id: 'verification',
    title: '2FA & Payout Verification',
    subtitle: 'MUFG \u2022\u2022\u2022\u2022 4821',
  },
];

export default function EligibilityStatusScreen({
  onBack,
}: EligibilityStatusScreenProps) {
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
          <Text style={styles.headerTitle}>Eligibility Status</Text>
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
        <View style={styles.banner}>
          <BadgeCheck color="#166534" size={22} />
          <View style={styles.bannerTextWrap}>
            <Text style={styles.bannerTitle}>Eligible for Monetization</Text>
            <Text style={styles.bannerSubtitle}>
              Your account meets all Kanso Partner requirements.
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          {REQUIREMENTS.map((item, idx) => (
            <View
              key={item.id}
              style={[styles.row, idx > 0 && styles.rowDivider]}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
              </View>
              <CheckCircle2 color="#166534" size={20} />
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
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#E6FCEB',
    borderRadius: radius.lg,
    padding: 16,
  },
  bannerTextWrap: {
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
    lineHeight: 17,
    color: '#166534',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  rowInfo: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
});
