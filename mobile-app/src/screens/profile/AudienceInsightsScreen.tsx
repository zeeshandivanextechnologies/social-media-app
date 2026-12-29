import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

const CITIES = [
  { name: 'Tokyo, Japan', pct: '34%', width: '34%' as const, color: colors.primary },
  { name: 'Kyoto, Japan', pct: '21%', width: '21%' as const, color: '#0F766E' },
  {
    name: 'Seoul, South Korea',
    pct: '16%',
    width: '16%' as const,
    color: '#1D5B79',
  },
];

interface AudienceInsightsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function AudienceInsightsScreen({
  onBack,
  onToggleTheme,
}: AudienceInsightsScreenProps) {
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
          <Text style={styles.headerTitle}>Audience Insights</Text>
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
        {/* Top Cities */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Top Cities</Text>
          <View style={styles.citiesList}>
            {CITIES.map((city) => (
              <View key={city.name} style={styles.cityItem}>
                <View style={styles.cityTop}>
                  <Text style={styles.cityName}>{city.name}</Text>
                  <Text style={styles.cityPct}>{city.pct}</Text>
                </View>
                <View style={styles.track}>
                  <View
                    style={[
                      styles.fill,
                      { width: city.width, backgroundColor: city.color },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Age & Gender */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Age &amp; Gender</Text>
          <View style={styles.ageRow}>
            <View style={styles.ageBox}>
              <Text style={styles.ageLabel}>18–24</Text>
              <Text style={styles.agePct}>24%</Text>
            </View>
            <View style={[styles.ageBox, styles.ageBoxActive]}>
              <Text style={styles.ageLabel}>25–34</Text>
              <Text style={styles.agePct}>48%</Text>
            </View>
            <View style={styles.ageBox}>
              <Text style={styles.ageLabel}>35–44</Text>
              <Text style={styles.agePct}>19%</Text>
            </View>
          </View>

          <View style={styles.genderRow}>
            <Text style={styles.genderText}>Women 56%</Text>
            <Text style={styles.genderText}>Men 41%</Text>
            <Text style={styles.genderText}>Other 3%</Text>
          </View>
        </View>

        {/* Most Active Times */}
        <View style={styles.card}>
          <View style={styles.activeHeader}>
            <Text style={styles.cardTitleNoMargin}>Most Active Times</Text>
            <View style={styles.timePill}>
              <Text style={styles.timeText}>6 PM – 9 PM</Text>
            </View>
          </View>
          <Text style={styles.activeBody}>
            Your followers are most active on Wednesdays and Sundays at 7:00 PM
            local time.
          </Text>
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
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 14,
  },
  cardTitleNoMargin: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  citiesList: {
    gap: 12,
  },
  cityItem: {
    gap: 6,
  },
  cityTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cityName: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  cityPct: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  track: {
    height: 7,
    borderRadius: 999,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
  ageRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  ageBox: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  ageBoxActive: {
    backgroundColor: '#DCFBF5',
    borderColor: '#0F766E',
  },
  ageLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  agePct: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  genderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  genderText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  activeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  timePill: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0369A1',
  },
  activeBody: {
    fontSize: 12.5,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});
