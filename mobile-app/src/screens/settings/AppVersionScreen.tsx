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
  ChevronRight,
  Contrast,
  Flower2,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface AppVersionScreenProps {
  onBack?: () => void;
}

const RELEASE_NOTES = [
  'Faster live stream replay scrubbing and chapter markers',
  'Expanded privacy checkup and login alert controls',
  'Improved dark mode contrast across creator analytics',
];

export default function AppVersionScreen({ onBack }: AppVersionScreenProps) {
  const [checked, setChecked] = useState(false);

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
          <Text style={styles.headerTitle}>App Version</Text>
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
        <View style={styles.heroCard}>
          <View style={styles.appIcon}>
            <Flower2 color="#FFFFFF" size={28} />
          </View>
          <Text style={styles.appName}>Kanso</Text>
          <Text style={styles.versionText}>Version 4.12.0 (Build 41208)</Text>
          <View style={styles.upToDateBadge}>
            <Text style={styles.upToDateText}>Up to date</Text>
          </View>
        </View>

        <View style={styles.notesCard}>
          <Text style={styles.notesTitle}>What&apos;s New in 4.12.0</Text>
          <View style={styles.notesList}>
            {RELEASE_NOTES.map((note) => (
              <View key={note} style={styles.noteRow}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={styles.noteText}>{note}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.metaCard}>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Release Channel</Text>
            <Text style={styles.metaValue}>Production</Text>
          </View>

          <View style={[styles.metaRow, styles.rowDivider]}>
            <Text style={styles.metaLabel}>Last Updated</Text>
            <Text style={styles.metaValue}>Dec 26, 2026</Text>
          </View>

          <TouchableOpacity
            style={[styles.metaRow, styles.rowDivider]}
            activeOpacity={0.75}
          >
            <Text style={styles.metaLabel}>Open-Source Licenses</Text>
            <ChevronRight color={colors.textSecondary} size={18} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.checkBtn}
          activeOpacity={0.8}
          onPress={() => setChecked(true)}
        >
          <Text style={styles.checkText}>
            {checked ? 'No Updates Available' : 'Check for Updates'}
          </Text>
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
    gap: 16,
    paddingBottom: 24,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  appIcon: {
    width: 58,
    height: 58,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  versionText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  upToDateBadge: {
    marginTop: 4,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  upToDateText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#166534',
  },
  notesCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  notesTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  notesList: {
    gap: 6,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bullet: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  noteText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  metaCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  metaLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  metaValue: {
    fontSize: 13,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  checkBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
