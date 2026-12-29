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
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

type TabKey = 'all' | 'stories' | 'comments';

interface MentionsNotificationsScreenProps {
  onBack?: () => void;
  onAddToStory?: () => void;
  onOpenProfile?: () => void;
  onOpenPost?: () => void;
  onToggleTheme?: () => void;
}

export default function MentionsNotificationsScreen({
  onBack,
  onAddToStory,
  onOpenProfile,
  onOpenPost,
  onToggleTheme,
}: MentionsNotificationsScreenProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  const showStoryRow = activeTab === 'all' || activeTab === 'stories';
  const showCommentRow = activeTab === 'all' || activeTab === 'comments';
  const showTagRow = activeTab === 'all';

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
          <Text style={styles.headerTitle}>Mentions &amp; Tags</Text>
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
        {/* Segmented Tabs */}
        <View style={styles.tabBar}>
          {(['all', 'stories', 'comments'] as TabKey[]).map((tab) => {
            const isActive = activeTab === tab;
            const label =
              tab === 'all'
                ? 'All'
                : tab === 'stories'
                  ? 'Stories'
                  : 'Comments';
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabItem, isActive && styles.tabItemActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.tabText, isActive && styles.tabTextActive]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Mentions List */}
        <View style={styles.card}>
          {showStoryRow && (
            <View style={styles.row}>
              <TouchableOpacity onPress={onOpenProfile} activeOpacity={0.8}>
                <Image
                  source={require('../../../assets/user_04.jpg')}
                  style={styles.avatar}
                  resizeMode="cover"
                />
              </TouchableOpacity>

              <View style={styles.bodyCol}>
                <Text style={styles.rowText}>
                  <Text style={styles.bold}>sophia.studio</Text> mentioned{' '}
                  <Text style={styles.mention}>@alex.morgan</Text> in her story.{' '}
                  <Text style={styles.timeText}>25m</Text>
                </Text>
                <TouchableOpacity
                  style={styles.storyBtn}
                  onPress={onAddToStory}
                  activeOpacity={0.8}
                >
                  <Text style={styles.storyBtnText}>Add to Your Story</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={onAddToStory} activeOpacity={0.85}>
                <Image
                  source={require('../../../assets/feed_02.png')}
                  style={styles.thumb}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            </View>
          )}

          {showCommentRow && (
            <TouchableOpacity
              style={[styles.row, showStoryRow && styles.rowDivider]}
              onPress={onOpenPost}
              activeOpacity={0.75}
            >
              <Image
                source={require('../../../assets/user_03.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.bodyCol}>
                <Text style={styles.rowText}>
                  <Text style={styles.bold}>daniel.roast</Text> mentioned{' '}
                  <Text style={styles.mention}>@alex.morgan</Text> in a comment:
                  &quot;Bring your 35mm!&quot;{' '}
                  <Text style={styles.timeText}>1h</Text>
                </Text>
              </View>
              <Image
                source={require('../../../assets/onboarding_03.png')}
                style={styles.thumb}
                resizeMode="cover"
              />
            </TouchableOpacity>
          )}

          {showTagRow && (
            <TouchableOpacity
              style={[
                styles.row,
                (showStoryRow || showCommentRow) && styles.rowDivider,
              ]}
              onPress={onOpenPost}
              activeOpacity={0.75}
            >
              <Image
                source={require('../../../assets/user_02.jpg')}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.bodyCol}>
                <Text style={styles.rowText}>
                  <Text style={styles.bold}>olivia.m</Text> tagged you in a
                  photo from Kyoto. <Text style={styles.timeText}>1d</Text>
                </Text>
              </View>
              <Image
                source={require('../../../assets/feed_01.png')}
                style={styles.thumb}
                resizeMode="cover"
              />
            </TouchableOpacity>
          )}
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
    paddingTop: 14,
    paddingBottom: 32,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 3,
    marginBottom: 18,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabItemActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
    marginTop: 2,
  },
  bodyCol: {
    flex: 1,
  },
  rowText: {
    fontSize: 12.5,
    color: colors.textPrimary,
    lineHeight: 17,
  },
  bold: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  mention: {
    fontWeight: '700',
    color: colors.primary,
  },
  timeText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  storyBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginTop: 8,
  },
  storyBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  thumb: {
    width: 40,
    height: 46,
    borderRadius: 8,
    marginTop: 2,
  },
});
