import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Check,
  Contrast,
  Film,
  Search,
  Sparkles,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';

interface TemplatesEffectsScreenProps {
  previewMediaUri?: string | null;
  initialTab?: 'templates' | 'effects';
  onBack?: () => void;
  onUseTemplate?: (templateUri?: string) => void;
  onApplyEffect?: (overlayColor: string | null) => void;
  onToggleTheme?: () => void;
}

interface DynamicTemplate {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  mediaUri: string;
  isVideo: boolean;
}

const COLOR_EFFECTS = [
  { id: 'none', name: 'Original', desc: 'Natural tones', overlay: null, swatch: '#D6CFCB' },
  { id: 'warm', name: 'Warm Film', desc: 'Cozy amber glow', overlay: 'rgba(255, 160, 90, 0.22)', swatch: '#F59E0B' },
  { id: 'teal', name: 'Cool Teal', desc: 'Crisp cinema teal', overlay: 'rgba(0, 128, 120, 0.22)', swatch: '#0D9488' },
  { id: 'noir', name: 'Mono Noir', desc: 'High-contrast dark', overlay: 'rgba(20, 20, 20, 0.42)', swatch: '#27272A' },
  { id: 'rosy', name: 'Soft Rosy', desc: 'Gentle blush tint', overlay: 'rgba(232, 120, 140, 0.22)', swatch: '#EC4899' },
  { id: 'gold', name: 'Golden Hour', desc: 'Sunset warmth', overlay: 'rgba(255, 195, 65, 0.22)', swatch: '#EAB308' },
  { id: 'neon', name: 'Cyber Neon', desc: 'Electric magenta', overlay: 'rgba(168, 85, 247, 0.26)', swatch: '#A855F7' },
  { id: 'tokyo', name: 'Tokyo Night', desc: 'Deep indigo vibe', overlay: 'rgba(30, 58, 138, 0.28)', swatch: '#1E3A8A' },
  { id: 'emerald', name: 'Emerald Luxe', desc: 'Rich forest green', overlay: 'rgba(16, 185, 129, 0.22)', swatch: '#10B981' },
  { id: 'sepia', name: 'Vintage Sepia', desc: 'Classic retro print', overlay: 'rgba(146, 64, 14, 0.26)', swatch: '#92400E' },
  { id: 'lavender', name: 'Dreamy Mist', desc: 'Soft pastel haze', overlay: 'rgba(196, 181, 253, 0.26)', swatch: '#8B5CF6' },
  { id: 'coral', name: 'Sunset Coral', desc: 'Vibrant Kanso glow', overlay: 'rgba(244, 63, 94, 0.22)', swatch: '#F43F5E' },
] as const;

function isVideoUri(uri: string): boolean {
  const lower = uri.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.endsWith('.mp4') ||
    lower.endsWith('.mov') ||
    lower.endsWith('.webm')
  );
}

export default function TemplatesEffectsScreen({
  previewMediaUri,
  initialTab = 'templates',
  onBack,
  onUseTemplate,
  onApplyEffect,
  onToggleTheme,
}: TemplatesEffectsScreenProps) {
  const [activeTab, setActiveTab] = useState<'templates' | 'effects'>(initialTab);
  const [templates, setTemplates] = useState<DynamicTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEffectId, setSelectedEffectId] = useState<string>('none');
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
        const query = email ? `?email=${encodeURIComponent(email)}` : '';
        const res = await apiRequest<{
          posts: Array<{
            id: string;
            type?: string;
            caption?: string | null;
            imageUrl: string;
            imageUrls?: string[];
            likesCount?: number;
            author?: { username?: string | null } | null;
          }>;
        }>(`/api/posts${query}`);
        if (!active) return;
        const list = res.data?.posts || [];
        const mapped: DynamicTemplate[] = [];
        for (const p of list) {
          let uri = p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls[0] : p.imageUrl;
          if (uri && uri.trim().startsWith('{')) {
            try {
              const parsed = JSON.parse(uri) as { remix?: boolean; mediaUri?: string };
              if (parsed.remix && parsed.mediaUri) uri = parsed.mediaUri;
            } catch {
              // ignore
            }
          }
          if (!uri || uri.startsWith('blob:')) continue;
          const isVid = isVideoUri(uri);
          mapped.push({
            id: p.id,
            title: (p.caption || 'Reel Template').trim().slice(0, 28) || 'Reel Template',
            subtitle: `@${p.author?.username || 'creator'} · ${p.likesCount ?? 0} likes`,
            badge: isVid ? 'Video · 0:30' : 'Photo Cut',
            mediaUri: uri,
            isVideo: isVid,
          });
        }
        setTemplates(mapped);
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

  const filteredTemplates = searchQuery.trim()
    ? templates.filter((t) =>
        `${t.title} ${t.subtitle}`.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : templates;

  const featured = filteredTemplates[0] || null;
  const gridItems = filteredTemplates.slice(1);

  const renderMedia = (item: DynamicTemplate) =>
    item.isVideo && Platform.OS === 'web' ? (
      React.createElement('video', {
        src: item.mediaUri,
        muted: true,
        playsInline: true,
        style: {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          backgroundColor: '#1F1B17',
        },
      })
    ) : item.isVideo ? (
      <View
        style={{
          flex: 1,
          backgroundColor: '#1F1B17',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Film color="#FFFFFF" size={28} strokeWidth={1.7} />
      </View>
    ) : (
      <Image
        source={{ uri: item.mediaUri }}
        style={styles.fullImage}
        resizeMode="cover"
      />
    );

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
          <Text style={styles.headerTitle}>Templates &amp; Effects</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Segmented Tabs */}
        <View style={styles.tabTrack}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'templates' && styles.tabActive]}
            onPress={() => setActiveTab('templates')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'templates' && styles.tabTextActive,
              ]}
            >
              Templates
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'effects' && styles.tabActive]}
            onPress={() => setActiveTab('effects')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'effects' && styles.tabTextActive,
              ]}
            >
              Color &amp; AR
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'templates' ? (
          <>
            {/* Search Templates */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                backgroundColor: '#FCF2EB',
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: 12,
                paddingHorizontal: 12,
                height: 42,
              }}
            >
              <Search color={colors.textSecondary} size={16} strokeWidth={2} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search templates..."
                placeholderTextColor={colors.textSecondary}
                style={{
                  flex: 1,
                  fontSize: 13.5,
                  color: colors.textPrimary,
                }}
              />
            </View>

            {loading ? (
              <View style={{ paddingVertical: 48, alignItems: 'center' }}>
                <ActivityIndicator color={colors.primary} size="large" />
              </View>
            ) : !featured ? (
              <View style={{ paddingVertical: 48, alignItems: 'center', gap: 8 }}>
                <Film color={colors.textSecondary} size={30} strokeWidth={1.6} />
                <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
                  No templates found
                </Text>
              </View>
            ) : (
              <>
                {/* Featured Template Card */}
                <View style={styles.featuredCard}>
                  <View style={styles.featuredImageBox}>
                    {renderMedia(featured)}
                    <View style={styles.clipBadge}>
                      <Text style={styles.clipBadgeText}>{featured.badge}</Text>
                    </View>
                  </View>

                  <View style={styles.featuredFooter}>
                    <View style={styles.featuredMeta}>
                      <Text style={styles.featuredTitle} numberOfLines={1}>
                        {featured.title}
                      </Text>
                      <Text style={styles.featuredSubtitle} numberOfLines={1}>
                        {featured.subtitle}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.useButton}
                      onPress={() => {
                        onUseTemplate?.(featured.mediaUri);
                        if (!onUseTemplate) onBack?.();
                      }}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.useText}>Use</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* 2-Column Templates Grid */}
                {gridItems.length > 0 ? (
                  <View style={styles.gridRow}>
                    {gridItems.map((item) => (
                      <TouchableOpacity
                        key={item.id}
                        style={styles.smallCard}
                        onPress={() => {
                          onUseTemplate?.(item.mediaUri);
                          if (!onUseTemplate) onBack?.();
                        }}
                        activeOpacity={0.85}
                      >
                        <View style={styles.smallImageBox}>
                          {renderMedia(item)}
                          <View style={styles.clipBadge}>
                            <Text style={styles.clipBadgeText}>{item.badge}</Text>
                          </View>
                        </View>
                        <View style={styles.smallFooter}>
                          <Text style={styles.smallTitle} numberOfLines={1}>
                            {item.title}
                          </Text>
                          <Text style={styles.smallSubtitle} numberOfLines={1}>
                            {item.subtitle}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                ) : null}
              </>
            )}
          </>
        ) : (
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {COLOR_EFFECTS.map((effect) => {
                const isSelected = selectedEffectId === effect.id;
                return (
                  <TouchableOpacity
                    key={effect.id}
                    onPress={() => setSelectedEffectId(effect.id)}
                    activeOpacity={0.85}
                    style={{
                      width: '48.2%',
                      backgroundColor: '#FCF2EB',
                      borderWidth: isSelected ? 2 : 1,
                      borderColor: isSelected ? colors.primary : colors.border,
                      borderRadius: 14,
                      padding: 12,
                      gap: 8,
                    }}
                  >
                    <View
                      style={{
                        height: 82,
                        borderRadius: 10,
                        backgroundColor: effect.swatch,
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      {previewMediaUri ? (
                        isVideoUri(previewMediaUri) && Platform.OS === 'web' ? (
                          React.createElement('video', {
                            src: previewMediaUri,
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
                        ) : !isVideoUri(previewMediaUri) ? (
                          <Image
                            source={{ uri: previewMediaUri }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%',
                            }}
                            resizeMode="cover"
                          />
                        ) : null
                      ) : (
                        <Sparkles color="#FFFFFF" size={24} strokeWidth={1.8} />
                      )}
                      {effect.overlay ? (
                        <View
                          pointerEvents="none"
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: effect.overlay,
                          }}
                        />
                      ) : null}
                      {isSelected ? (
                        <View
                          style={{
                            position: 'absolute',
                            top: 6,
                            right: 6,
                            width: 22,
                            height: 22,
                            borderRadius: 11,
                            backgroundColor: colors.primary,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Check color="#FFFFFF" size={13} strokeWidth={2.5} />
                        </View>
                      ) : null}
                    </View>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: colors.textPrimary }}>
                      {effect.name}
                    </Text>
                    <Text style={{ fontSize: 11.5, color: colors.textSecondary }}>
                      {effect.desc}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              style={[styles.useButton, { height: 46, borderRadius: 12 }]}
              onPress={() => {
                const chosen = COLOR_EFFECTS.find((e) => e.id === selectedEffectId);
                onApplyEffect?.(chosen?.overlay ?? null);
                setToast({
                  visible: true,
                  message: `${chosen?.name || 'Original'} effect applied!`,
                  type: 'success',
                });
                setTimeout(() => onBack?.(), 500);
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.useText}>Apply Effect</Text>
            </TouchableOpacity>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  tabText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
  },
  featuredCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  featuredImageBox: {
    width: '100%',
    aspectRatio: 1.45,
    position: 'relative',
    backgroundColor: '#F6ECE6',
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
  clipBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  clipBadgeText: {
    ...typography.mono,
    fontSize: 10,
    color: '#FFFFFF',
  },
  featuredFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.sm,
  },
  featuredMeta: {
    flex: 1,
    gap: 2,
  },
  featuredTitle: {
    ...typography.button,
    fontSize: 15,
    color: colors.textPrimary,
  },
  featuredSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  useButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 18,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  useText: {
    ...typography.caption,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  smallCard: {
    width: '48.2%',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  smallImageBox: {
    width: '100%',
    aspectRatio: 0.78,
    position: 'relative',
    backgroundColor: '#F6ECE6',
  },
  smallFooter: {
    padding: spacing.sm,
    gap: 2,
  },
  smallTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  smallSubtitle: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
});
