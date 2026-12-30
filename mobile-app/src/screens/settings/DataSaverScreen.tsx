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
  Check,
  Contrast,
  PieChart,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface DataSaverScreenProps {
  onBack?: () => void;
}

export default function DataSaverScreen({ onBack }: DataSaverScreenProps) {
  const [lessData, setLessData] = useState(true);
  const [highRes, setHighRes] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const [callQuality, setCallQuality] = useState(false);

  const rules = [
    {
      id: 'hd',
      title: 'High-Resolution Media',
      subtitle: 'Only load HD photos on Wi-Fi',
      checked: highRes,
      toggle: () => setHighRes((p) => !p),
    },
    {
      id: 'autoplay',
      title: 'Autoplay Reels & Videos',
      subtitle: 'Disable autoplay on cellular networks',
      checked: autoplay,
      toggle: () => setAutoplay((p) => !p),
    },
    {
      id: 'calls',
      title: 'Audio & Video Call Quality',
      subtitle: 'Use low-bandwidth codec on cellular',
      checked: callQuality,
      toggle: () => setCallQuality((p) => !p),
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
          <Text style={styles.headerTitle}>Data Saver</Text>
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
        <View style={styles.heroBanner}>
          <View style={styles.heroTextWrap}>
            <Text style={styles.heroLabel}>Estimated Data Saved</Text>
            <Text style={styles.heroValue}>1.42 GB</Text>
            <Text style={styles.heroSubtitle}>
              Saved on cellular this month
            </Text>
          </View>
          <PieChart color="#0D5C54" size={26} />
        </View>

        <TouchableOpacity
          style={styles.toggleCard}
          activeOpacity={0.75}
          onPress={() => setLessData((prev) => !prev)}
        >
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Use Less Cellular Data</Text>
            <Text style={styles.rowSubtitle}>
              Pause video preloading &amp; reduce image size on mobile data
            </Text>
          </View>

          <View
            style={[styles.checkbox, lessData && styles.checkboxChecked]}
          >
            {lessData && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
          </View>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>When Data Saver is On</Text>
          <View style={styles.groupCard}>
            {rules.map((item, idx) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, idx > 0 && styles.rowDivider]}
                activeOpacity={0.75}
                onPress={item.toggle}
              >
                <View style={styles.rowInfo}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                </View>

                <View
                  style={[
                    styles.checkbox,
                    item.checked && styles.checkboxChecked,
                  ]}
                >
                  {item.checked && (
                    <Check color="#FFFFFF" size={14} strokeWidth={3} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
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
  heroBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: '#98F5E1',
    borderRadius: radius.lg,
    padding: 18,
  },
  heroTextWrap: {
    flex: 1,
    gap: 2,
  },
  heroLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0D5C54',
  },
  heroValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0D5C54',
    fontVariant: ['tabular-nums'],
  },
  heroSubtitle: {
    fontSize: 12,
    color: '#0D5C54',
  },
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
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
    lineHeight: 17,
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
});
