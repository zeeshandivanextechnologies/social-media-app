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

interface InAppAlertsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function InAppAlertsScreen({
  onBack,
  onToggleTheme,
}: InAppAlertsScreenProps) {
  const [toastBanners, setToastBanners] = useState(true);
  const [inAppSounds, setInAppSounds] = useState(true);
  const [inAppVibration, setInAppVibration] = useState(false);
  const [dotBadges, setDotBadges] = useState(true);

  const items = [
    {
      id: 'banners',
      title: 'In-App Toast Banners',
      subtitle: 'Show floating banner at top of screen',
      checked: toastBanners,
      onToggle: () => setToastBanners((p) => !p),
    },
    {
      id: 'sounds',
      title: 'In-App Sounds',
      subtitle: 'Soft chime for incoming messages',
      checked: inAppSounds,
      onToggle: () => setInAppSounds((p) => !p),
    },
    {
      id: 'vibration',
      title: 'In-App Vibration',
      subtitle: 'Subtle haptic tap on new activity',
      checked: inAppVibration,
      onToggle: () => setInAppVibration((p) => !p),
    },
    {
      id: 'badges',
      title: 'Unread Dot Badges',
      subtitle: 'Show red counter on Messages & Activity',
      checked: dotBadges,
      onToggle: () => setDotBadges((p) => !p),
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
          <Text style={styles.headerTitle}>In-App Alerts</Text>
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
        {/* Banner Preview */}
        <View style={styles.bannerCard}>
          <Image
            source={require('../../../assets/user_04.jpg')}
            style={styles.avatar}
            resizeMode="cover"
          />
          <View style={styles.rowText}>
            <Text style={styles.bannerTitle}>sophia.studio</Text>
            <Text style={styles.bannerSubtitle} numberOfLines={1}>
              Sent you a photo in Kyoto Trip Crew
            </Text>
          </View>
          <Text style={styles.bannerTag}>Banner</Text>
        </View>

        {/* Options */}
        <Text style={styles.sectionLabel}>WHILE USING KANSO</Text>
        <View style={styles.card}>
          {items.map((item, index) => (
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
  bannerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 22,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  bannerTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  bannerSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  bannerTag: {
    fontSize: 11.5,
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
    minWidth: 0,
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
});
