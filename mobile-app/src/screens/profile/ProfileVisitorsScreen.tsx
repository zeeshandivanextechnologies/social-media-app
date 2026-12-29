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
import { ArrowLeft, Check, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface VisitorItem {
  id: string;
  name: string;
  meta: string;
  avatar: any;
  isFollowing: boolean;
}

const INITIAL_VISITORS: VisitorItem[] = [
  {
    id: 'v1',
    name: 'Sophia Wilson',
    meta: '@sophia.studio · 18m ago',
    avatar: require('../../../assets/user_04.jpg'),
    isFollowing: true,
  },
  {
    id: 'v2',
    name: 'Daniel Smith',
    meta: '@daniel.roast · 2h ago',
    avatar: require('../../../assets/user_03.jpg'),
    isFollowing: false,
  },
  {
    id: 'v3',
    name: 'Olivia Martin',
    meta: '@olivia.m · Yesterday',
    avatar: require('../../../assets/user_02.jpg'),
    isFollowing: true,
  },
];

interface ProfileVisitorsScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
}

export default function ProfileVisitorsScreen({
  onBack,
  onOpenProfile,
}: ProfileVisitorsScreenProps) {
  const [historyEnabled, setHistoryEnabled] = useState(true);
  const [visitors, setVisitors] = useState(INITIAL_VISITORS);

  const toggleFollow = (id: string) => {
    setVisitors((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFollowing: !item.isFollowing } : item,
      ),
    );
  };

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
          <Text style={styles.headerTitle}>Profile Visitors</Text>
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
        {/* Profile View History Card */}
        <TouchableOpacity
          style={styles.historyCard}
          onPress={() => setHistoryEnabled((prev) => !prev)}
          activeOpacity={0.8}
        >
          <View style={styles.rowInfo}>
            <Text style={styles.historyTitle}>Profile View History</Text>
            <Text style={styles.rowSubtitle}>
              Only visible to you for the last 30 days
            </Text>
          </View>
          <View
            style={[
              styles.checkbox,
              historyEnabled && styles.checkboxSelected,
            ]}
          >
            {historyEnabled && (
              <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
            )}
          </View>
        </TouchableOpacity>

        {/* 2 KPI Cards */}
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Last 7 Days</Text>
            <Text style={styles.kpiValue}>1,284</Text>
            <Text style={styles.kpiDeltaGreen}>+18% vs prior</Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Non-Followers</Text>
            <Text style={styles.kpiValue}>42%</Text>
            <Text style={styles.kpiDeltaMuted}>From Explore</Text>
          </View>
        </View>

        {/* RECENT VISITORS */}
        <Text style={styles.sectionLabel}>RECENT VISITORS</Text>
        <View style={styles.groupCard}>
          {visitors.map((visitor, index) => {
            const isLast = index === visitors.length - 1;
            return (
              <View
                key={visitor.id}
                style={[styles.visitorRow, !isLast && styles.rowBorder]}
              >
                <TouchableOpacity
                  style={styles.visitorLeft}
                  onPress={onOpenProfile}
                  activeOpacity={0.75}
                >
                  <Image source={visitor.avatar} style={styles.avatar} />
                  <View style={styles.rowInfo}>
                    <Text style={styles.name}>{visitor.name}</Text>
                    <Text style={styles.rowSubtitle}>{visitor.meta}</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={
                    visitor.isFollowing ? styles.followingBtn : styles.followBtn
                  }
                  onPress={() => toggleFollow(visitor.id)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={
                      visitor.isFollowing
                        ? styles.followingText
                        : styles.followText
                    }
                  >
                    {visitor.isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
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
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 14,
  },
  historyTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowInfo: {
    flex: 1,
    marginRight: 10,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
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
  kpiRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  kpiLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  kpiValue: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.4,
  },
  kpiDeltaGreen: {
    marginTop: 4,
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1E7F34',
  },
  kpiDeltaMuted: {
    marginTop: 4,
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  visitorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  visitorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
  },
  name: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  followingBtn: {
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  followingText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  followBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  followText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
