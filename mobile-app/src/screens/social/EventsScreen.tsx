import React, { useState } from 'react';
import {
  ImageBackground,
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
  MapPin,
  Plus,
  Video,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CHIPS = ['Upcoming', 'Going (2)', 'Online', 'This Week'] as const;

interface EventsScreenProps {
  onBack?: () => void;
  onCreateEvent?: () => void;
  onOpenEvent?: () => void;
  onToggleTheme?: () => void;
}

export default function EventsScreen({
  onBack,
  onCreateEvent,
  onOpenEvent,
  onToggleTheme,
}: EventsScreenProps) {
  const [activeChip, setActiveChip] = useState<(typeof CHIPS)[number]>('Upcoming');
  const [rsvpCoffee, setRsvpCoffee] = useState(false);
  const [remindCoffee, setRemindCoffee] = useState(false);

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
          <Text style={styles.headerTitle}>Events</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.plusBtn}
            onPress={onCreateEvent}
            activeOpacity={0.85}
            accessibilityLabel="Create event"
          >
            <Plus color="#FFFFFF" size={18} strokeWidth={2.4} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {CHIPS.map((chip) => {
            const isActive = activeChip === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveChip(chip)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Events List */}
        <View style={styles.list}>
          {/* Event 1 */}
          <TouchableOpacity
            style={styles.card}
            onPress={onOpenEvent}
            activeOpacity={0.88}
          >
            <ImageBackground
              source={require('../../../assets/feed_01.png')}
              style={styles.banner}
              resizeMode="cover"
            >
              <View style={styles.datePill}>
                <Text style={styles.dateText}>SAT · 06:30 AM</Text>
              </View>
            </ImageBackground>

            <View style={styles.cardBody}>
              <Text style={styles.eventTitle}>Kyoto Sunrise Photo Walk</Text>
              <View style={styles.metaRow}>
                <MapPin
                  color={colors.textSecondary}
                  size={13}
                  strokeWidth={2}
                />
                <Text style={styles.metaText}>
                  Higashiyama District · 42 going
                </Text>
              </View>

              <View style={styles.footerRow}>
                <View style={styles.goingPill}>
                  <Text style={styles.goingText}>Going</Text>
                </View>

                <TouchableOpacity
                  style={styles.secondaryPill}
                  onPress={onOpenEvent}
                  activeOpacity={0.8}
                >
                  <Text style={styles.secondaryPillText}>Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>

          {/* Event 2 */}
          <TouchableOpacity
            style={styles.card}
            onPress={onOpenEvent}
            activeOpacity={0.88}
          >
            <ImageBackground
              source={require('../../../assets/onboarding_03.png')}
              style={styles.banner}
              resizeMode="cover"
            >
              <View style={styles.datePill}>
                <Text style={styles.dateText}>SUN · 02:00 PM</Text>
              </View>
            </ImageBackground>

            <View style={styles.cardBody}>
              <Text style={styles.eventTitle}>
                Pour-Over Tasting &amp; Roast Lab
              </Text>
              <View style={styles.metaRow}>
                <Video
                  color={colors.textSecondary}
                  size={13}
                  strokeWidth={2}
                />
                <Text style={styles.metaText}>
                  Live Workshop · 128 interested
                </Text>
              </View>

              <View style={styles.footerRow}>
                <TouchableOpacity
                  style={[
                    styles.rsvpBtn,
                    rsvpCoffee && styles.goingPill,
                  ]}
                  onPress={() => setRsvpCoffee((p) => !p)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.rsvpText,
                      rsvpCoffee && styles.goingText,
                    ]}
                  >
                    {rsvpCoffee ? 'Going' : 'RSVP Going'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.secondaryPill}
                  onPress={() => setRemindCoffee((p) => !p)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.secondaryPillText}>
                    {remindCoffee ? 'Reminded' : 'Remind Me'}
                  </Text>
                </TouchableOpacity>
              </View>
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusBtn: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: colors.primary,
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
    paddingTop: 14,
    paddingBottom: 32,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: '#9BF0E1',
    borderColor: '#9BF0E1',
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    fontWeight: '700',
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  banner: {
    height: 128,
    padding: 10,
    justifyContent: 'flex-start',
  },
  datePill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(18, 14, 12, 0.78)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  dateText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  cardBody: {
    padding: 12,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 12,
  },
  metaText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  goingPill: {
    backgroundColor: '#D9F5E3',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  goingText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1E8449',
  },
  rsvpBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  rsvpText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryPill: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  secondaryPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
