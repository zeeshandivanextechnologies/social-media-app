import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Contrast,
  Globe,
  Lock,
  Star,
  Users,
} from 'lucide-react-native';
import { colors } from '../../theme';

const AUDIENCE_OPTIONS = [
  {
    id: 'everyone',
    title: 'Everyone',
    subtitle: 'Anyone on or off Kanso',
    bg: '#9BF3E8',
    iconColor: '#0E4E47',
    Icon: Globe,
  },
  {
    id: 'followers',
    title: 'Followers Only',
    subtitle: 'Only people who follow you',
    bg: '#F3EAE5',
    iconColor: '#58413C',
    Icon: Users,
  },
  {
    id: 'close',
    title: 'Close Friends',
    subtitle: 'Your 14 close friends',
    bg: '#DCFCE7',
    iconColor: '#14532D',
    Icon: Star,
  },
  {
    id: 'only_me',
    title: 'Only Me',
    subtitle: 'Private on your profile',
    bg: '#F3EAE5',
    iconColor: '#58413C',
    Icon: Lock,
  },
];

interface PostAudienceScreenProps {
  onBack?: () => void;
  onDone?: (audience: string) => void;
}

export default function PostAudienceScreen({
  onBack,
  onDone,
}: PostAudienceScreenProps) {
  const [selected, setSelected] = useState('everyone');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Post Audience</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Choose who can see this post on their feed and your profile.
        </Text>

        {/* Options Card */}
        <View style={styles.groupCard}>
          {AUDIENCE_OPTIONS.map(({ id, title, subtitle, bg, iconColor, Icon }, index) => {
            const isSelected = selected === id;
            const isLast = index === AUDIENCE_OPTIONS.length - 1;
            return (
              <TouchableOpacity
                key={id}
                style={[styles.row, !isLast && styles.rowBorder]}
                onPress={() => setSelected(id)}
                activeOpacity={0.75}
              >
                <View style={[styles.iconCircle, { backgroundColor: bg }]}>
                  <Icon color={iconColor} size={19} strokeWidth={2} />
                </View>

                <View style={styles.rowInfo}>
                  <Text style={styles.rowTitle}>{title}</Text>
                  <Text style={styles.rowSubtitle}>{subtitle}</Text>
                </View>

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

        <TouchableOpacity
          style={styles.doneBtn}
          onPress={() => onDone?.(selected)}
          activeOpacity={0.85}
        >
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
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
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18.5,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  subtitle: {
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderWidth: 6,
    borderColor: colors.primary,
  },
  radioInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  doneBtn: {
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
