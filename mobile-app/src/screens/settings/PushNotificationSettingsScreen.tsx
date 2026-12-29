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

const SOUNDS = ['Kanso Pebble', 'Soft Chime', 'Kyoto Drop'] as const;

interface PushNotificationSettingsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function PushNotificationSettingsScreen({
  onBack,
  onToggleTheme,
}: PushNotificationSettingsScreenProps) {
  const [allowPush, setAllowPush] = useState(true);
  const [likesReactions, setLikesReactions] = useState(true);
  const [commentsReplies, setCommentsReplies] = useState(true);
  const [mentionsTags, setMentionsTags] = useState(true);
  const [liveBirthdays, setLiveBirthdays] = useState(false);
  const [showPreviews, setShowPreviews] = useState(true);
  const [soundIndex, setSoundIndex] = useState(0);
  const [vibrate, setVibrate] = useState(true);

  const activityRows = [
    {
      id: 'likes',
      label: 'Likes & Story Reactions',
      checked: likesReactions,
      onToggle: () => setLikesReactions((p) => !p),
    },
    {
      id: 'comments',
      label: 'Comments & Replies',
      checked: commentsReplies,
      onToggle: () => setCommentsReplies((p) => !p),
    },
    {
      id: 'mentions',
      label: 'Mentions & Tags',
      checked: mentionsTags,
      onToggle: () => setMentionsTags((p) => !p),
    },
    {
      id: 'live',
      label: 'Live Video & Birthdays',
      checked: liveBirthdays,
      onToggle: () => setLiveBirthdays((p) => !p),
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
          <Text style={styles.headerTitle}>Push Notifications</Text>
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
        {/* Master Toggle */}
        <TouchableOpacity
          style={styles.masterCard}
          onPress={() => setAllowPush((p) => !p)}
          activeOpacity={0.75}
        >
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>Allow Push Notifications</Text>
            <Text style={styles.rowSubtitle}>
              Receive alerts when Kanso is closed
            </Text>
          </View>
          <View style={[styles.checkbox, allowPush && styles.checkboxChecked]}>
            {allowPush && <Check color="#FFFFFF" size={13} strokeWidth={3} />}
          </View>
        </TouchableOpacity>

        {/* Activity Alerts */}
        <Text style={styles.sectionLabel}>ACTIVITY ALERTS</Text>
        <View style={styles.card}>
          {activityRows.map((item, index) => (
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

        {/* Lock Screen & Sound */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          LOCK SCREEN &amp; SOUND
        </Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setShowPreviews((p) => !p)}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Show Message Previews</Text>
              <Text style={styles.rowSubtitle}>
                Display sender and snippet on lock screen
              </Text>
            </View>
            <View
              style={[styles.checkbox, showPreviews && styles.checkboxChecked]}
            >
              {showPreviews && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setSoundIndex((p) => (p + 1) % SOUNDS.length)}
            activeOpacity={0.75}
          >
            <Text style={styles.rowTitle}>Notification Sound</Text>
            <Text style={styles.valueAccent}>{SOUNDS[soundIndex]}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setVibrate((p) => !p)}
            activeOpacity={0.75}
          >
            <Text style={styles.rowTitle}>Vibrate on Alert</Text>
            <View style={[styles.checkbox, vibrate && styles.checkboxChecked]}>
              {vibrate && <Check color="#FFFFFF" size={13} strokeWidth={3} />}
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
  masterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 15,
    marginBottom: 22,
    gap: 12,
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
  },
  rowSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  valueAccent: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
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
});
