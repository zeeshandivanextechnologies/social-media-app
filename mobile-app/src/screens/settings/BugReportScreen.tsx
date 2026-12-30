import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface BugReportScreenProps {
  onBack?: () => void;
  onSubmit?: () => void;
}

const SEVERITIES = ['Minor', 'Major', 'Crash'] as const;

export default function BugReportScreen({
  onBack,
  onSubmit,
}: BugReportScreenProps) {
  const [summary, setSummary] = useState('');
  const [severity, setSeverity] =
    useState<(typeof SEVERITIES)[number]>('Major');
  const [steps, setSteps] = useState('');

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
          <Text style={styles.headerTitle}>Bug Report</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.field}>
          <Text style={styles.label}>Bug Summary</Text>
          <TextInput
            style={styles.input}
            value={summary}
            onChangeText={setSummary}
            placeholder="e.g., Reels audio desyncs after pausing"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Severity</Text>
          <View style={styles.severityRow}>
            {SEVERITIES.map((item) => {
              const active = severity === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.severityBtn,
                    active && item === 'Major' && styles.majorActive,
                    active && item === 'Minor' && styles.minorActive,
                    active && item === 'Crash' && styles.crashActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setSeverity(item)}
                >
                  <Text
                    style={[
                      styles.severityText,
                      active && item === 'Major' && styles.majorText,
                      active && item === 'Minor' && styles.minorText,
                      active && item === 'Crash' && styles.crashText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Steps to Reproduce</Text>
          <TextInput
            style={styles.textArea}
            value={steps}
            onChangeText={setSteps}
            placeholder={
              '1. Open Reels\n2. Tap pause for 5 seconds\n3. Resume playback...'
            }
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.envCard}>
          <Text style={styles.envTitle}>Environment Details</Text>
          <View style={styles.envRow}>
            <Text style={styles.envLabel}>App Version</Text>
            <Text style={styles.envValue}>v4.12.0 (41208)</Text>
          </View>
          <View style={styles.envRow}>
            <Text style={styles.envLabel}>Device &amp; OS</Text>
            <Text style={styles.envValue}>
              iPhone 15 {'\u00B7'} iOS 18.2
            </Text>
          </View>
          <View style={styles.envRow}>
            <Text style={styles.envLabel}>Network</Text>
            <Text style={styles.envValue}>Wi-Fi {'\u00B7'} Good</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.submitBtn}
          activeOpacity={0.85}
          onPress={onSubmit ?? onBack}
        >
          <Text style={styles.submitText}>Send Bug Report</Text>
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
  field: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  input: {
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.textPrimary,
  },
  severityRow: {
    flexDirection: 'row',
    gap: 8,
  },
  severityBtn: {
    flex: 1,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  minorActive: {
    backgroundColor: '#E1F0FF',
    borderColor: '#1D4E89',
  },
  majorActive: {
    backgroundColor: '#FEF3C7',
    borderColor: '#92400E',
  },
  crashActive: {
    backgroundColor: '#FDE2E1',
    borderColor: '#991B1B',
  },
  severityText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  minorText: {
    color: '#1D4E89',
    fontWeight: '700',
  },
  majorText: {
    color: '#92400E',
    fontWeight: '700',
  },
  crashText: {
    color: '#991B1B',
    fontWeight: '700',
  },
  textArea: {
    height: 112,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 14,
    fontSize: 14,
    color: colors.textPrimary,
  },
  envCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 8,
  },
  envTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  envRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  envLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  envValue: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  submitBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
