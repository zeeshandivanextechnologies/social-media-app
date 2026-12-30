import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { colors, radius } from '../theme';

interface DateTimePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: (date: string, time: string, period: 'AM' | 'PM') => void;
}

const DAYS = [
  { label: 'S', date: '27', muted: true },
  { label: 'M', date: '28', muted: true },
  { label: 'T', date: '29', muted: false },
  { label: 'W', date: '30', muted: false },
  { label: 'T', date: '31', muted: false },
  { label: 'F', date: '1', muted: false },
  { label: 'S', date: '2', muted: false },
];

export default function DateTimePickerModal({
  visible,
  onClose,
  onConfirm,
}: DateTimePickerModalProps) {
  const [selectedDate, setSelectedDate] = useState('30');
  const [time, setTime] = useState('09:30');
  const [period, setPeriod] = useState<'AM' | 'PM'>('AM');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.headerRow}>
            <Text style={styles.title}>Schedule Post</Text>

            <View style={styles.monthNav}>
              <TouchableOpacity style={styles.navCircle} activeOpacity={0.7}>
                <ChevronLeft color={colors.textPrimary} size={16} />
              </TouchableOpacity>
              <Text style={styles.monthText}>Dec 2026</Text>
              <TouchableOpacity style={styles.navCircle} activeOpacity={0.7}>
                <ChevronRight color={colors.textPrimary} size={16} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.weekRow}>
            {DAYS.map((d) => {
              const selected = selectedDate === d.date;
              return (
                <TouchableOpacity
                  key={d.date}
                  style={styles.dayCol}
                  activeOpacity={0.75}
                  onPress={() => setSelectedDate(d.date)}
                >
                  <Text style={styles.dayLabel}>{d.label}</Text>
                  <View
                    style={[
                      styles.datePill,
                      selected && styles.datePillSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dateText,
                        d.muted && styles.dateMuted,
                        selected && styles.dateTextSelected,
                      ]}
                    >
                      {d.date}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.timeCard}>
            <Text style={styles.timeLabel}>Publish Time</Text>
            <View style={styles.timeControls}>
              <TextInput
                style={styles.timeInput}
                value={time}
                onChangeText={setTime}
                maxLength={5}
                keyboardType="numbers-and-punctuation"
              />
              <TouchableOpacity
                style={styles.periodPill}
                activeOpacity={0.8}
                onPress={() => setPeriod((p) => (p === 'AM' ? 'PM' : 'AM'))}
              >
                <Text style={styles.periodText}>{period}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.clearBtn}
              activeOpacity={0.8}
              onPress={onClose}
            >
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.confirmBtn}
              activeOpacity={0.85}
              onPress={() => onConfirm(selectedDate, time, period)}
            >
              <Text style={styles.confirmText}>Confirm Schedule</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 23, 0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
    gap: 18,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D8C7C0',
    marginBottom: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCol: {
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  datePill: {
    width: 42,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  datePillSelected: {
    backgroundColor: colors.primary,
  },
  dateText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  dateMuted: {
    color: colors.textSecondary,
    fontWeight: '500',
  },
  dateTextSelected: {
    color: '#FFFFFF',
  },
  timeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  timeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  timeControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeInput: {
    height: 34,
    minWidth: 64,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 10,
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  periodPill: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#98F5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0D5C54',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  clearBtn: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  confirmBtn: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
