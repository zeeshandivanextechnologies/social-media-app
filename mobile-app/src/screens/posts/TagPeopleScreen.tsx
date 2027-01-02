import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Search, User, X } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';

export interface TaggedUser {
  id: string;
  fullName: string;
  username: string | null;
  avatarUrl: string | null;
}

interface TagPeopleScreenProps {
  imageUri?: string;
  initialTaggedIds?: string[];
  onBack?: () => void;
  onSave?: (taggedUsers: TaggedUser[]) => void;
  onToggleTheme?: () => void;
}

const PIN_POSITIONS = [
  { top: '30%' as const, left: '22%' as const },
  { top: '20%' as const, left: '52%' as const },
  { top: '58%' as const, left: '36%' as const },
  { top: '44%' as const, left: '16%' as const },
  { top: '68%' as const, left: '56%' as const },
];

export default function TagPeopleScreen({
  imageUri,
  initialTaggedIds = [],
  onBack,
  onSave,
  onToggleTheme,
}: TagPeopleScreenProps) {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [users, setUsers] = useState<TaggedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [taggedIds, setTaggedIds] = useState<string[]>(initialTaggedIds);
  const [pinCoords, setPinCoords] = useState<
    Record<string, { x: number; y: number }>
  >({});
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const frameSize = useRef({ width: 320, height: 280 });
  const dragStartRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    pointerX: number;
    pointerY: number;
  } | null>(null);

  const getPinPosition = (id: string, idx: number) => {
    if (pinCoords[id]) return pinCoords[id];
    const defaults = [
      { x: 22, y: 30 },
      { x: 52, y: 20 },
      { x: 36, y: 58 },
      { x: 16, y: 44 },
      { x: 56, y: 68 },
    ];
    return defaults[idx % defaults.length];
  };

  useEffect(() => {
    if (!draggingId) return;
    if (typeof window === 'undefined') return;

    const handleMove = (e: PointerEvent | MouseEvent) => {
      const ds = dragStartRef.current;
      if (!ds) return;
      const dx = e.clientX - ds.pointerX;
      const dy = e.clientY - ds.pointerY;
      const w = frameSize.current.width || 320;
      const h = frameSize.current.height || 280;
      const nextX = Math.max(2, Math.min(72, ds.startX + (dx / w) * 100));
      const nextY = Math.max(2, Math.min(86, ds.startY + (dy / h) * 100));
      setPinCoords((prev) => ({
        ...prev,
        [ds.id]: { x: nextX, y: nextY },
      }));
    };

    const handleUp = () => {
      dragStartRef.current = null;
      setDraggingId(null);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [draggingId]);

  useEffect(() => {
    const email = getAuthSession().email || getAuthSession().user?.email || '';
    const q = email ? `?email=${encodeURIComponent(email)}` : '';
    apiRequest<{ creators: TaggedUser[] }>(`/api/auth/suggested-creators${q}`)
      .then((res) => {
        setUsers(res.data?.creators || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const toggleTag = (id: string) => {
    setTaggedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      u.fullName.toLowerCase().includes(q) ||
      (u.username || '').toLowerCase().includes(q)
    );
  });

  const taggedUsers = users.filter((u) => taggedIds.includes(u.id));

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
          <Text style={styles.headerTitle}>Tag People</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.savePill}
            onPress={() => (onSave ? onSave(taggedUsers) : onBack?.())}
            activeOpacity={0.85}
          >
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        scrollEnabled={!draggingId}
      >
        {/* Photo with Floating Draggable Tags */}
        <View
          style={styles.imageWrapper}
          onLayout={(e) => {
            const { width, height } = e.nativeEvent.layout;
            if (width > 0 && height > 0) {
              frameSize.current = { width, height };
            }
          }}
        >
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.photo}
              resizeMode="cover"
            />
          ) : (
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <User color={colors.textSecondary} size={32} strokeWidth={1.6} />
              <Text style={styles.hintText}>No photo selected</Text>
            </View>
          )}

          {taggedUsers.map((item, idx) => {
            const pos = getPinPosition(item.id, idx);
            return (
              <View
                key={item.id}
                onStartShouldSetResponder={() => true}
                onResponderGrant={(e) => {
                  dragStartRef.current = {
                    id: item.id,
                    startX: pos.x,
                    startY: pos.y,
                    pointerX: e.nativeEvent.pageX,
                    pointerY: e.nativeEvent.pageY,
                  };
                  setDraggingId(item.id);
                }}
                onResponderMove={(e) => {
                  const ds = dragStartRef.current;
                  if (!ds || ds.id !== item.id) return;
                  const dx = e.nativeEvent.pageX - ds.pointerX;
                  const dy = e.nativeEvent.pageY - ds.pointerY;
                  const w = frameSize.current.width || 320;
                  const h = frameSize.current.height || 280;
                  const nextX = Math.max(2, Math.min(72, ds.startX + (dx / w) * 100));
                  const nextY = Math.max(2, Math.min(86, ds.startY + (dy / h) * 100));
                  setPinCoords((prev) => ({
                    ...prev,
                    [item.id]: { x: nextX, y: nextY },
                  }));
                }}
                onResponderRelease={() => {
                  dragStartRef.current = null;
                  setDraggingId(null);
                }}
                style={[
                  styles.tagPin,
                  {
                    top: `${pos.y}%`,
                    left: `${pos.x}%`,
                    cursor: draggingId === item.id ? 'grabbing' : 'grab',
                    userSelect: 'none',
                  } as object,
                ]}
              >
                <Text style={styles.tagPinText}>
                  @{item.username || item.fullName.split(' ')[0]}
                </Text>
                <TouchableOpacity
                  onPress={() => toggleTag(item.id)}
                  hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                >
                  <X color={colors.buttonText} size={12} strokeWidth={2.5} />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        <Text style={styles.hintText}>
          Drag tags anywhere on the photo to reposition them.
        </Text>

        {/* Search Input */}
        <View
          style={[
            styles.searchBox,
            isSearchFocused && styles.searchBoxFocused,
          ]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.75} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search people to tag..."
            placeholderTextColor="#6B7280"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </View>

        {/* Users List */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PEOPLE ON KANSO</Text>

          {loading ? (
            <View style={{ paddingVertical: 28, alignItems: 'center' }}>
              <ActivityIndicator color={colors.primary} size="large" />
            </View>
          ) : filtered.length === 0 ? (
            <Text style={[styles.hintText, { textAlign: 'center', paddingVertical: 16 }]}>
              No matching users found.
            </Text>
          ) : (
            <View style={styles.card}>
              {filtered.map((person, index) => {
                const isTagged = taggedIds.includes(person.id);
                const avatarUri =
                  person.avatarUrl && !person.avatarUrl.startsWith('blob:')
                    ? person.avatarUrl
                    : null;
                return (
                  <View
                    key={person.id}
                    style={[styles.row, index > 0 && styles.rowDivider]}
                  >
                    <View style={styles.userLeft}>
                      {avatarUri ? (
                        <Image
                          source={{ uri: avatarUri }}
                          style={styles.avatar}
                          resizeMode="cover"
                        />
                      ) : (
                        <View
                          style={[
                            styles.avatar,
                            { alignItems: 'center', justifyContent: 'center' },
                          ]}
                        >
                          <User
                            color={colors.textSecondary}
                            size={20}
                            strokeWidth={1.8}
                          />
                        </View>
                      )}
                      <View>
                        <Text style={styles.userName}>{person.fullName}</Text>
                        <Text style={styles.userHandle}>
                          @{person.username || 'user'}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={[
                        styles.actionPill,
                        isTagged
                          ? styles.actionPillTagged
                          : styles.actionPillAdd,
                      ]}
                      onPress={() => toggleTag(person.id)}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.actionText,
                          isTagged
                            ? styles.actionTextTagged
                            : styles.actionTextAdd,
                        ]}
                      >
                        {isTagged ? 'Tagged' : 'Add'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          )}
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  savePill: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  saveText: {
    ...typography.caption,
    color: colors.buttonText,
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1.15,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  tagPin: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(31, 27, 23, 0.85)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagPinText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.buttonText,
  },
  hintText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    ...typography.body,
    color: colors.textPrimary,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    gap: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  userLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  userName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  userHandle: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  actionPill: {
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  actionPillTagged: {
    backgroundColor: '#F7D8CE',
  },
  actionPillAdd: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionText: {
    ...typography.caption,
  },
  actionTextTagged: {
    color: colors.primary,
  },
  actionTextAdd: {
    color: colors.textPrimary,
  },
});
