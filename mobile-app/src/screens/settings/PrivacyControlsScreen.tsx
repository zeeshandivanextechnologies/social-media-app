import React, { useState } from 'react';
import {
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
  ChevronRight,
  Contrast,
  Lock,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface PrivacyControlsScreenProps {
  onBack?: () => void;
  onOpenComments?: () => void;
  onOpenTags?: () => void;
  onOpenStoryPrivacy?: () => void;
}

export default function PrivacyControlsScreen({
  onBack,
  onOpenComments,
  onOpenTags,
  onOpenStoryPrivacy,
}: PrivacyControlsScreenProps) {
  const [isPrivate, setIsPrivate] = useState(false);
  const [showActivity, setShowActivity] = useState(true);
  const [readReceipts, setReadReceipts] = useState(true);
  const [allowRequests, setAllowRequests] = useState(true);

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
          <Text style={styles.headerTitle}>Privacy Controls</Text>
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
        {/* Private Account Card */}
        <TouchableOpacity
          style={styles.privateCard}
          onPress={() => setIsPrivate((prev) => !prev)}
          activeOpacity={0.8}
        >
          <Lock
            color={colors.primary}
            size={19}
            strokeWidth={1.9}
            style={styles.lockIcon}
          />
          <View style={styles.rowInfo}>
            <Text style={styles.privateTitle}>Private Account</Text>
            <Text style={styles.rowSubtitle}>
              Only approved followers can see your posts and stories.
            </Text>
          </View>
          <View
            style={[styles.checkbox, isPrivate && styles.checkboxSelected]}
          >
            {isPrivate && (
              <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
            )}
          </View>
        </TouchableOpacity>

        {/* INTERACTIONS */}
        <Text style={styles.sectionLabel}>INTERACTIONS</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenComments}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Comments</Text>
              <Text style={styles.rowSubtitle}>Everyone</Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenTags}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Tags & Mentions</Text>
              <Text style={styles.rowSubtitle}>People you follow</Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={onOpenStoryPrivacy}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Story Replies & Sharing</Text>
              <Text style={styles.rowSubtitle}>Followers only</Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>
        </View>

        {/* PRESENCE & MESSAGES */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          PRESENCE & MESSAGES
        </Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setShowActivity((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Show Activity Status</Text>
              <Text style={styles.rowSubtitle}>
                Let mutuals see when you're active
              </Text>
            </View>
            <View
              style={[styles.checkbox, showActivity && styles.checkboxSelected]}
            >
              {showActivity && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setReadReceipts((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Read Receipts</Text>
              <Text style={styles.rowSubtitle}>
                Show when you've seen messages
              </Text>
            </View>
            <View
              style={[styles.checkbox, readReceipts && styles.checkboxSelected]}
            >
              {readReceipts && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setAllowRequests((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Allow Message Requests</Text>
              <Text style={styles.rowSubtitle}>
                Filter non-followers into Requests
              </Text>
            </View>
            <View
              style={[styles.checkbox, allowRequests && styles.checkboxSelected]}
            >
              {allowRequests && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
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
  privateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 22,
    gap: 10,
  },
  lockIcon: {
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  privateTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  sectionGap: {
    marginTop: 22,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowInfo: {
    flex: 1,
    marginRight: 12,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});
