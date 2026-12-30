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
import {
  ArrowLeft,
  Check,
  Contrast,
  Frown,
  Laugh,
  Meh,
  Smile,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface FeedbackScreenProps {
  onBack?: () => void;
  onSubmit?: () => void;
}

const RATINGS = [
  { value: 1, Icon: Frown },
  { value: 2, Icon: Frown },
  { value: 3, Icon: Meh },
  { value: 4, Icon: Smile },
  { value: 5, Icon: Laugh },
];

const TOPICS = [
  'Feed & Discovery',
  'Reels & Video',
  'Chat & Calls',
  'App Speed',
];

export default function FeedbackScreen({
  onBack,
  onSubmit,
}: FeedbackScreenProps) {
  const [rating, setRating] = useState(4);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [details, setDetails] = useState('');
  const [followUp, setFollowUp] = useState(true);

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
          <Text style={styles.headerTitle}>Feedback</Text>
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
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>How is Kanso feeling lately?</Text>
          <Text style={styles.heroSubtitle}>
            Your feedback directly shapes upcoming releases and app polish.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overall Experience</Text>
          <View style={styles.ratingsRow}>
            {RATINGS.map(({ value, Icon }) => {
              const active = rating === value;
              return (
                <TouchableOpacity
                  key={value}
                  style={[
                    styles.ratingCard,
                    active && styles.ratingCardActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setRating(value)}
                >
                  <Icon
                    color={active ? '#0D5C54' : colors.textPrimary}
                    size={20}
                  />
                  <Text
                    style={[
                      styles.ratingText,
                      active && styles.ratingTextActive,
                    ]}
                  >
                    {value}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What is this about?</Text>
          <View style={styles.chipsWrap}>
            {TOPICS.map((item) => {
              const active = topic === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, active && styles.chipActive]}
                  activeOpacity={0.8}
                  onPress={() => setTopic(item)}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tell us more</Text>
          <TextInput
            style={styles.textArea}
            value={details}
            onChangeText={setDetails}
            placeholder="What do you love, or what could feel smoother?"
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={styles.followUpCard}
          activeOpacity={0.75}
          onPress={() => setFollowUp((prev) => !prev)}
        >
          <View style={styles.followUpInfo}>
            <Text style={styles.followUpTitle}>
              Allow product team follow-up
            </Text>
            <Text style={styles.followUpSubtitle}>
              We may reach out if we need more context
            </Text>
          </View>

          <View
            style={[styles.checkbox, followUp && styles.checkboxChecked]}
          >
            {followUp && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
          </View>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.sendBtn}
          activeOpacity={0.85}
          onPress={onSubmit ?? onBack}
        >
          <Text style={styles.sendText}>Send Feedback</Text>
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
  heroCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 4,
  },
  heroTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  heroSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  ratingsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  ratingCard: {
    flex: 1,
    height: 60,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  ratingCardActive: {
    backgroundColor: '#98F5E1',
    borderColor: '#0D5C54',
    borderWidth: 1.5,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  ratingTextActive: {
    color: '#0D5C54',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F4EBE7',
  },
  chipActive: {
    backgroundColor: '#98F5E1',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    color: '#0D5C54',
    fontWeight: '700',
  },
  textArea: {
    height: 104,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 14,
    fontSize: 14,
    color: colors.textPrimary,
  },
  followUpCard: {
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
  followUpInfo: {
    flex: 1,
    gap: 2,
  },
  followUpTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  followUpSubtitle: {
    fontSize: 12,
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
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  sendBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
