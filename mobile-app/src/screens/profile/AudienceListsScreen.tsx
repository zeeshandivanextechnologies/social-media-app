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
  Check,
  Contrast,
  Star,
  VolumeX,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface AudienceListsScreenProps {
  onBack?: () => void;
  onDone?: () => void;
  onToggleTheme?: () => void;
}

const ALL_USERS = [
  {
    id: '1',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: '2',
    name: 'Daniel Smith',
    handle: '@daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: '3',
    name: 'Olivia Martin',
    handle: '@olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
  },
];

export default function AudienceListsScreen({
  onBack,
  onDone,
  onToggleTheme,
}: AudienceListsScreenProps) {
  const [activeTab, setActiveTab] = useState<'closeFriends' | 'muted'>(
    'closeFriends'
  );
  const [closeFriendsIds, setCloseFriendsIds] = useState<string[]>([
    '1',
    '2',
    '3',
  ]);
  const [mutedIds, setMutedIds] = useState<string[]>(['2', '3']);

  const toggleUser = (id: string) => {
    if (activeTab === 'closeFriends') {
      setCloseFriendsIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setMutedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    }
  };

  const selectedIds =
    activeTab === 'closeFriends' ? closeFriendsIds : mutedIds;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Audience Lists</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Segmented Tabs */}
        <View style={styles.tabTrack}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'closeFriends' && styles.tabActive,
            ]}
            onPress={() => setActiveTab('closeFriends')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'closeFriends' && styles.tabTextActive,
              ]}
            >
              Close Friends ({closeFriendsIds.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'muted' && styles.tabActive]}
            onPress={() => setActiveTab('muted')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'muted' && styles.tabTextActive,
              ]}
            >
              Muted ({mutedIds.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Info Banner */}
        <View
          style={[
            styles.infoBanner,
            activeTab === 'closeFriends'
              ? styles.infoBannerGreen
              : styles.infoBannerWarm,
          ]}
        >
          {activeTab === 'closeFriends' ? (
            <Star color="#15803D" size={18} strokeWidth={2} />
          ) : (
            <VolumeX color={colors.textSecondary} size={18} strokeWidth={2} />
          )}
          <Text style={styles.infoText}>
            {activeTab === 'closeFriends'
              ? 'Only people on this list see your Close Friends stories and notes.'
              : "Muted accounts won't know you've muted their posts or stories."}
          </Text>
        </View>

        {/* Users List Card */}
        <View style={styles.card}>
          {ALL_USERS.map((user, index) => {
            const isSelected = selectedIds.includes(user.id);
            return (
              <TouchableOpacity
                key={user.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={() => toggleUser(user.id)}
                activeOpacity={0.8}
              >
                <View style={styles.userLeft}>
                  <Image
                    source={user.avatar}
                    style={styles.avatar}
                    resizeMode="cover"
                  />
                  <View>
                    <Text style={styles.userName}>{user.name}</Text>
                    <Text style={styles.userHandle}>{user.handle}</Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.checkbox,
                    isSelected &&
                      (activeTab === 'closeFriends'
                        ? styles.checkboxGreen
                        : styles.checkboxPrimary),
                  ]}
                >
                  {isSelected && (
                    <Check
                      color={colors.buttonText}
                      size={14}
                      strokeWidth={2.5}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer Done Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.doneButton}
          onPress={onDone ?? onBack}
          activeOpacity={0.85}
        >
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  tabText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  infoBannerGreen: {
    backgroundColor: '#ECFDF5',
    borderColor: '#BBF7D0',
  },
  infoBannerWarm: {
    backgroundColor: '#FCF2EB',
    borderColor: colors.border,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    gap: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  userLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  userName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  userHandle: {
    ...typography.mono,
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
  checkboxGreen: {
    backgroundColor: '#15803D',
    borderColor: '#15803D',
  },
  checkboxPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  doneButton: {
    backgroundColor: colors.primary,
    minHeight: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
