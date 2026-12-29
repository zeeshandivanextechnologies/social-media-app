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
import { ArrowLeft, Users } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface FindFriendsScreenProps {
  onBack?: () => void;
  onSkip?: () => void;
  onContinue?: () => void;
}

const CREATORS = [
  {
    id: '1',
    name: 'Alex Morgan',
    handle: '@alex.morgan',
    avatar: require('../../../assets/user_02.jpg'),
  },
  {
    id: '2',
    name: 'Daniel Smith',
    handle: '@daniel.eats',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: '3',
    name: 'Olivia Martin',
    handle: '@olivia.moves',
    avatar: require('../../../assets/user_04.jpg'),
  },
];

export default function FindFriendsScreen({
  onBack,
  onSkip,
  onContinue,
}: FindFriendsScreenProps) {
  const [contactsConnected, setContactsConnected] = useState(false);
  const [followingIds, setFollowingIds] = useState<string[]>(['2']);

  const toggleFollow = (id: string) => {
    setFollowingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header: Back + Step 4 of 5 + Skip */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>

        <Text style={styles.stepText}>Step 4 of 5</Text>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={onSkip ?? onContinue}
          activeOpacity={0.7}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Heading */}
        <View style={styles.headingGroup}>
          <Text style={styles.title}>Find people you know</Text>
          <Text style={styles.subtitle}>
            Sync contacts or follow suggested creators in your interests.
          </Text>
        </View>

        {/* Contact Sync Card */}
        <View style={styles.syncCard}>
          <View style={styles.syncLeft}>
            <View style={styles.syncIconBadge}>
              <Users color={colors.textPrimary} size={20} strokeWidth={1.75} />
            </View>
            <View style={styles.syncTextGroup}>
              <Text style={styles.syncTitle}>Sync phone contacts</Text>
              <Text style={styles.syncSubtitle}>
                We never message without asking.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.smallPillButton,
              contactsConnected
                ? styles.smallPillButtonOutline
                : styles.smallPillButtonPrimary,
            ]}
            onPress={() => setContactsConnected((prev) => !prev)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.smallPillText,
                contactsConnected
                  ? styles.smallPillTextDark
                  : styles.smallPillTextLight,
              ]}
            >
              {contactsConnected ? 'Connected' : 'Connect'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Suggested Creators List */}
        <View style={styles.listCard}>
          {CREATORS.map((creator, index) => {
            const isFollowing = followingIds.includes(creator.id);
            return (
              <View
                key={creator.id}
                style={[
                  styles.creatorRow,
                  index > 0 && styles.creatorRowDivider,
                ]}
              >
                <View style={styles.creatorLeft}>
                  <View style={styles.avatar}>
                    <Image
                      source={creator.avatar}
                      style={styles.avatarImage}
                      resizeMode="cover"
                    />
                  </View>
                  <View>
                    <Text style={styles.creatorName}>{creator.name}</Text>
                    <Text style={styles.creatorHandle}>{creator.handle}</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={[
                    styles.smallPillButton,
                    isFollowing
                      ? styles.smallPillButtonOutline
                      : styles.smallPillButtonPrimary,
                  ]}
                  onPress={() => toggleFollow(creator.id)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.smallPillText,
                      isFollowing
                        ? styles.smallPillTextDark
                        : styles.smallPillTextLight,
                    ]}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer Button */}
      <TouchableOpacity
        style={styles.continueButton}
        onPress={onContinue}
        activeOpacity={0.85}
      >
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  skipButton: {
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs,
  },
  skipText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  headingGroup: {
    gap: spacing.xs,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  syncCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: spacing.sm,
  },
  syncLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  syncIconBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: '#86F2E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncTextGroup: {
    flex: 1,
    gap: 2,
  },
  syncTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  syncSubtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  listCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  creatorRowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  creatorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  creatorName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  creatorHandle: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  smallPillButton: {
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallPillButtonPrimary: {
    backgroundColor: colors.primary,
  },
  smallPillButtonOutline: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  smallPillText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 14,
  },
  smallPillTextLight: {
    color: colors.buttonText,
  },
  smallPillTextDark: {
    color: colors.textPrimary,
  },
  continueButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  continueText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
