import React from 'react';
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
  CheckCircle2,
  ChevronRight,
  CircleEllipsis,
  Contrast,
  ShieldCheck,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface PrivacyCheckupScreenProps {
  onBack?: () => void;
  onOpenSecurity?: () => void;
}

const CHECKLIST = [
  {
    id: 'visibility',
    title: 'Who can see what you share',
    subtitle: 'Account visibility & story audience',
    done: true,
  },
  {
    id: 'reach',
    title: 'How people can reach you',
    subtitle: 'Tags, mentions, and direct messages',
    done: false,
  },
  {
    id: 'security',
    title: 'Keep your account secure',
    subtitle: '2FA enabled & login alerts active',
    done: true,
  },
  {
    id: 'data',
    title: 'Your data & personalization',
    subtitle: 'Ad preferences & off-app activity',
    done: true,
  },
];

export default function PrivacyCheckupScreen({
  onBack,
  onOpenSecurity,
}: PrivacyCheckupScreenProps) {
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
          <Text style={styles.headerTitle}>Privacy Checkup</Text>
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
            <Text style={styles.heroLabel}>Privacy Health</Text>
            <Text style={styles.heroTitle}>3 of 4 Complete</Text>
            <Text style={styles.heroSubtitle}>
              Review your message permissions to finish.
            </Text>
          </View>
          <ShieldCheck color="#0D5C54" size={28} />
        </View>

        <View style={styles.list}>
          {CHECKLIST.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.75}
              onPress={item.id === 'security' ? onOpenSecurity : undefined}
            >
              {item.done ? (
                <CheckCircle2 color="#166534" size={22} />
              ) : (
                <CircleEllipsis color="#B45309" size={22} />
              )}

              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>

              <ChevronRight color={colors.textSecondary} size={18} />
            </TouchableOpacity>
          ))}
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
    gap: 16,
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
    gap: 3,
  },
  heroLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0D5C54',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0D5C54',
  },
  heroSubtitle: {
    fontSize: 12,
    color: '#0D5C54',
  },
  list: {
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 15,
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
