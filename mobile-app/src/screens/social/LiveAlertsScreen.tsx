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
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface LiveAlertsScreenProps {
  onBack?: () => void;
  onJoinLive?: () => void;
  onWatchReplay?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function LiveAlertsScreen({
  onBack,
  onJoinLive,
  onWatchReplay,
  onOpenProfile,
  onToggleTheme,
}: LiveAlertsScreenProps) {
  const [reminded, setReminded] = useState(false);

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
          <Text style={styles.headerTitle}>Live Alerts</Text>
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
        {/* Live Now */}
        <Text style={styles.sectionLabel}>LIVE NOW</Text>
        <View style={styles.liveCard}>
          <TouchableOpacity
            style={styles.liveAvatarWrap}
            onPress={onOpenProfile}
            activeOpacity={0.8}
          >
            <View style={styles.liveRing}>
              <Image
                source={require('../../../assets/user_03.jpg')}
                style={styles.liveAvatar}
                resizeMode="cover"
              />
            </View>
            <View style={styles.liveBadge}>
              <Text style={styles.liveBadgeText}>LIVE</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.infoCol}>
            <Text style={styles.rowTitle}>Daniel Smith</Text>
            <Text style={styles.rowSubtitle} numberOfLines={1}>
              Morning V60 Pour-Over Q&amp;A
            </Text>
            <Text style={styles.metaText} numberOfLines={1}>
              342 watching · Started 8m ago
            </Text>
          </View>

          <TouchableOpacity
            style={styles.joinBtn}
            onPress={onJoinLive}
            activeOpacity={0.85}
          >
            <Text style={styles.joinBtnText}>Join</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming & Replays */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          UPCOMING &amp; REPLAYS
        </Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <Text style={styles.rowTitle} numberOfLines={1}>
                Sophia Wilson scheduled a Live
              </Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Minimalist Studio Tour · Today, 7:00 PM
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.remindBtn, reminded && styles.remindBtnActive]}
              onPress={() => setReminded((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text style={styles.remindBtnText}>
                {reminded ? 'Set ✓' : 'Remind'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.row, styles.rowDivider]}>
            <Image
              source={require('../../../assets/user_02.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <Text style={styles.rowTitle} numberOfLines={1}>
                Olivia Martin&apos;s Live ended
              </Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Kyoto Packing Checklist · 45m replay
              </Text>
            </View>
            <TouchableOpacity
              style={styles.watchBtn}
              onPress={onWatchReplay}
              activeOpacity={0.8}
            >
              <Text style={styles.watchBtnText}>Watch</Text>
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
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 24,
  },
  liveCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  liveAvatarWrap: {
    position: 'relative',
    alignItems: 'center',
    paddingBottom: 6,
  },
  liveRing: {
    width: 50,
    height: 50,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#A61B0F',
    padding: 2,
  },
  liveAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
  },
  liveBadge: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#A61B0F',
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  liveBadgeText: {
    fontSize: 8.5,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  rowTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  metaText: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  joinBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  joinBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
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
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  remindBtn: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
  },
  remindBtnActive: {
    backgroundColor: '#D9F5E3',
  },
  remindBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  watchBtn: {
    backgroundColor: '#F7EFEA',
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  watchBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
