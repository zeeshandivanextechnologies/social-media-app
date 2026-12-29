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
import {
  ArrowLeft,
  BellRing,
  Calendar,
  CheckCircle2,
  Contrast,
  MapPin,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface EventDetailScreenProps {
  onBack?: () => void;
  onOpenHost?: () => void;
  onOpenReminders?: () => void;
  onToggleTheme?: () => void;
}

export default function EventDetailScreen({
  onBack,
  onOpenHost,
  onOpenReminders,
  onToggleTheme,
}: EventDetailScreenProps) {
  const [status, setStatus] = useState<'interested' | 'going'>('going');
  const [reminded, setReminded] = useState(false);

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
          <Text style={styles.headerTitle}>Event Details</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => {
              setReminded(true);
              onOpenReminders?.();
            }}
            activeOpacity={0.7}
            accessibilityLabel="Remind me"
          >
            <BellRing
              color={reminded ? colors.primary : colors.textPrimary}
              size={19}
              strokeWidth={1.85}
            />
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
        {/* Banner */}
        <Image
          source={require('../../../assets/feed_01.png')}
          style={styles.banner}
          resizeMode="cover"
        />

        <View style={styles.body}>
          <View style={styles.typePill}>
            <Text style={styles.typeText}>Community Meetup</Text>
          </View>

          <Text style={styles.title}>Kyoto Sunrise Photo Walk</Text>

          {/* Date & Location Card */}
          <View style={styles.card}>
            <View style={styles.infoRow}>
              <Calendar color={colors.primary} size={18} strokeWidth={1.9} />
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>Saturday, Nov 14</Text>
                <Text style={styles.infoSubtitle}>06:30 AM – 09:00 AM JST</Text>
              </View>
            </View>

            <View style={[styles.infoRow, styles.rowDivider]}>
              <MapPin color={colors.primary} size={18} strokeWidth={1.9} />
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>Yasaka Pagoda East Gate</Text>
                <Text style={styles.infoSubtitle}>Higashiyama Ward, Kyoto</Text>
              </View>
            </View>
          </View>

          {/* Host Card */}
          <TouchableOpacity
            style={styles.hostCard}
            onPress={onOpenHost}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>Hosted by Sophia Chen</Text>
              <Text style={styles.infoSubtitle}>Kyoto Film Walkers</Text>
            </View>
            <Text style={styles.goingCount}>
              {status === 'going' ? '42 going' : '41 going'}
            </Text>
          </TouchableOpacity>

          {/* About */}
          <Text style={styles.aboutHeading}>About this event</Text>
          <Text style={styles.aboutBody}>
            Bring any 35mm or digital camera for a quiet morning walk through
            Higashiyama before the crowds arrive, followed by pour-over coffee
            nearby.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.interestedBtn,
            status === 'interested' && styles.interestedBtnActive,
          ]}
          onPress={() => setStatus('interested')}
          activeOpacity={0.8}
        >
          <Text style={styles.interestedText}>Interested</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.goingBtn,
            status !== 'going' && styles.goingBtnInactive,
          ]}
          onPress={() => setStatus('going')}
          activeOpacity={0.85}
        >
          <CheckCircle2
            color={status === 'going' ? '#FFFFFF' : colors.textPrimary}
            size={15}
            strokeWidth={2.2}
          />
          <Text
            style={[
              styles.goingBtnText,
              status !== 'going' && styles.goingBtnTextInactive,
            ]}
          >
            Going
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
    paddingVertical: 12,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
    paddingBottom: 24,
  },
  banner: {
    width: '100%',
    height: 172,
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  typePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F5C52',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  infoSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  hostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 18,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  goingCount: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.primary,
  },
  aboutHeading: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  aboutBody: {
    fontSize: 12.5,
    color: colors.textSecondary,
    lineHeight: 19,
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  interestedBtn: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 999,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  interestedBtnActive: {
    backgroundColor: '#9BF0E1',
  },
  interestedText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  goingBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goingBtnInactive: {
    backgroundColor: colors.card,
  },
  goingBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  goingBtnTextInactive: {
    color: colors.textPrimary,
  },
});
