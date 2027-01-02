import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import * as ImagePicker from 'expo-image-picker';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Contrast,
  Film,
  Music,
  Search,
  Shapes,
  SlidersHorizontal,
  UserPlus,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';
import TagPeopleScreen, { TaggedUser } from '../posts/TagPeopleScreen';
import SelectCoverScreen from './SelectCoverScreen';

interface PublishReelScreenProps {
  mediaUri?: string;
  remixOriginalUri?: string | null;
  remixLayout?: 'side' | 'stack' | 'pip' | 'after';
  selectedAudio?: {
    trackName: string;
    artistName: string;
    previewUrl?: string;
  } | null;
  onBack?: () => void;
  onShare?: () => void;
  onSaveDraft?: () => void;
  onEditCover?: () => void;
  onOpenAudience?: () => void;
  onToggleTheme?: () => void;
}

function ReelCoverPreview({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  return (
    <VideoView
      style={styles.coverImage}
      player={player}
      contentFit="cover"
      nativeControls={false}
    />
  );
}

export default function PublishReelScreen({
  mediaUri,
  remixOriginalUri,
  remixLayout = 'side',
  selectedAudio,
  onBack,
  onShare,
  onSaveDraft,
  onOpenAudience,
  onToggleTheme,
}: PublishReelScreenProps) {
  const [caption, setCaption] = useState('');
  const [coverUri, setCoverUri] = useState<string | null>(null);
  const [isCaptionFocused, setIsCaptionFocused] = useState(false);
  const [shareToFeed, setShareToFeed] = useState(true);
  const [submitting, setSubmitting] = useState<'reel' | 'draft' | null>(null);
  const [showTagModal, setShowTagModal] = useState(false);
  const [taggedUsers, setTaggedUsers] = useState<TaggedUser[]>([]);
  const [showAudioModal, setShowAudioModal] = useState(false);
  const [showCoverModal, setShowCoverModal] = useState(false);
  const [currentAudio, setCurrentAudio] = useState(selectedAudio || null);

  useEffect(() => {
    setCurrentAudio(selectedAudio || null);
  }, [selectedAudio]);
  const [audioQuery, setAudioQuery] = useState('');
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioTracks, setAudioTracks] = useState<
    Array<{
      trackId: number;
      trackName: string;
      artistName: string;
      artworkUrl100?: string;
      previewUrl?: string;
    }>
  >([]);

  const searchAudioTracks = async (q: string) => {
    const term = q.trim() || 'lofi';
    const jamendoClientId = process.env.EXPO_PUBLIC_JAMENDO_CLIENT_ID;
    setAudioLoading(true);
    try {
      if (jamendoClientId) {
        const res = await fetch(
          `https://api.jamendo.com/v3.0/tracks/?client_id=${encodeURIComponent(jamendoClientId)}&format=json&limit=50&search=${encodeURIComponent(term)}`
        );
        const json = (await res.json()) as {
          results?: Array<{
            id: string;
            name: string;
            artist_name: string;
            image?: string;
            audio?: string;
          }>;
        };
        setAudioTracks(
          (json.results || []).map((t) => ({
            trackId: Number(t.id) || Date.now(),
            trackName: t.name,
            artistName: t.artist_name,
            artworkUrl100: t.image,
            previewUrl: t.audio,
          }))
        );
      } else {
        const res = await fetch(
          `https://itunes.apple.com/search?media=music&limit=50&term=${encodeURIComponent(term)}`
        );
        const json = (await res.json()) as {
          results?: Array<{
            trackId: number;
            trackName: string;
            artistName: string;
            artworkUrl100?: string;
            previewUrl?: string;
          }>;
        };
        setAudioTracks(json.results || []);
      }
    } catch {
      setAudioTracks([]);
    } finally {
      setAudioLoading(false);
    }
  };
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: ToastType;
  }>({ visible: false, message: '', type: 'info' });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ visible: true, message, type });
  };

  const handlePickCover = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.75,
        base64: true,
      });
      if (!result.canceled && result.assets?.[0]) {
        const asset = result.assets[0];
        setCoverUri(
          asset.base64
            ? `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
            : asset.uri
        );
      }
    } catch {
      showToast('Could not pick cover image.', 'error');
    }
  };

  const handlePublish = async (type: 'reel' | 'draft') => {
    if (submitting) return;
    const email = getAuthSession().email || getAuthSession().user?.email;
    if (!email) {
      showToast('Please sign in to publish a reel.', 'error');
      return;
    }

    const finalMedia = mediaUri || coverUri;
    if (!finalMedia) {
      showToast('Please select a video or cover first.', 'info');
      return;
    }

    setSubmitting(type);
    try {
      const payloadImageUrl =
        remixOriginalUri && remixLayout !== 'after' && finalMedia
          ? JSON.stringify({
            remix: true,
            originalUri: remixOriginalUri,
            mediaUri: finalMedia,
            layout: remixLayout,
            ...(coverUri ? { coverUri } : {}),
          })
          : coverUri && finalMedia
            ? JSON.stringify({
              mediaUri: finalMedia,
              coverUri,
            })
            : finalMedia;
      await apiRequest('/api/posts', {
        method: 'POST',
        body: JSON.stringify({
          email,
          imageUrl: payloadImageUrl,
          caption: caption.trim(),
          type,
        }),
      });
      showToast(
        type === 'draft' ? 'Reel draft saved!' : 'Reel published!',
        'success'
      );
      setTimeout(() => {
        if (type === 'draft') {
          (onSaveDraft ?? onBack)?.();
        } else {
          (onShare ?? onBack)?.();
        }
      }, 650);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Unable to publish reel.',
        'error'
      );
    } finally {
      setSubmitting(null);
    }
  };

  const isVideoPreview =
    Boolean(mediaUri) &&
    !coverUri &&
    (mediaUri!.toLowerCase().startsWith('data:video/') ||
      mediaUri!.toLowerCase().endsWith('.mp4') ||
      mediaUri!.toLowerCase().endsWith('.mov') ||
      mediaUri!.toLowerCase().startsWith('file://'));

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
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
            <Text style={styles.headerTitle}>New Reel</Text>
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
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Cover + Caption Row */}
          <View style={styles.topRow}>
            <TouchableOpacity
              style={styles.coverBox}
              onPress={() => setShowCoverModal(true)}
              activeOpacity={0.85}
            >
              {coverUri ? (
                <Image
                  source={{ uri: coverUri }}
                  style={styles.coverImage}
                  resizeMode="cover"
                />
              ) : isVideoPreview ? (
                Platform.OS === 'web' ? (
                  React.createElement('video', {
                    src: mediaUri,
                    autoPlay: true,
                    muted: true,
                    loop: true,
                    playsInline: true,
                    style: {
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      backgroundColor: '#1F1B17',
                    },
                  })
                ) : (
                  <ReelCoverPreview uri={mediaUri!} />
                )
              ) : mediaUri ? (
                <Image
                  source={{ uri: mediaUri }}
                  style={styles.coverImage}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#1F1B17',
                  }}
                >
                  <Film color="#FFFFFF" size={26} strokeWidth={1.7} />
                </View>
              )}
              <View style={styles.editCoverBar}>
                <Text style={styles.editCoverText}>Edit cover</Text>
              </View>
            </TouchableOpacity>

            <View
              style={[
                styles.captionBox,
                isCaptionFocused && styles.captionBoxFocused,
              ]}
            >
              <TextInput
                style={styles.captionInput}
                value={caption}
                onChangeText={setCaption}
                placeholder="Write a caption..."
                placeholderTextColor="#6B7280"
                multiline
                textAlignVertical="top"
                onFocus={() => setIsCaptionFocused(true)}
                onBlur={() => setIsCaptionFocused(false)}
              />
            </View>
          </View>

          {/* Options Card */}
          <View style={styles.card}>
            <View style={styles.switchRow}>
              <View style={styles.switchText}>
                <Text style={styles.optionTitle}>Also share to Feed</Text>
                <Text style={styles.optionSubtitle}>
                  Show in your profile grid &amp; Home
                </Text>
              </View>
              <Switch
                value={shareToFeed}
                onValueChange={setShareToFeed}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <TouchableOpacity
              style={[styles.optionRow, styles.rowDivider]}
              onPress={() => {
                setShowAudioModal(true);
                if (audioTracks.length === 0) searchAudioTracks('');
              }}
              activeOpacity={0.75}
            >
              <View style={styles.optionLeft}>
                <Music color={colors.textPrimary} size={18} strokeWidth={1.75} />
                <Text style={styles.optionLabel}>Audio</Text>
              </View>
              <View style={styles.optionRight}>
                <Text style={styles.optionValue} numberOfLines={1}>
                  {currentAudio ? currentAudio.trackName : 'Original Audio'}
                </Text>
                <ChevronRight color={colors.textSecondary} size={16} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionRow, styles.rowDivider]}
              onPress={() => setShowTagModal(true)}
              activeOpacity={0.75}
            >
              <View style={styles.optionLeft}>
                <UserPlus
                  color={colors.textPrimary}
                  size={18}
                  strokeWidth={1.75}
                />
                <Text style={styles.optionLabel}>Tag people</Text>
              </View>
              <View style={styles.optionRight}>
                {taggedUsers.length > 0 ? (
                  <Text style={styles.optionValueAccent}>
                    {taggedUsers.length} tagged
                  </Text>
                ) : null}
                <ChevronRight color={colors.textSecondary} size={16} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionRow, styles.rowDivider]}
              activeOpacity={0.75}
            >
              <View style={styles.optionLeft}>
                <Shapes color={colors.textPrimary} size={18} strokeWidth={1.75} />
                <Text style={styles.optionLabel}>Topics (up to 3)</Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={16} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionRow, styles.rowDivider]}
              onPress={onOpenAudience}
              activeOpacity={0.75}
            >
              <View style={styles.optionLeft}>
                <SlidersHorizontal
                  color={colors.textPrimary}
                  size={18}
                  strokeWidth={1.75}
                />
                <Text style={styles.optionLabel}>
                  Remix &amp; Download settings
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={16} />
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.draftButton}
            onPress={() => handlePublish('draft')}
            disabled={Boolean(submitting)}
            activeOpacity={0.8}
          >
            <Text style={styles.draftText}>Save Draft</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareButton}
            onPress={() => handlePublish('reel')}
            disabled={Boolean(submitting)}
            activeOpacity={0.85}
          >
            <Text style={styles.shareText}>Share Reel</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Publishing Overlay Loader */}
      <Modal visible={Boolean(submitting)} transparent animationType="fade">
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(31, 27, 23, 0.48)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 16,
              paddingVertical: 24,
              paddingHorizontal: 32,
              alignItems: 'center',
              gap: 12,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <ActivityIndicator color={colors.primary} size="large" />
            <Text
              style={{
                fontSize: 15,
                fontWeight: '700',
                color: colors.textPrimary,
              }}
            >
              {submitting === 'draft'
                ? 'Saving draft...'
                : 'Publishing your reel...'}
            </Text>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showCoverModal}
        animationType="slide"
        onRequestClose={() => setShowCoverModal(false)}
      >
        <SelectCoverScreen
          mediaUri={coverUri || mediaUri}
          onBack={() => setShowCoverModal(false)}
          onDone={(pickedCover) => {
            if (pickedCover) setCoverUri(pickedCover);
            setShowCoverModal(false);
          }}
        />
      </Modal>

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
      />

      <Modal
        visible={showTagModal}
        animationType="slide"
        onRequestClose={() => setShowTagModal(false)}
      >
        <TagPeopleScreen
          imageUri={coverUri || (!isVideoPreview ? mediaUri : undefined)}
          initialTaggedIds={taggedUsers.map((u) => u.id)}
          onBack={() => setShowTagModal(false)}
          onSave={(selected) => {
            setTaggedUsers(selected);
            setShowTagModal(false);
          }}
        />
      </Modal>

      <Modal
        visible={showAudioModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAudioModal(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowAudioModal(false)}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0, 0, 0, 0.35)',
              justifyContent: 'flex-end',
            }}
          >
            <TouchableWithoutFeedback>
              <View
                style={{
                  backgroundColor: colors.surface,
                  borderTopLeftRadius: 24,
                  borderTopRightRadius: 24,
                  paddingHorizontal: 16,
                  paddingTop: 10,
                  paddingBottom: 24,
                  maxHeight: '78%',
                  gap: 12,
                }}
              >
                <View
                  style={{
                    alignSelf: 'center',
                    width: 40,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: '#D8C7C0',
                  }}
                />
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: '700',
                      color: colors.textPrimary,
                    }}
                  >
                    Audio
                  </Text>
                  <TouchableOpacity
                    onPress={() => setShowAudioModal(false)}
                    activeOpacity={0.7}
                  >
                    <X color={colors.textPrimary} size={20} />
                  </TouchableOpacity>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    backgroundColor: '#FCF2EB',
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 10,
                    paddingHorizontal: 12,
                  }}
                >
                  <Search color={colors.textSecondary} size={17} />
                  <TextInput
                    style={{
                      flex: 1,
                      paddingVertical: 10,
                      fontSize: 14,
                      color: colors.textPrimary,
                    }}
                    value={audioQuery}
                    onChangeText={(txt) => {
                      setAudioQuery(txt);
                      searchAudioTracks(txt);
                    }}
                    placeholder="Search music or artist..."
                    placeholderTextColor="#6B7280"
                  />
                </View>

                {audioLoading ? (
                  <View style={{ paddingVertical: 32, alignItems: 'center' }}>
                    <ActivityIndicator color={colors.primary} size="large" />
                  </View>
                ) : (
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                  >
                    {audioTracks.map((track, idx) => {
                      const isPicked = currentAudio?.trackName === track.trackName;
                      return (
                        <TouchableOpacity
                          key={track.trackId}
                          activeOpacity={0.75}
                          onPress={() => {
                            setCurrentAudio(track);
                            setShowAudioModal(false);
                          }}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 12,
                            paddingVertical: 10,
                            borderTopWidth: idx > 0 ? 1 : 0,
                            borderTopColor: '#F0E4DF',
                          }}
                        >
                          {track.artworkUrl100 ? (
                            <Image
                              source={{ uri: track.artworkUrl100 }}
                              style={{
                                width: 44,
                                height: 44,
                                borderRadius: 8,
                                backgroundColor: '#F6ECE6',
                              }}
                            />
                          ) : (
                            <View
                              style={{
                                width: 44,
                                height: 44,
                                borderRadius: 8,
                                backgroundColor: '#FCF2EB',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Music color={colors.primary} size={18} />
                            </View>
                          )}
                          <View style={{ flex: 1 }}>
                            <Text
                              style={{
                                fontSize: 14.5,
                                fontWeight: '600',
                                color: isPicked ? colors.primary : colors.textPrimary,
                              }}
                              numberOfLines={1}
                            >
                              {track.trackName}
                            </Text>
                            <Text
                              style={{ fontSize: 12, color: colors.textSecondary }}
                              numberOfLines={1}
                            >
                              {track.artistName}
                            </Text>
                          </View>
                          {isPicked ? (
                            <Check color={colors.primary} size={18} strokeWidth={2.5} />
                          ) : null}
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                )}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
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
  },
  topRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  coverBox: {
    width: 92,
    height: 110,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F6ECE6',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  editCoverBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    paddingVertical: 6,
    alignItems: 'center',
  },
  editCoverText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  captionBox: {
    flex: 1,
    minHeight: 112,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.sm,
  },
  captionBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  captionInput: {
    ...typography.body,
    color: colors.textPrimary,
    minHeight: 92,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.sm,
  },
  switchText: {
    flex: 1,
    gap: 2,
  },
  optionTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  optionSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  optionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  optionLabel: {
    ...typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  optionValue: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  optionValueAccent: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  draftButton: {
    flex: 1,
    minHeight: 46,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  draftText: {
    ...typography.button,
    color: colors.textPrimary,
  },
  shareButton: {
    flex: 1,
    minHeight: 46,
    backgroundColor: colors.primary,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareText: {
    ...typography.button,
    color: '#FFFFFF',
  },
});
