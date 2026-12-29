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
  ChevronRight,
  Contrast,
  TrendingUp,
} from 'lucide-react-native';
import { colors } from '../../theme';
import ClearNotificationsModal from '../../components/ClearNotificationsModal';

interface NotificationsScreenProps {
  onBack?: () => void;
  onOpenFollowRequests?: () => void;
  onOpenProfile?: () => void;
  onOpenPost?: () => void;
}

export default function NotificationsScreen({
  onBack,
  onOpenFollowRequests,
  onOpenProfile,
  onOpenPost,
}: NotificationsScreenProps) {
  const [isFollowingOlivia, setIsFollowingOlivia] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);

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
          <Text style={styles.headerTitle}>Notifications</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <TouchableOpacity
            onPress={() => setShowClearModal(true)}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 13, fontWeight: '700', color: colors.primary }}>
              Clear
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Follow Requests Card */}
        <TouchableOpacity
          style={styles.requestsCard}
          onPress={onOpenFollowRequests}
          activeOpacity={0.8}
        >
          <View style={styles.requestsBadge}>
            <Text style={styles.requestsBadgeText}>3</Text>
          </View>
          <View style={styles.requestsInfo}>
            <Text style={styles.requestsTitle}>Follow Requests</Text>
            <Text style={styles.requestsSubtitle}>
              Approve or ignore requests
            </Text>
          </View>
          <ChevronRight
            color={colors.textSecondary}
            size={18}
            strokeWidth={2}
          />
        </TouchableOpacity>

        {/* TODAY */}
        <Text style={styles.sectionLabel}>TODAY</Text>

        <TouchableOpacity
          style={styles.row}
          onPress={onOpenPost}
          activeOpacity={0.75}
        >
          <Image
            source={require('../../../assets/user_04.jpg')}
            style={styles.avatar}
          />
          <Text style={styles.rowText}>
            <Text style={styles.bold}>sophia.studio</Text> liked your photo.{' '}
            <Text style={styles.time}>12m</Text>
          </Text>
          <Image
            source={require('../../../assets/feed_02.png')}
            style={styles.thumb}
            resizeMode="cover"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.row}
          onPress={onOpenPost}
          activeOpacity={0.75}
        >
          <Image
            source={require('../../../assets/user_03.jpg')}
            style={styles.avatar}
          />
          <Text style={styles.rowText}>
            <Text style={styles.bold}>daniel.roast</Text> mentioned you in a
            comment: "@alex.morgan bring your 35mm!"{' '}
            <Text style={styles.time}>1h</Text>
          </Text>
          <Image
            source={require('../../../assets/onboarding_03.png')}
            style={styles.thumb}
            resizeMode="cover"
          />
        </TouchableOpacity>

        <View style={styles.row}>
          <TouchableOpacity onPress={onOpenProfile} activeOpacity={0.75}>
            <Image
              source={require('../../../assets/user_02.jpg')}
              style={styles.avatar}
            />
          </TouchableOpacity>
          <Text style={styles.rowText}>
            <Text style={styles.bold}>olivia.m</Text> started following you.{' '}
            <Text style={styles.time}>3h</Text>
          </Text>
          <TouchableOpacity
            style={[
              styles.followButton,
              isFollowingOlivia && styles.followingButton,
            ]}
            onPress={() => setIsFollowingOlivia((prev) => !prev)}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.followButtonText,
                isFollowingOlivia && styles.followingButtonText,
              ]}
            >
              {isFollowingOlivia ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* THIS WEEK */}
        <Text style={[styles.sectionLabel, styles.weekLabel]}>THIS WEEK</Text>

        <TouchableOpacity
          style={styles.row}
          onPress={onOpenPost}
          activeOpacity={0.75}
        >
          <View style={styles.milestoneCircle}>
            <TrendingUp color="#0E4E47" size={20} strokeWidth={2.2} />
          </View>
          <Text style={styles.rowText}>
            Your Reel reached <Text style={styles.bold}>180K plays</Text> this
            week. <Text style={styles.time}>2d</Text>
          </Text>
          <Image
            source={require('../../../assets/feed_01.png')}
            style={styles.thumb}
            resizeMode="cover"
          />
        </TouchableOpacity>
      </ScrollView>

      <ClearNotificationsModal
        visible={showClearModal}
        onCancel={() => setShowClearModal(false)}
        onConfirm={() => setShowClearModal(false)}
      />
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
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  requestsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 18,
  },
  requestsBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3DCD4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  requestsBadgeText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  requestsInfo: {
    flex: 1,
  },
  requestsTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  requestsSubtitle: {
    marginTop: 1,
    fontSize: 12.5,
    color: colors.textSecondary,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 12,
  },
  weekLabel: {
    marginTop: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  milestoneCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#9BF3E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.textPrimary,
  },
  bold: {
    fontWeight: '700',
  },
  time: {
    color: colors.textSecondary,
    fontSize: 12.5,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  followButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  followingButton: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  followButtonText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  followingButtonText: {
    color: colors.textPrimary,
  },
});
