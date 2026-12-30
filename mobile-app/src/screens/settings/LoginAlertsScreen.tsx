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
import { ArrowLeft, BellRing, Check, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface LoginAlertsScreenProps {
  onBack?: () => void;
  onReviewAlert?: () => void;
}

export default function LoginAlertsScreen({
  onBack,
  onReviewAlert,
}: LoginAlertsScreenProps) {
  const [inApp, setInApp] = useState(true);
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);

  const channels = [
    {
      id: 'inapp',
      title: 'In-App Notifications',
      subtitle: 'Banner inside Kanso app',
      checked: inApp,
      toggle: () => setInApp((p) => !p),
    },
    {
      id: 'push',
      title: 'Push Notifications',
      subtitle: 'Instant alert on trusted phone',
      checked: push,
      toggle: () => setPush((p) => !p),
    },
    {
      id: 'email',
      title: 'Email Alerts',
      subtitle: 'alex.rivera@kanso.app',
      checked: email,
      toggle: () => setEmail((p) => !p),
    },
  ];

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
          <Text style={styles.headerTitle}>Login Alerts</Text>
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
        <View style={styles.infoBanner}>
          <BellRing color="#1D4E89" size={18} />
          <Text style={styles.infoText}>
            Get notified immediately whenever your account is accessed from an
            unrecognized browser or device.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Alert Channels</Text>
          <View style={styles.channelsList}>
            {channels.map((ch) => (
              <TouchableOpacity
                key={ch.id}
                style={styles.channelRow}
                activeOpacity={0.75}
                onPress={ch.toggle}
              >
                <View style={styles.channelInfo}>
                  <Text style={styles.channelTitle}>{ch.title}</Text>
                  <Text style={styles.channelSubtitle}>{ch.subtitle}</Text>
                </View>

                <View
                  style={[
                    styles.checkbox,
                    ch.checked && styles.checkboxChecked,
                  ]}
                >
                  {ch.checked && (
                    <Check color="#FFFFFF" size={14} strokeWidth={3} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Security Alerts</Text>
          <TouchableOpacity
            style={styles.alertCard}
            activeOpacity={0.8}
            onPress={onReviewAlert}
          >
            <View style={styles.alertInfo}>
              <Text style={styles.alertTitle}>New login from Osaka</Text>
              <Text style={styles.alertMeta}>
                Chrome on Windows {'\u00B7'} 2h ago
              </Text>
            </View>
            <View style={styles.reviewBadge}>
              <Text style={styles.reviewText}>Review</Text>
            </View>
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
    gap: 18,
    paddingBottom: 32,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#E1F0FF',
    borderRadius: radius.lg,
    padding: 14,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: '#1D4E89',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  channelsList: {
    gap: 14,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  channelInfo: {
    flex: 1,
    gap: 2,
  },
  channelTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  channelSubtitle: {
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
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  alertInfo: {
    flex: 1,
    gap: 2,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  alertMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  reviewBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  reviewText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400E',
  },
});
