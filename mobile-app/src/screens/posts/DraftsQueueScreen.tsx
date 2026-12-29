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
  Clock,
  Contrast,
  MoreHorizontal,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface DraftsQueueScreenProps {
  onBack?: () => void;
  onEdit?: () => void;
  onPublish?: () => void;
  onToggleTheme?: () => void;
}

const SCHEDULED_POSTS = [
  {
    id: 's1',
    time: 'Tomorrow · 08:30 AM',
    caption:
      'Dialing in a washed Kenyan lot at 93°C. Notes of blackcurrant and bergamot. #coffee #pourover',
    image: require('../../../assets/onboarding_02.png'),
  },
  {
    id: 's2',
    time: 'Sun, Dec 27 · 06:00 PM',
    caption:
      'Weekend studio reset: clearing the desk and letting the late afternoon sun in.',
    image: require('../../../assets/feed_01.png'),
  },
];

export default function DraftsQueueScreen({
  onBack,
  onEdit,
  onPublish,
  onToggleTheme,
}: DraftsQueueScreenProps) {
  const [activeTab, setActiveTab] = useState<'scheduled' | 'drafts'>(
    'scheduled'
  );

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
          <Text style={styles.headerTitle}>Drafts &amp; Queue</Text>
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
            style={[styles.tab, activeTab === 'scheduled' && styles.tabActive]}
            onPress={() => setActiveTab('scheduled')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'scheduled' && styles.tabTextActive,
              ]}
            >
              Scheduled (2)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'drafts' && styles.tabActive]}
            onPress={() => setActiveTab('drafts')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'drafts' && styles.tabTextActive,
              ]}
            >
              Drafts (3)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Scheduled Cards */}
        <View style={styles.list}>
          {SCHEDULED_POSTS.map((post) => (
            <View key={post.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.timeBadge}>
                  <Clock color="#0369A1" size={13} strokeWidth={2} />
                  <Text style={styles.timeText}>{post.time}</Text>
                </View>
                <TouchableOpacity activeOpacity={0.7}>
                  <MoreHorizontal color={colors.textSecondary} size={18} />
                </TouchableOpacity>
              </View>

              <View style={styles.cardBody}>
                <Image
                  source={post.image}
                  style={styles.thumb}
                  resizeMode="cover"
                />
                <Text style={styles.caption} numberOfLines={3}>
                  {post.caption}
                </Text>
              </View>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={onEdit}
                  activeOpacity={0.8}
                >
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.publishButton}
                  onPress={onPublish}
                  activeOpacity={0.85}
                >
                  <Text style={styles.publishText}>Publish Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Unscheduled Drafts */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>UNSCHEDULED DRAFTS</Text>

          <View style={styles.draftRow}>
            <Image
              source={require('../../../assets/feed_02.png')}
              style={styles.draftThumb}
              resizeMode="cover"
            />
            <View style={styles.draftInfo}>
              <Text style={styles.draftTitle}>Coastal 10K splits</Text>
              <Text style={styles.draftMeta}>Edited 3h ago</Text>
            </View>
            <TouchableOpacity
              style={styles.resumeButton}
              onPress={onEdit}
              activeOpacity={0.8}
            >
              <Text style={styles.resumeText}>Resume</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
    paddingBottom: spacing.xl,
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
  list: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    gap: spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#E0F2FE',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0369A1',
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
  },
  caption: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: 4,
  },
  editButton: {
    flex: 1,
    height: 38,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  publishButton: {
    flex: 1,
    height: 38,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishText: {
    ...typography.caption,
    color: colors.buttonText,
  },
  section: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  draftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.sm,
  },
  draftThumb: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
  },
  draftInfo: {
    flex: 1,
    gap: 2,
  },
  draftTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  draftMeta: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  resumeButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  resumeText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
});
