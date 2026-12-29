import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

type DigestFrequency = 'daily' | 'weekly';

interface EmailNotificationSettingsScreenProps {
  onBack?: () => void;
  onChangeEmail?: () => void;
  onToggleTheme?: () => void;
}

export default function EmailNotificationSettingsScreen({
  onBack,
  onChangeEmail,
  onToggleTheme,
}: EmailNotificationSettingsScreenProps) {
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [feedbackReminders, setFeedbackReminders] = useState(true);
  const [creatorDigest, setCreatorDigest] = useState(true);
  const [productNews, setProductNews] = useState(false);
  const [frequency, setFrequency] = useState<DigestFrequency>('weekly');

  const emailTypes = [
    {
      id: 'security',
      title: 'Security & Login Alerts',
      subtitle: 'New device sign-ins and password resets',
      checked: securityAlerts,
      onToggle: () => setSecurityAlerts((p) => !p),
    },
    {
      id: 'feedback',
      title: 'Feedback & Reminder Emails',
      subtitle: 'Unread DMs and missed activity',
      checked: feedbackReminders,
      onToggle: () => setFeedbackReminders((p) => !p),
    },
    {
      id: 'digest',
      title: 'Creator Weekly Digest',
      subtitle: 'Reach, saves, and top Reels summary',
      checked: creatorDigest,
      onToggle: () => setCreatorDigest((p) => !p),
    },
    {
      id: 'news',
      title: 'Product & Community News',
      subtitle: 'Feature launches and creator spotlights',
      checked: productNews,
      onToggle: () => setProductNews((p) => !p),
    },
  ];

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
          <Text style={styles.headerTitle}>Email Notifications</Text>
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
        {/* Sending To Card */}
        <View style={styles.emailCard}>
          <View style={styles.rowText}>
            <Text style={styles.sendingLabel}>Sending to</Text>
            <Text style={styles.emailValue}>alex.morgan@kanso.social</Text>
          </View>
          <TouchableOpacity onPress={onChangeEmail} activeOpacity={0.7}>
            <Text style={styles.changeText}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* Email Types */}
        <Text style={styles.sectionLabel}>EMAIL TYPES</Text>
        <View style={styles.card}>
          {emailTypes.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.row, index > 0 && styles.rowDivider]}
              onPress={item.onToggle}
              activeOpacity={0.75}
            >
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
              </View>
              <View
                style={[styles.checkbox, item.checked && styles.checkboxChecked]}
              >
                {item.checked && (
                  <Check color="#FFFFFF" size={13} strokeWidth={3} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Digest Frequency */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          DIGEST FREQUENCY
        </Text>
        <View style={styles.card}>
          {[
            { id: 'daily' as DigestFrequency, label: 'Daily Summary' },
            {
              id: 'weekly' as DigestFrequency,
              label: 'Weekly (Every Monday)',
            },
          ].map((item, index) => {
            const isSelected = frequency === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={() => setFrequency(item.id)}
                activeOpacity={0.75}
              >
                <Text style={styles.rowTitle}>{item.label}</Text>
                <View
                  style={[
                    styles.radioOuter,
                    isSelected && styles.radioOuterSelected,
                  ]}
                >
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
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
  emailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 22,
    gap: 12,
  },
  sendingLabel: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  emailValue: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  changeText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 22,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  radioInner: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
  },
});
