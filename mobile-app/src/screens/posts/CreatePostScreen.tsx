import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import {
  Accessibility,
  ArrowLeft,
  Camera,
  ChevronRight,
  Contrast,
  Film,
  Globe,
  ImagePlus,
  Layers,
  MapPin,
  Search,
  SlidersHorizontal,
  User,
  UserPlus,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';
import EditMediaScreen from './EditMediaScreen';
import TagPeopleScreen, { TaggedUser } from './TagPeopleScreen';

interface CreatePostScreenProps {
  onClose?: () => void;
  onPublish?: () => void;
  onSaveDraft?: () => void;
  onEditMedia?: () => void;
  onTagPeople?: () => void;
  onToggleTheme?: () => void;
}

interface SelectedMedia {
  id: string;
  uri: string;
  type?: 'image' | 'video';
}

export default function CreatePostScreen({
  onClose,
  onPublish,
  onSaveDraft,
  onEditMedia,
  onTagPeople,
  onToggleTheme,
}: CreatePostScreenProps) {
  const session = getAuthSession();
  const userAvatar =
    session.user?.avatarUrl && !session.user.avatarUrl.startsWith('blob:')
      ? session.user.avatarUrl
      : null;

  const [step, setStep] = useState<'select' | 'caption'>('select');
  const [showEditor, setShowEditor] = useState(false);
  const [showTagModal, setShowTagModal] = useState(false);
  const [taggedUsers, setTaggedUsers] = useState<TaggedUser[]>([]);
  const [mediaItems, setMediaItems] = useState<SelectedMedia[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationQuery, setLocationQuery] = useState('');
  const [locationResults, setLocationResults] = useState<
    Array<{ id: string; title: string; subtitle: string; full: string }>
  >([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [isCaptionFocused, setIsCaptionFocused] = useState(false);

  const searchLocations = async (q: string) => {
    const trimmed = q.trim();
    if (trimmed.length < 2) {
      setLocationResults([]);
      return;
    }
    setLocationLoading(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=8&q=${encodeURIComponent(trimmed)}`,
        { headers: { Accept: 'application/json' } }
      );
      const data = (await res.json()) as Array<{
        place_id: number;
        display_name: string;
        name?: string;
      }>;
      const mapped = (data || []).map((item) => {
        const parts = item.display_name.split(',').map((s) => s.trim());
        const title = item.name || parts[0] || item.display_name;
        const subtitle = parts.slice(1, 4).join(', ');
        const full = [title, parts[1]].filter(Boolean).join(', ');
        return {
          id: String(item.place_id),
          title,
          subtitle,
          full,
        };
      });
      setLocationResults(mapped);
    } catch {
      setLocationResults([]);
    } finally {
      setLocationLoading(false);
    }
  };
  const [submitting, setSubmitting] = useState<'post' | 'draft' | null>(null);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: ToastType;
  }>({ visible: false, message: '', type: 'info' });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ visible: true, message, type });
  };

  const handlePickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        allowsMultipleSelection: true,
        selectionLimit: 10,
        quality: 0.7,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const picked: SelectedMedia[] = await Promise.all(
          result.assets.map(async (asset, i) => {
            const isVideo = asset.type === 'video';
            let uri = asset.uri;
            if (!isVideo && asset.base64) {
              uri = `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`;
            } else if (isVideo && Platform.OS === 'web' && asset.uri.startsWith('blob:')) {
              try {
                const resp = await fetch(asset.uri);
                const blob = await resp.blob();
                uri = await new Promise<string>((resolve, reject) => {
                  const reader = new FileReader();
                  reader.onloadend = () => resolve(String(reader.result || asset.uri));
                  reader.onerror = () => reject(new Error('Failed to read video'));
                  reader.readAsDataURL(blob);
                });
              } catch {
                uri = asset.uri;
              }
            }
            return {
              id: `${Date.now()}-${i}`,
              type: isVideo ? 'video' : 'image',
              uri,
            };
          })
        );
        setMediaItems((prev) => {
          const next = [...prev, ...picked].slice(0, 10);
          setSelectedIndex(next.length - 1);
          return next;
        });
      }
    } catch {
      showToast('Could not open gallery.', 'error');
    }
  };

  const handleTakePhoto = async () => {
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) {
        showToast('Camera permission is required.', 'info');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images', 'videos'],
        allowsEditing: true,
        quality: 0.7,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        const asset = result.assets[0];
        const dataUri =
          asset.type !== 'video' && asset.base64
            ? `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
            : asset.uri;
        const item: SelectedMedia = {
          id: `${Date.now()}`,
          type: asset.type === 'video' ? 'video' : 'image',
          uri: dataUri,
        };
        setMediaItems((prev) => {
          const next = [...prev, item];
          setSelectedIndex(next.length - 1);
          return next;
        });
      }
    } catch {
      showToast('Camera is not available on this device.', 'info');
    }
  };

  const handleSubmit = async (type: 'post' | 'draft') => {
    if (submitting) return;
    const email = getAuthSession().email || getAuthSession().user?.email;
    if (!email) {
      showToast('Please sign in to create a post.', 'error');
      return;
    }

    const activeMedia = mediaItems[selectedIndex];
    if (!activeMedia) {
      showToast('Please select a photo first.', 'info');
      return;
    }

    setSubmitting(type);
    try {
      const imageUrls = mediaItems.map((m) => m.uri);
      await apiRequest('/api/posts', {
        method: 'POST',
        body: JSON.stringify({
          email,
          imageUrl: imageUrls[0],
          imageUrls,
          caption: caption.trim(),
          location: location.trim(),
          type,
        }),
      });
      showToast(
        type === 'draft' ? 'Draft saved!' : 'Post published!',
        'success'
      );
      setMediaItems([]);
      setSelectedIndex(0);
      setCaption('');
      setLocation('');
      setShowLocationModal(false);
      setStep('select');
      setTimeout(() => {
        if (type === 'draft') {
          onSaveDraft?.();
        } else {
          onPublish?.();
        }
      }, 600);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to save post.';
      showToast(msg, 'error');
    } finally {
      setSubmitting(null);
    }
  };

  const activeMedia = mediaItems[selectedIndex] || null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => (step === 'caption' ? setStep('select') : onClose?.())}
            activeOpacity={0.7}
            accessibilityLabel={step === 'caption' ? 'Back' : 'Close'}
          >
            {step === 'caption' ? (
              <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={1.75} />
            ) : (
              <X color={colors.textPrimary} size={22} strokeWidth={1.75} />
            )}
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Post</Text>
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

          {step === 'select' ? (
            <TouchableOpacity
              style={[styles.sharePill, !activeMedia && { opacity: 0.45 }]}
              onPress={() => activeMedia && setStep('caption')}
              disabled={!activeMedia}
              activeOpacity={0.85}
            >
              <Text style={styles.shareText}>Next</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.sharePill}
              onPress={() => handleSubmit('post')}
              disabled={Boolean(submitting)}
              activeOpacity={0.85}
            >
              {submitting === 'post' ? (
                <ActivityIndicator color={colors.buttonText} size="small" />
              ) : (
                <Text style={styles.shareText}>Share</Text>
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>

      {step === 'select' ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Step 1: Big Square Preview */}
          <TouchableOpacity
            style={styles.previewWrapper}
            activeOpacity={activeMedia ? 0.95 : 0.8}
            onPress={handlePickFromGallery}
          >
            {activeMedia ? (
              <>
                {activeMedia.type === 'video' ? (
                  Platform.OS === 'web' ? (
                    React.createElement('video', {
                      src: activeMedia.uri,
                      controls: true,
                      style: {
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        backgroundColor: '#1F1B17',
                      },
                    })
                  ) : (
                    <View style={styles.emptyPreview}>
                      <Film color={colors.primary} size={42} strokeWidth={1.7} />
                      <Text style={styles.emptyPreviewTitle}>Video selected</Text>
                      <Text style={styles.emptyPreviewSub}>
                        Ready to share your video post
                      </Text>
                    </View>
                  )
                ) : (
                  <Image
                    source={{ uri: activeMedia.uri }}
                    style={styles.previewImage}
                    resizeMode="cover"
                  />
                )}
                <View style={styles.previewBadges}>
                  <TouchableOpacity
                    style={styles.overlayPill}
                    onPress={() => setShowEditor(true)}
                    activeOpacity={0.85}
                  >
                    <SlidersHorizontal color={colors.textPrimary} size={14} />
                    <Text style={styles.overlayPillText}>Edit</Text>
                  </TouchableOpacity>

                  <View style={styles.overlayPill}>
                    <Layers color={colors.textPrimary} size={14} />
                    <Text style={styles.overlayPillText}>
                      {selectedIndex + 1}/{mediaItems.length}
                    </Text>
                  </View>
                </View>
              </>
            ) : (
              <View style={styles.emptyPreview}>
                <ImagePlus
                  color={colors.textSecondary}
                  size={40}
                  strokeWidth={1.6}
                />
                <Text style={styles.emptyPreviewTitle}>Select a photo</Text>
                <Text style={styles.emptyPreviewSub}>
                  Tap here to choose from your gallery
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Picker Strip */}
          <View style={styles.thumbRow}>
            {mediaItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.thumbBox, isSelected && styles.thumbBoxActive]}
                  onPress={() => setSelectedIndex(index)}
                  activeOpacity={0.85}
                >
                  {item.type === 'video' ? (
                    Platform.OS === 'web' ? (
                      React.createElement('video', {
                        src: item.uri,
                        muted: true,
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
                        <Film color="#FFFFFF" size={22} strokeWidth={1.8} />
                      </View>
                    )
                  ) : (
                    <Image
                      source={{ uri: item.uri }}
                      style={styles.thumbImage}
                      resizeMode="cover"
                    />
                  )}
                  <View style={styles.numberBadge}>
                    <Text style={styles.numberBadgeText}>{index + 1}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.removeBadge}
                    onPress={() => {
                      setMediaItems((prev) => {
                        const next = prev.filter((_, i) => i !== index);
                        setSelectedIndex((curr) =>
                          next.length === 0 ? 0 : Math.min(curr, next.length - 1)
                        );
                        return next;
                      });
                    }}
                    activeOpacity={0.8}
                    accessibilityLabel="Remove media"
                  >
                    <X color="#FFFFFF" size={11} strokeWidth={2.5} />
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={styles.cameraTile}
              activeOpacity={0.8}
              onPress={handlePickFromGallery}
            >
              <ImagePlus
                color={colors.textPrimary}
                size={20}
                strokeWidth={1.75}
              />
              <Text style={styles.cameraText}>Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cameraTile}
              activeOpacity={0.8}
              onPress={handleTakePhoto}
            >
              <Camera color={colors.textPrimary} size={20} strokeWidth={1.75} />
              <Text style={styles.cameraText}>Camera</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <>
          {/* Step 2: Instagram-style Share Screen */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {/* Compact Thumbnail + Caption Row */}
            <View style={styles.captionRow}>
              {activeMedia ? (
                activeMedia.type === 'video' ? (
                  Platform.OS === 'web' ? (
                    React.createElement('video', {
                      src: activeMedia.uri,
                      muted: true,
                      style: {
                        width: 72,
                        height: 72,
                        borderRadius: 10,
                        objectFit: 'cover',
                        backgroundColor: '#1F1B17',
                      },
                    })
                  ) : (
                    <View
                      style={[
                        styles.captionThumb,
                        {
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: '#1F1B17',
                        },
                      ]}
                    >
                      <Film color="#FFFFFF" size={24} strokeWidth={1.8} />
                    </View>
                  )
                ) : (
                  <Image
                    source={{ uri: activeMedia.uri }}
                    style={styles.captionThumb}
                    resizeMode="cover"
                  />
                )
              ) : userAvatar ? (
                <Image
                  source={{ uri: userAvatar }}
                  style={styles.userAvatar}
                  resizeMode="cover"
                />
              ) : (
                <View style={[styles.userAvatar, styles.avatarPlaceholder]}>
                  <User
                    color={colors.textSecondary}
                    size={18}
                    strokeWidth={1.8}
                  />
                </View>
              )}
              <View
                style={[
                  styles.captionBox,
                  isCaptionFocused && styles.captionBoxFocused,
                ]}
              >
                <TextInput
                  style={styles.captionInput}
                  value={caption}
                  onChangeText={(text) => setCaption(text.slice(0, 2200))}
                  multiline
                  placeholder="Write a caption..."
                  placeholderTextColor="#6B7280"
                  textAlignVertical="top"
                  onFocus={() => setIsCaptionFocused(true)}
                  onBlur={() => setIsCaptionFocused(false)}
                />
              </View>
            </View>

            {/* Character Counter */}
            <View style={styles.tagsRow}>
              <View style={styles.tagsGroup} />
              <Text style={styles.charCount}>{caption.length}/2200</Text>
            </View>

            {/* Options Card */}
            <View style={styles.optionsCard}>
              <TouchableOpacity
                style={styles.optionRow}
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
                style={[styles.optionRow, styles.optionDivider]}
                onPress={() => {
                  setLocationQuery(location);
                  setShowLocationModal(true);
                }}
                activeOpacity={0.75}
              >
                <View style={styles.optionLeft}>
                  <MapPin
                    color={colors.textPrimary}
                    size={18}
                    strokeWidth={1.75}
                  />
                  <Text style={styles.optionLabel}>Add location</Text>
                </View>
                <View style={styles.optionRight}>
                  {location ? (
                    <>
                      <Text style={styles.optionValueAccent} numberOfLines={1}>
                        {location}
                      </Text>
                      <TouchableOpacity
                        onPress={() => setLocation('')}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <X color={colors.textSecondary} size={15} />
                      </TouchableOpacity>
                    </>
                  ) : (
                    <ChevronRight color={colors.textSecondary} size={16} />
                  )}
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.optionRow, styles.optionDivider]}
                activeOpacity={0.75}
              >
                <View style={styles.optionLeft}>
                  <Globe
                    color={colors.textPrimary}
                    size={18}
                    strokeWidth={1.75}
                  />
                  <Text style={styles.optionLabel}>Audience</Text>
                </View>
                <View style={styles.optionRight}>
                  <Text style={styles.optionValue}>Everyone</Text>
                  <ChevronRight color={colors.textSecondary} size={16} />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.optionRow, styles.optionDivider]}
                activeOpacity={0.75}
              >
                <View style={styles.optionLeft}>
                  <Accessibility
                    color={colors.textPrimary}
                    size={18}
                    strokeWidth={1.75}
                  />
                  <Text style={styles.optionLabel}>Alt text &amp; Schedule</Text>
                </View>
                <ChevronRight color={colors.textSecondary} size={16} />
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Bottom Footer Actions */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.draftButton}
              onPress={() => handleSubmit('draft')}
              disabled={Boolean(submitting)}
              activeOpacity={0.8}
            >
              {submitting === 'draft' ? (
                <ActivityIndicator color={colors.textPrimary} size="small" />
              ) : (
                <Text style={styles.draftText}>Save Draft</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.publishButton}
              onPress={() => handleSubmit('post')}
              disabled={Boolean(submitting)}
              activeOpacity={0.85}
            >
              {submitting === 'post' ? (
                <ActivityIndicator color={colors.buttonText} size="small" />
              ) : (
                <Text style={styles.publishText}>Share Post</Text>
              )}
            </TouchableOpacity>
          </View>
        </>
      )}

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
      />

      <Modal
        visible={showEditor && Boolean(activeMedia)}
        animationType="slide"
        onRequestClose={() => setShowEditor(false)}
      >
        <EditMediaScreen
          imageUri={activeMedia?.uri}
          onBack={() => setShowEditor(false)}
          onDone={(edited) => {
            if (edited?.uri) {
              setMediaItems((prev) =>
                prev.map((m, i) =>
                  i === selectedIndex ? { ...m, uri: edited.uri } : m
                )
              );
            }
            setShowEditor(false);
          }}
        />
      </Modal>
      <Modal
        visible={showTagModal}
        animationType="slide"
        onRequestClose={() => setShowTagModal(false)}
      >
        <TagPeopleScreen
          imageUri={activeMedia?.type !== 'video' ? activeMedia?.uri : undefined}
          initialTaggedIds={taggedUsers.map((u) => u.id)}
          onBack={() => setShowTagModal(false)}
          onSave={(selected) => {
            setTaggedUsers(selected);
            setShowTagModal(false);
          }}
        />
      </Modal>

      {/* Instagram-style Add Location Modal */}
      <Modal
        visible={showLocationModal}
        animationType="slide"
        onRequestClose={() => setShowLocationModal(false)}
      >
        <SafeAreaView style={styles.container} edges={['top']}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => setShowLocationModal(false)}
                activeOpacity={0.7}
              >
                <X color={colors.textPrimary} size={22} strokeWidth={1.75} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Add Location</Text>
            </View>
          </View>

          <View style={{ padding: spacing.md, gap: spacing.md, flex: 1 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.sm,
                backgroundColor: '#FCF2EB',
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: 10,
                paddingHorizontal: spacing.md,
              }}
            >
              <Search color={colors.textSecondary} size={18} strokeWidth={1.75} />
              <TextInput
                style={{
                  flex: 1,
                  paddingVertical: 11,
                  ...typography.body,
                  color: colors.textPrimary,
                }}
                value={locationQuery}
                onChangeText={(txt) => {
                  setLocationQuery(txt);
                  searchLocations(txt);
                }}
                placeholder="Search city or place..."
                placeholderTextColor="#6B7280"
                autoFocus
              />
              {locationQuery ? (
                <TouchableOpacity
                  onPress={() => {
                    setLocationQuery('');
                    setLocationResults([]);
                  }}
                >
                  <X color={colors.textSecondary} size={16} />
                </TouchableOpacity>
              ) : null}
            </View>

            {locationLoading ? (
              <View style={{ paddingVertical: 32, alignItems: 'center' }}>
                <ActivityIndicator color={colors.primary} size="large" />
              </View>
            ) : (
              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {locationResults.map((place, idx) => (
                  <TouchableOpacity
                    key={place.id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: spacing.sm,
                      paddingVertical: 14,
                      borderTopWidth: idx > 0 ? 1 : 0,
                      borderTopColor: colors.border,
                    }}
                    onPress={() => {
                      setLocation(place.full);
                      setShowLocationModal(false);
                    }}
                    activeOpacity={0.75}
                  >
                    <View
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                        backgroundColor: '#FCF2EB',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <MapPin color={colors.primary} size={17} strokeWidth={1.9} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: '600',
                          color: colors.textPrimary,
                        }}
                      >
                        {place.title}
                      </Text>
                      {place.subtitle ? (
                        <Text
                          style={{ fontSize: 12, color: colors.textSecondary }}
                          numberOfLines={1}
                        >
                          {place.subtitle}
                        </Text>
                      ) : null}
                    </View>
                  </TouchableOpacity>
                ))}
                {!locationLoading &&
                locationQuery.trim().length >= 2 &&
                locationResults.length === 0 ? (
                  <Text
                    style={{
                      textAlign: 'center',
                      color: colors.textSecondary,
                      paddingVertical: 24,
                      fontSize: 13,
                    }}
                  >
                    No locations found.
                  </Text>
                ) : null}
              </ScrollView>
            )}
          </View>
        </SafeAreaView>
      </Modal>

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
                : 'Publishing your post...'}
            </Text>
          </View>
        </View>
      </Modal>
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
    fontWeight: '600',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  sharePill: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  shareText: {
    ...typography.caption,
    color: colors.buttonText,
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
  },
  previewWrapper: {
    width: '100%',
    aspectRatio: 1.15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  emptyPreview: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: spacing.md,
  },
  emptyPreviewTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptyPreviewSub: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  avatarPlaceholder: {
    backgroundColor: '#F6ECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationInput: {
    flex: 1,
    minWidth: 160,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  previewBadges: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  overlayPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 248, 245, 0.92)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  overlayPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  thumbRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  thumbBox: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F6ECE6',
  },
  thumbBoxActive: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  numberBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.buttonText,
  },
  removeBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: 18,
    height: 18,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraTile: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FCF2EB',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  cameraText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  captionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  userAvatar: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    marginTop: 4,
  },
  captionThumb: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#F6ECE6',
  },
  captionBox: {
    flex: 1,
    minHeight: 78,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  captionBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  captionInput: {
    ...typography.body,
    color: colors.textPrimary,
    minHeight: 58,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  tagsGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagChip: {
    backgroundColor: '#F6ECE6',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  charCount: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  optionsCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  optionDivider: {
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
    minHeight: 44,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  draftText: {
    ...typography.button,
    color: colors.textPrimary,
  },
  publishButton: {
    flex: 1,
    minHeight: 44,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
