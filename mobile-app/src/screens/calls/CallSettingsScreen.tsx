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

const CALL_ACCESS = ['People You Follow', 'Everyone', 'No One'] as const;
const RINGTONES = ['Kanso Chime', 'Soft Wood', 'Kyoto Bell'] as const;

interface CallSettingsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function CallSettingsScreen({
  onBack,
  onToggleTheme,
}: CallSettingsScreenProps) {
  const [accessIndex, setAccessIndex] = useState(0);
  const [silenceUnknown, setSilenceUnknown] = useState(true);
  const [lessData, setLessData] = useState(false);
  const [noiseCancel, setNoiseCancel] = useState(true);
  const [relayCalls, setRelayCalls] = useState(true);
  const [ringtoneIndex, setRingtoneIndex] = useState(0);
  const [vibrate, setVibrate] = useState(true);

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
          <Text style={styles.headerTitle}>Call Settings</Text>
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
        {/* Who Can Call You */}
        <Text style={styles.sectionLabel}>WHO CAN CALL YOU</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() =>
              setAccessIndex((prev) => (prev + 1) % CALL_ACCESS.length)
            }
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Allow Audio &amp; Video Calls</Text>
              <Text style={styles.rowSubtitle}>
                Control incoming call access
              </Text>
            </View>
            <Text style={styles.valueAccent}>{CALL_ACCESS[accessIndex]}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setSilenceUnknown((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Silence Unknown Callers</Text>
              <Text style={styles.rowSubtitle}>
                Still shown in Missed Calls log
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                silenceUnknown && styles.checkboxChecked,
              ]}
            >
              {silenceUnknown && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Media & Network */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          MEDIA &amp; NETWORK
        </Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setLessData((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Use Less Data for Calls</Text>
              <Text style={styles.rowSubtitle}>
                Reduces cellular bandwidth usage
              </Text>
            </View>
            <View
              style={[styles.checkbox, lessData && styles.checkboxChecked]}
            >
              {lessData && <Check color="#FFFFFF" size={13} strokeWidth={3} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setNoiseCancel((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Noise Cancellation</Text>
              <Text style={styles.rowSubtitle}>
                Filter background street or cafe noise
              </Text>
            </View>
            <View
              style={[styles.checkbox, noiseCancel && styles.checkboxChecked]}
            >
              {noiseCancel && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setRelayCalls((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Relay Calls via Kanso</Text>
              <Text style={styles.rowSubtitle}>
                Hide your IP address during calls
              </Text>
            </View>
            <View
              style={[styles.checkbox, relayCalls && styles.checkboxChecked]}
            >
              {relayCalls && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Sound & Haptics */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          SOUND &amp; HAPTICS
        </Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() =>
              setRingtoneIndex((prev) => (prev + 1) % RINGTONES.length)
            }
            activeOpacity={0.75}
          >
            <Text style={styles.rowTitle}>Call Ringtone</Text>
            <Text style={styles.valueMuted}>{RINGTONES[ringtoneIndex]}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={() => setVibrate((prev) => !prev)}
            activeOpacity={0.75}
          >
            <Text style={styles.rowTitle}>Vibrate on Ring</Text>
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
    paddingTop: 20,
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
  valueAccent: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  valueMuted: {
    fontSize: 12.5,
    fontWeight: '500',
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
