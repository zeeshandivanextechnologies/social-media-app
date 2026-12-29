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
import { ArrowLeft, ChevronRight, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface NewFollowersScreenProps {
  onBack?: () => void;
  onOpenFollowRequests?: () => void;
  onOpenProfile?: () => void;
  onMessage?: () => void;
  onToggleTheme?: () => void;
}

export default function NewFollowersScreen({
  onBack,
  onOpenFollowRequests,
  onOpenProfile,
  onMessage,
  onToggleTheme,
}: NewFollowersScreenProps) {
  const [oliviaFollowing, setOliviaFollowing] = useState(false);
  const [danielFollowing, setDanielFollowing] = useState(true);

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
          <Text style={styles.headerTitle}>New Followers</Text>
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
        {/* Pending Follow Requests */}
        <TouchableOpacity
          style={styles.pendingCard}
          onPress={onOpenFollowRequests}
          activeOpacity={0.8}
        >
          <View style={styles.countCircle}>
            <Text style={styles.countText}>3</Text>
          </View>
          <View style={styles.pendingInfo}>
            <Text style={styles.rowTitle}>Pending Follow Requests</Text>
            <Text style={styles.rowSubtitle}>kenji.kyoto and 2 others</Text>
          </View>
          <ChevronRight color={colors.textSecondary} size={18} strokeWidth={2} />
        </TouchableOpacity>

        {/* Today */}
        <Text style={styles.sectionLabel}>TODAY</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../../assets/user_02.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Olivia Martin</Text>
              <Text style={styles.rowSubtitle}>
                Started following you · 3h
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.actionBtn,
                !oliviaFollowing && styles.actionBtnPrimary,
              ]}
              onPress={() => setOliviaFollowing((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.actionBtnText,
                  !oliviaFollowing && styles.actionBtnPrimaryText,
                ]}
              >
                {oliviaFollowing ? 'Following' : 'Follow Back'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowDivider]}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../../assets/user_03.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Daniel Smith</Text>
              <Text style={styles.rowSubtitle}>
                Started following you · 6h
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.actionBtn,
                !danielFollowing && styles.actionBtnPrimary,
              ]}
              onPress={() => setDanielFollowing((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.actionBtnText,
                  !danielFollowing && styles.actionBtnPrimaryText,
                ]}
              >
                {danielFollowing ? 'Following' : 'Follow Back'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>

        {/* This Week */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          THIS WEEK
        </Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Sophia Wilson</Text>
              <Text style={styles.rowSubtitle}>
                Accepted your follow request · 2d
              </Text>
            </View>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={onMessage}
              activeOpacity={0.8}
            >
              <Text style={styles.actionBtnText}>Message</Text>
            </TouchableOpacity>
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
    paddingTop: 16,
    paddingBottom: 32,
  },
  pendingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 22,
  },
  countCircle: {
    width: 38,
    height: 38,
    borderRadius: 999,
    backgroundColor: '#9BF0E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  pendingInfo: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 22,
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
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 999,
  },
  rowInfo: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 1,
  },
  rowSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  actionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#F7EFEA',
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionBtnPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  actionBtnPrimaryText: {
    color: '#FFFFFF',
  },
});
