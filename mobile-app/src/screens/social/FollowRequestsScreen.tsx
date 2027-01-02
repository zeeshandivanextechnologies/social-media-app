import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, User } from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';

interface RequestItem {
  id: string;
  name: string;
  meta: string;
  avatarUrl: string | null;
}

interface FollowRequestsScreenProps {
  onBack?: () => void;
}

export default function FollowRequestsScreen({
  onBack,
}: FollowRequestsScreenProps) {
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: ToastType }>({
    visible: false,
    message: '',
    type: 'info',
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        if (!email) {
          setRequests([]);
          return;
        }
        const res = await apiRequest<{
          followers?: Array<{
            id: string;
            fullName: string | null;
            username: string | null;
            avatarUrl: string | null;
          }>;
          following?: Array<{ id: string }>;
        }>(`/api/auth/connections?email=${encodeURIComponent(email)}`);
        if (!active) return;
        const followingSet = new Set((res.data?.following || []).map((u) => u.id));
        const list = (res.data?.followers || [])
          .filter((u) => !followingSet.has(u.id))
          .map((u) => ({
            id: u.id,
            name: u.fullName || u.username || 'User',
            meta: `@${u.username || 'user'}`,
            avatarUrl:
              u.avatarUrl && !u.avatarUrl.startsWith('blob:') ? u.avatarUrl : null,
          }));
        setRequests(list);
      } catch {
        // leave empty
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const handleConfirm = async (id: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    if (!email) {
      setToast({ visible: true, message: 'Please sign in first', type: 'error' });
      return;
    }
    const target = requests.find((item) => item.id === id);
    const prevList = requests;
    setRequests((prev) => prev.filter((item) => item.id !== id));
    try {
      await apiRequest('/api/auth/toggle-follow', {
        method: 'POST',
        body: JSON.stringify({ followerEmail: email, targetUserId: id }),
      });
      setToast({
        visible: true,
        message: `${target?.name || 'User'} confirmed!`,
        type: 'success',
      });
    } catch {
      setRequests(prevList);
      setToast({ visible: true, message: 'Could not confirm request', type: 'error' });
    }
  };

  const handleDelete = async (id: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    if (!email) {
      setToast({ visible: true, message: 'Please sign in first', type: 'error' });
      return;
    }
    const prevList = requests;
    setRequests((prev) => prev.filter((item) => item.id !== id));
    try {
      await apiRequest('/api/auth/remove-follower', {
        method: 'POST',
        body: JSON.stringify({ email, targetUserId: id }),
      });
      setToast({ visible: true, message: 'Follow request deleted', type: 'info' });
    } catch {
      setRequests(prevList);
      setToast({ visible: true, message: 'Could not delete request', type: 'error' });
    }
  };

  const handleApproveAll = async () => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    if (!email) {
      setToast({ visible: true, message: 'Please sign in first', type: 'error' });
      return;
    }
    const prevList = requests;
    setRequests([]);
    try {
      await Promise.all(
        prevList.map((item) =>
          apiRequest('/api/auth/toggle-follow', {
            method: 'POST',
            body: JSON.stringify({ followerEmail: email, targetUserId: item.id }),
          })
        )
      );
      setToast({
        visible: true,
        message: 'All follow requests approved!',
        type: 'success',
      });
    } catch {
      setRequests(prevList);
      setToast({ visible: true, message: 'Could not approve all requests', type: 'error' });
    }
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
            <Text style={styles.countText}>{requests.length}</Text>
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
              onPress={handleApproveAll}
              activeOpacity={0.7}
            >
              <Text style={styles.approveAllText}>Approve All</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Requests Card */}
        {loading ? (
          <View style={{ paddingVertical: 56, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : requests.length > 0 ? (
          <View style={styles.groupCard}>
            {requests.map((item, index) => {
              const isLast = index === requests.length - 1;
              return (
                <View
                  key={item.id}
                  style={[styles.row, !isLast && styles.rowBorder]}
                >
                  {item.avatarUrl ? (
                    <Image source={{ uri: item.avatarUrl }} style={styles.avatar} />
                  ) : (
                    <View
                      style={[
                        styles.avatar,
                        {
                          backgroundColor: '#2A231F',
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                      ]}
                    >
                      <User color="#FFFFFF" size={18} strokeWidth={2} />
                    </View>
                  )}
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
                      onPress={() => handleConfirm(item.id)}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.confirmText}>Confirm</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.deleteBtn}
                      onPress={() => handleDelete(item.id)}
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
            <Text style={styles.emptyText}>No pending follow requests!</Text>
          </View>
        )}

        <Text style={styles.helperText}>
          Your account is set to private. Only approved followers can see your
          posts, stories, and highlights.
        </Text>
      </ScrollView>

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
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
