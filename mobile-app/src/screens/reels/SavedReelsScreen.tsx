import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Bookmark, Contrast, Film } from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';

type FilterChip = 'all' | 'travel' | 'coffee' | 'design';

interface DynamicSavedReel {
  id: string;
  title: string;
  handle: string;
  mediaUri: string;
  isVideo: boolean;
  likesCount: number;
}

function isVideoUri(uri: string): boolean {
  const lower = uri.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.endsWith('.mp4') ||
    lower.endsWith('.mov') ||
    lower.endsWith('.webm')
  );
}

interface SavedReelsScreenProps {
  onBack?: () => void;
  onOpenReel?: () => void;
  onToggleTheme?: () => void;
}

export default function SavedReelsScreen({
  onBack,
  onOpenReel,
  onToggleTheme,
}: SavedReelsScreenProps) {
  const [activeChip, setActiveChip] = useState<FilterChip>('all');
  const [reels, setReels] = useState<DynamicSavedReel[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: ToastType }>({
    visible: false,
    message: '',
    type: 'info',
  });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ visible: true, message, type });
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const email = getAuthSession().email || getAuthSession().user?.email || '';
        const query = email ? `?email=${encodeURIComponent(email)}` : '';
        const [res, savedRes] = await Promise.all([
          apiRequest<{
            posts: Array<{
              id: string;
              type?: string;
              caption?: string | null;
              imageUrl: string;
              imageUrls?: string[];
              likesCount?: number;
              author?: { username?: string | null; fullName?: string | null } | null;
            }>;
          }>(`/api/posts${query}`),
          email
            ? apiRequest<{ postIds: string[] }>(`/api/posts/saved${query}`).catch(
                () => ({ data: { postIds: [] as string[] } })
              )
            : Promise.resolve({ data: { postIds: [] as string[] } }),
        ]);
        if (!active) return;
        const savedSet = new Set(savedRes.data?.postIds || []);
        const list = res.data?.posts || [];
        const mapped: DynamicSavedReel[] = [];
        for (const p of list) {
          if (!savedSet.has(p.id)) continue;
          let uri = p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls[0] : p.imageUrl;
          if (uri && uri.trim().startsWith('{')) {
            try {
              const parsed = JSON.parse(uri) as {
                remix?: boolean;
                mediaUri?: string;
                coverUri?: string;
              };
              if (parsed.coverUri) uri = parsed.coverUri;
              else if (parsed.mediaUri) uri = parsed.mediaUri;
            } catch {
              // ignore
            }
          }
          if (!uri || uri.startsWith('blob:')) continue;
          const isVid = isVideoUri(uri);
          if (isVid || p.type === 'reel') {
            mapped.push({
              id: p.id,
              title: (p.caption || 'Reel').trim() || 'Reel',
              handle: `@${p.author?.username || p.author?.fullName || 'user'}`,
              mediaUri: uri,
              isVideo: isVid,
              likesCount: p.likesCount ?? 0,
            });
          }
        }
        setReels(mapped);
      } catch {
        // leave empty on error
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const handleUnsave = async (postId: string) => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    if (!email) {
      showToast('Please sign in first', 'error');
      return;
    }
    const prevReels = reels;
    setReels((prev) => prev.filter((r) => r.id !== postId));
    try {
      await apiRequest(
        `/api/posts/saved?email=${encodeURIComponent(email)}&postId=${encodeURIComponent(postId)}`,
        { method: 'DELETE' }
      );
      showToast('Removed from saved reels', 'success');
    } catch {
      setReels(prevReels);
      showToast('Could not unsave reel', 'error');
    }
  };

  const filteredReels =
    activeChip === 'all'
      ? reels
      : reels.filter((r) => r.title.toLowerCase().includes(activeChip));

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
          <Text style={styles.headerTitle}>Saved Reels</Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>{filteredReels.length} saved</Text>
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
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {[
            { id: 'all' as FilterChip, label: 'All Reels' },
            { id: 'travel' as FilterChip, label: 'Travel' },
            { id: 'coffee' as FilterChip, label: 'Coffee' },
            { id: 'design' as FilterChip, label: 'Design' },
          ].map((chip) => {
            const isActive = activeChip === chip.id;
            return (
              <TouchableOpacity
                key={chip.id}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveChip(chip.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 2-Column Grid */}
        {loading ? (
          <View style={{ paddingVertical: 48, alignItems: 'center' }}>
            <ActivityIndicator color={colors.primary} size="large" />
          </View>
        ) : filteredReels.length === 0 ? (
          <View style={{ paddingVertical: 48, alignItems: 'center', gap: 8 }}>
            <Film color={colors.textSecondary} size={30} strokeWidth={1.6} />
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              No saved reels found
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {filteredReels.map((reel) => (
              <TouchableOpacity
                key={reel.id}
                style={styles.cardWrap}
                onPress={onOpenReel}
                activeOpacity={0.88}
              >
                <View style={[styles.card, { backgroundColor: '#1F1B17', overflow: 'hidden' }]}>
                  {reel.isVideo && Platform.OS === 'web' ? (
                    React.createElement('video', {
                      src: reel.mediaUri,
                      muted: true,
                      playsInline: true,
                      style: {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      },
                    })
                  ) : reel.isVideo ? (
                    <View
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Film color="#FFFFFF" size={28} strokeWidth={1.7} />
                    </View>
                  ) : (
                    <Image
                      source={{ uri: reel.mediaUri }}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                      }}
                      resizeMode="cover"
                    />
                  )}
                  <View style={styles.overlay}>
                    <View style={styles.topRow}>
                      <TouchableOpacity
                        onPress={() => handleUnsave(reel.id)}
                        activeOpacity={0.75}
                        accessibilityLabel="Unsave reel"
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <Bookmark
                          color="#FFFFFF"
                          size={16}
                          strokeWidth={2}
                          fill="#FFFFFF"
                        />
                      </TouchableOpacity>
                    </View>

                    <View>
                      <Text style={styles.reelTitle} numberOfLines={2}>
                        {reel.title}
                      </Text>
                      <View style={styles.metaRow}>
                        <Text style={styles.reelHandle} numberOfLines={1}>
                          {reel.handle}
                        </Text>
                        <Text style={styles.reelDuration}>
                          {reel.likesCount} likes
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  countPill: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F5C52',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: '#9BF0E1',
    borderColor: '#9BF0E1',
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  cardWrap: {
    width: '48.4%',
  },
  card: {
    aspectRatio: 0.68,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardImage: {
    borderRadius: 16,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 14, 12, 0.24)',
    justifyContent: 'space-between',
    padding: 10,
  },
  topRow: {
    alignItems: 'flex-end',
  },
  reelTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reelHandle: {
    fontSize: 10.5,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  reelDuration: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
