import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface EventRemindersScreenProps {
  onBack?: () => void;
  onSave?: () => void;
  onToggleTheme?: () => void;
}

export default function EventRemindersScreen({
  onBack,
  onSave,
  onToggleTheme,
}: EventRemindersScreenProps) {
  const [before24h, setBefore24h] = useState(true);
  const [before1h, setBefore1h] = useState(true);
  const [before15m, setBefore15m] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);
  const [syncCal, setSyncCal] = useState(true);

  const timings = [
    {
      id: '24h',
      label: '24 hours before',
      checked: before24h,
      onToggle: () => setBefore24h((p) => !p),
    },
    {
      id: '1h',
      label: '1 hour before',
      checked: before1h,
      onToggle: () => setBefore1h((p) => !p),
    },
    {
      id: '15m',
      label: '15 minutes before',
      checked: before15m,
      onToggle: () => setBefore15m((p) => !p),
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
          <Text style={styles.headerTitle}>Event Reminders</Text>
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
        {/* Event Preview Card */}
        <View style={styles.eventCard}>
          <Image
            source={require('../../../assets/feed_01.png')}
            style={styles.thumb}
            resizeMode="cover"
          />
          <View style={styles.infoCol}>
            <Text style={styles.eventTitle}>Kyoto Sunrise Photo Walk</Text>
            <Text style={styles.eventMeta}>Sat, Nov 14 · 06:30 AM</Text>
          </View>
        </View>

        {/* Notify Me Before Event */}
        <Text style={styles.sectionLabel}>Notify Me Before Event</Text>
        <View style={styles.card}>
          {timings.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.row, index > 0 && styles.rowDivider]}
              onPress={item.onToggle}
              activeOpacity={0.75}
            >
              <Text style={styles.rowTitle}>{item.label}</Text>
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

        {/* Channels & Calendar */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          Channels &amp; Calendar
        </Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setPushNotif((p) => !p)}
            activeOpacity={0.75}
          >
            <View style={styles.infoCol}>
              <Text style={styles.rowTitle}>Push Notifications</Text>
              <Text style={styles.rowSubtitle}>Alert on mobile device</Text>
            </View>
            <View
              style={[styles.checkbox, pushNotif && styles.checkboxChecked]}
            >
              {pushNotif && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setSyncCal((p) => !p)}
            activeOpacity={0.75}
          >
            <View style={styles.infoCol}>
              <Text style={styles.rowTitle}>Sync to Device Calendar</Text>
              <Text style={styles.rowSubtitle}>Add automatic .ics invite</Text>
            </View>
            <View style={[styles.checkbox, syncCal && styles.checkboxChecked]}>
              {syncCal && <Check color="#FFFFFF" size={13} strokeWidth={3} />}
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={onSave ?? onBack}
          activeOpacity={0.85}
        >
          <Text style={styles.saveBtnText}>Save Reminder Preferences</Text>
        </TouchableOpacity>
      </View>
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
    paddingTop: 16,
    paddingBottom: 24,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 22,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
  },
  infoCol: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  eventMeta: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  sectionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 22,
  },
  card: {
    backgroundColor: '#FFFFFF',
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
  rowTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 2,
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
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
