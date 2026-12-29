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
import { ArrowLeft, Clock, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

const DATE_OPTIONS = [
  { id: 'today', label: 'Today', sub: 'Oct 28', full: 'Oct 28, 2026' },
  { id: 'tomorrow', label: 'Tomorrow', sub: 'Oct 29', full: 'Oct 29, 2026' },
  { id: 'custom', label: 'Custom', sub: 'Pick', full: 'Nov 02, 2026' },
];

const TIME_OPTIONS = ['09:00 AM', '12:30 PM', '06:00 PM'];

interface SchedulePostScreenProps {
  onBack?: () => void;
  onSchedule?: () => void;
}

export default function SchedulePostScreen({
  onBack,
  onSchedule,
}: SchedulePostScreenProps) {
  const [selectedDateId, setSelectedDateId] = useState('tomorrow');
  const [selectedTime, setSelectedTime] = useState('09:00 AM');

  const selectedDate =
    DATE_OPTIONS.find((d) => d.id === selectedDateId) ?? DATE_OPTIONS[1];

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
          <Text style={styles.headerTitle}>Schedule Post</Text>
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
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Image
            source={require('../../../assets/onboarding_03.png')}
            style={styles.thumb}
            resizeMode="cover"
          />
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle} numberOfLines={1}>
              Morning pour-over ritual...
            </Text>
            <Text style={styles.summaryMeta}>Audience: Everyone</Text>
          </View>
        </View>

        {/* Select Date */}
        <Text style={styles.sectionTitle}>Select Date</Text>
        <View style={styles.dateRow}>
          {DATE_OPTIONS.map((item) => {
            const isActive = selectedDateId === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.dateCard, isActive && styles.dateCardActive]}
                onPress={() => setSelectedDateId(item.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.dateLabel, isActive && styles.dateTextActive]}
                >
                  {item.label}
                </Text>
                <Text
                  style={[styles.dateSub, isActive && styles.dateTextActive]}
                >
                  {item.sub}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Publish Time */}
        <View style={styles.timeCard}>
          <View style={styles.timeHeader}>
            <Text style={styles.timeTitle}>Publish Time</Text>
            <Text style={styles.tzText}>PST (UTC-8)</Text>
          </View>

          <View style={styles.timeRow}>
            {TIME_OPTIONS.map((time) => {
              const isActive = selectedTime === time;
              return (
                <TouchableOpacity
                  key={time}
                  style={[styles.timePill, isActive && styles.timePillActive]}
                  onPress={() => setSelectedTime(time)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[styles.timeText, isActive && styles.timeTextActive]}
                  >
                    {time}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Clock color="#1D639A" size={16} strokeWidth={2.2} />
          <Text style={styles.infoText}>
            Scheduled for {selectedDate.full} at {selectedTime} PST.
          </Text>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={styles.scheduleBtn}
          onPress={onSchedule}
          activeOpacity={0.85}
        >
          <Text style={styles.scheduleText}>Schedule Post</Text>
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
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 12,
    gap: 12,
    marginBottom: 18,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  summaryMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  dateCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateCardActive: {
    backgroundColor: '#F7E7E0',
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  dateLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  dateSub: {
    marginTop: 2,
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  dateTextActive: {
    color: colors.primary,
  },
  timeCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  timeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  timeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  tzText: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  timeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  timePill: {
    flex: 1,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timePillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  timeTextActive: {
    color: '#FFFFFF',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#E8F4FD',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 18,
  },
  infoText: {
    fontSize: 12.5,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  scheduleBtn: {
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scheduleText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
