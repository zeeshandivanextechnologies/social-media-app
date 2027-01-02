import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast, Film, Info, Trash2 } from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

interface DraftPost {
  id: string;
  imageUrl: string;
  caption: string | null;
  createdAt: string;
}

function formatTimeAgo(iso: string): string {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function isVideoUri(uri: string): boolean {
  const lower = uri.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.endsWith('.mp4') ||
    lower.endsWith('.mov') ||
    lower.endsWith('.webm') ||
    lower.startsWith('file://')
  );
}

interface ReelDraftsScreenProps {
  onBack?: () => void;
  onOpenDraft?: () => void;
}

export default function ReelDraftsScreen({
  onBack,
  onOpenDraft,
}: ReelDraftsScreenProps) {
  const [drafts, setDrafts] = useState<DraftPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleting, setDeleting] = useState(false);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0 || deleting) return;
    setDeleting(true);
    try {
      await Promise.all(
        selectedIds.map((id) =>
          apiRequest(`/api/posts/${id}`, { method: 'DELETE' })
        )
      );
      setDrafts((prev) => prev.filter((d) => !selectedIds.includes(d.id)));
      setSelectedIds([]);
      setSelectMode(false);
    } catch {
      // Keep current list on error
    } finally {
      setDeleting(false);
    }
  };

  const loadDrafts = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const email = getAuthSession().email || getAuthSession().user?.email || '';
      const q = email ? `&email=${encodeURIComponent(email)}` : '';
      const res = await apiRequest<{ posts: DraftPost[] }>(
        `/api/posts?type=draft${q}`
      );
      setDrafts(res.data?.posts || []);
    } catch {
      // Keep current state
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDrafts();
  }, [loadDrafts]);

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
          <Text style={styles.headerTitle}>Reel Drafts</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setSelectMode((prev) => !prev);
              setSelectedIds([]);
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.selectText}>
              {selectMode ? 'Cancel' : 'Select'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadDrafts(true)}
            tintColor={colors.primary}
          />
        }
      >
        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Info
            color="#1D639A"
            size={17}
            strokeWidth={2}
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>
            Drafts are saved safely in your Kanso account so you can edit and
            publish them anytime.
          </Text>
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>SAVED DRAFTS</Text>
          <Text style={styles.countText}>
            {drafts.length} {drafts.length === 1 ? 'draft' : 'drafts'}
          </Text>
        </View>

        {/* 3-Column Portrait Grid */}
        {loading ? (
          <View style={{ paddingVertical: 48, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : drafts.length === 0 ? (
          <View style={{ paddingVertical: 48, alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: colors.textPrimary }}>
              No saved drafts
            </Text>
            <Text style={{ fontSize: 13, color: colors.textSecondary }}>
              Save a reel or post as draft to see it here.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {drafts.map((draft) => {
              const isVid = isVideoUri(draft.imageUrl);
              const isSelected = selectedIds.includes(draft.id);
              return (
                <TouchableOpacity
                  key={draft.id}
                  style={[
                    styles.gridItem,
                    isSelected && {
                      borderWidth: 2,
                      borderColor: colors.primary,
                    },
                  ]}
                  onPress={() =>
                    selectMode ? toggleSelect(draft.id) : onOpenDraft?.()
                  }
                  activeOpacity={0.85}
                >
                  {isVid ? (
                    Platform.OS === 'web' ? (
                      React.createElement('video', {
                        src: draft.imageUrl,
                        muted: true,
                        playsInline: true,
                        style: {
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          backgroundColor: '#1F1B17',
                        },
                      })
                    ) : (
                      <View
                        style={{
                          flex: 1,
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: '#1F1B17',
                        }}
                      >
                        <Film color="#FFFFFF" size={24} strokeWidth={1.8} />
                      </View>
                    )
                  ) : (
                    <Image
                      source={{ uri: draft.imageUrl }}
                      style={styles.gridImage}
                      resizeMode="cover"
                    />
                  )}
                  {selectMode ? (
                    <View
                      style={{
                        position: 'absolute',
                        top: 6,
                        right: 6,
                        width: 22,
                        height: 22,
                        borderRadius: 11,
                        backgroundColor: isSelected
                          ? colors.primary
                          : 'rgba(0,0,0,0.45)',
                        borderWidth: 1.5,
                        borderColor: '#FFFFFF',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {isSelected ? (
                        <Check color="#FFFFFF" size={13} strokeWidth={2.5} />
                      ) : null}
                    </View>
                  ) : null}
                  <View style={styles.bottomOverlay}>
                    <Text style={styles.draftTitle} numberOfLines={1}>
                      {draft.caption || 'Untitled draft'}
                    </Text>
                    <Text style={styles.draftTime} numberOfLines={1}>
                      {formatTimeAgo(draft.createdAt)}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>

      {selectMode && selectedIds.length > 0 ? (
        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: colors.border,
            backgroundColor: colors.background,
          }}
        >
          <TouchableOpacity
            onPress={handleDeleteSelected}
            disabled={deleting}
            activeOpacity={0.85}
            style={{
              height: 46,
              borderRadius: 10,
              backgroundColor: '#B91C1C',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Trash2 color="#FFFFFF" size={17} strokeWidth={2} />
            <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '700' }}>
              {deleting
                ? 'Deleting...'
                : `Delete Selected (${selectedIds.length})`}
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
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
  selectText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.primary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#E8F4FD',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 16,
  },
  infoIcon: {
    marginTop: 1,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: '#1D4E73',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  countText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  gridItem: {
    width: '32%',
    aspectRatio: 0.65,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#EAE1DC',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  durationBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(26, 21, 18, 0.78)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  durationText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(26, 21, 18, 0.72)',
    paddingHorizontal: 7,
    paddingVertical: 6,
  },
  draftTitle: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  draftTime: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 1,
  },
});
