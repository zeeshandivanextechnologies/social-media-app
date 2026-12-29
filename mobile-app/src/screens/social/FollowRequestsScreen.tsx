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

interface RequestItem {
  id: string;
  name: string;
  meta: string;
  avatar: any;
}

const INITIAL_REQUESTS: RequestItem[] = [
  {
    id: 'r1',
    name: 'Elena Rostova',
    meta: '@elena.r · 2h ago',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: 'r2',
    name: 'Marcus Chen',
    meta: '@marcus.c · 5h ago',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'r3',
    name: 'Nora Lindqvist',
    meta: '@nora.l · 1d ago',
    avatar: require('../../../assets/user_02.jpg'),
  },
  {
    id: 'r4',
    name: 'Sora Sato',
    meta: '@sora.studio · 2d ago',
    avatar: require('../../../assets/user_01.jpg'),
  },
];

interface FollowRequestsScreenProps {
  onBack?: () => void;
}

export default function FollowRequestsScreen({
  onBack,
}: FollowRequestsScreenProps) {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  const removeRequest = (id: string) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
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
          <Text style={styles.headerTitle}>Follow Requests</Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>
              {requests.length === 4 ? '12' : requests.length}
            </Text>
          </View>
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
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Pending Requests</Text>
          {requests.length > 0 && (
            <TouchableOpacity
              onPress={() => setRequests([])}
              activeOpacity={0.7}
            >
              <Text style={styles.approveAllText}>Approve All</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Requests Card */}
        {requests.length > 0 ? (
          <View style={styles.groupCard}>
            {requests.map((item, index) => {
              const isLast = index === requests.length - 1;
              return (
                <View
                  key={item.id}
                  style={[styles.row, !isLast && styles.rowBorder]}
                >
                  <Image source={item.avatar} style={styles.avatar} />
                  <View style={styles.rowInfo}>
                    <Text style={styles.name} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text style={styles.meta} numberOfLines={1}>
                      {item.meta}
                    </Text>
                  </View>

                  <View style={styles.actions}>
                    <TouchableOpacity
                      style={styles.confirmBtn}
                      onPress={() => removeRequest(item.id)}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.confirmText}>Confirm</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.deleteBtn}
                      onPress={() => removeRequest(item.id)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.deleteText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>All follow requests cleared!</Text>
          </View>
        )}

        <Text style={styles.helperText}>
          Your account is set to private. Only approved followers can see your
          posts, stories, and highlights.
        </Text>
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
  countBadge: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 2,
  },
  countText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  approveAllText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 10,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  rowInfo: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    marginTop: 2,
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  confirmBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  confirmText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  deleteBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  deleteText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptyCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingVertical: 28,
    alignItems: 'center',
    marginBottom: 14,
  },
  emptyText: {
    fontSize: 13.5,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  helperText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
});
