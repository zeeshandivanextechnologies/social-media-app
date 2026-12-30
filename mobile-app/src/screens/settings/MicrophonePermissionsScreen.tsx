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
import {
  ArrowLeft,
  AudioLines,
  Check,
  Contrast,
  Mic,
  Phone,
  Radio,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface MicrophonePermissionsScreenProps {
  onBack?: () => void;
}

const FEATURES = [
  {
    id: 'voice',
    title: 'Voice Notes in Chat',
    subtitle: 'Record and send audio messages',
    color: colors.primary,
    Icon: AudioLines,
  },
  {
    id: 'calls',
    title: 'Audio & Video Calls',
    subtitle: '1:1 and group voice conversations',
    color: '#0D5C54',
    Icon: Phone,
  },
  {
    id: 'live',
    title: 'Live Streams & Reels Audio',
    subtitle: 'Record voiceovers and live audio',
    color: '#B45309',
    Icon: Radio,
  },
];

export default function MicrophonePermissionsScreen({
  onBack,
}: MicrophonePermissionsScreenProps) {
  const [isolation, setIsolation] = useState(true);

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
          <Text style={styles.headerTitle}>Microphone Access</Text>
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
        <View style={styles.statusBanner}>
          <Mic color="#166534" size={20} />
          <View style={styles.bannerInfo}>
            <Text style={styles.bannerTitle}>Microphone Allowed</Text>
            <Text style={styles.bannerSubtitle}>
              Active only while recording, calling, or streaming
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features Using Microphone</Text>
          <View style={styles.groupCard}>
            {FEATURES.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <View
                  key={item.id}
                  style={[styles.row, idx > 0 && styles.rowDivider]}
                >
                  <Icon color={item.color} size={20} />
                  <View style={styles.rowInfo}>
                    <Text style={styles.rowTitle}>{item.title}</Text>
                    <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <TouchableOpacity
          style={styles.isolationCard}
          activeOpacity={0.75}
          onPress={() => setIsolation((prev) => !prev)}
        >
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Voice Isolation</Text>
            <Text style={styles.rowSubtitle}>
              Filter background noise during calls &amp; live
            </Text>
          </View>
          <View
            style={[styles.checkbox, isolation && styles.checkboxChecked]}
          >
            {isolation && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
          </View>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.settingsBtn} activeOpacity={0.8}>
          <Text style={styles.settingsText}>Manage in Device Settings</Text>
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
    paddingBottom: 24,
  },
  statusBanner: {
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
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 15,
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
  },
  isolationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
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
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  settingsBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
