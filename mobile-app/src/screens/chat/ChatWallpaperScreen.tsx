import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface SurfaceOption {
  id: string;
  label: string;
  bg: string;
  isDark?: boolean;
}

const SURFACES: SurfaceOption[] = [
  { id: 'warm', label: 'Warm Stone', bg: '#F3ECE8' },
  { id: 'sage', label: 'Sage Mist', bg: '#9BF0E1' },
  { id: 'espresso', label: 'Espresso', bg: '#14110F', isDark: true },
];

const PHOTOS: { id: string; label: string; image: ImageSourcePropType }[] = [
  { id: 'p1', label: 'Kyoto Alley', image: require('../../../assets/feed_01.png') },
  { id: 'p2', label: 'Minimal Room', image: require('../../../assets/feed_02.png') },
  {
    id: 'p3',
    label: 'Morning Coffee',
    image: require('../../../assets/onboarding_03.png'),
  },
];

interface ChatWallpaperScreenProps {
  onBack?: () => void;
  onApply?: () => void;
  onToggleTheme?: () => void;
}

export default function ChatWallpaperScreen({
  onBack,
  onApply,
  onToggleTheme,
}: ChatWallpaperScreenProps) {
  const [selectedSurface, setSelectedSurface] = useState<string | null>('warm');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const activeSurface = SURFACES.find((s) => s.id === selectedSurface);
  const activePhoto = PHOTOS.find((p) => p.id === selectedPhoto);
  const previewLabel = activePhoto
    ? activePhoto.label
    : activeSurface?.label ?? 'Warm Stone';
  const isDarkPreview = Boolean(activeSurface?.isDark && !activePhoto);

  const previewContent = (
    <View style={styles.previewInner}>
      <Text
        style={[styles.previewLabel, isDarkPreview && styles.previewLabelDark]}
      >
        Preview — {previewLabel}
      </Text>

      <View style={styles.incomingBubble}>
        <Text style={styles.incomingText}>Morning! Ready for Kyoto?</Text>
      </View>

      <View style={styles.outgoingBubble}>
        <Text style={styles.outgoingText}>Always! Packing my camera now.</Text>
      </View>
    </View>
  );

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
          <Text style={styles.headerTitle}>Chat Wallpaper</Text>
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
        {/* Preview Card */}
        {activePhoto ? (
          <ImageBackground
            source={activePhoto.image}
            style={styles.previewCard}
            imageStyle={styles.previewBgImage}
            resizeMode="cover"
          >
            <View style={styles.previewScrim}>{previewContent}</View>
          </ImageBackground>
        ) : (
          <View
            style={[
              styles.previewCard,
              { backgroundColor: activeSurface?.bg ?? '#F3ECE8' },
            ]}
          >
            {previewContent}
          </View>
        )}

        {/* Kanso Surfaces */}
        <Text style={styles.sectionLabel}>KANSO SURFACES</Text>
        <View style={styles.surfaceRow}>
          {SURFACES.map((surface) => {
            const isSelected = selectedSurface === surface.id && !selectedPhoto;
            return (
              <TouchableOpacity
                key={surface.id}
                style={[
                  styles.surfaceCard,
                  isSelected && styles.surfaceCardSelected,
                ]}
                onPress={() => {
                  setSelectedSurface(surface.id);
                  setSelectedPhoto(null);
                }}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.surfaceSwatch,
                    { backgroundColor: surface.bg },
                  ]}
                />
                <Text style={styles.surfaceLabel}>{surface.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Editorial Photos */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabelNoMargin}>EDITORIAL PHOTOS</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.chooseText}>Choose from Photos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.photoRow}>
          {PHOTOS.map((photo) => {
            const isSelected = selectedPhoto === photo.id;
            return (
              <TouchableOpacity
                key={photo.id}
                style={[
                  styles.photoCard,
                  isSelected && styles.photoCardSelected,
                ]}
                onPress={() => {
                  setSelectedPhoto(photo.id);
                  setSelectedSurface(null);
                }}
                activeOpacity={0.85}
              >
                <Image
                  source={photo.image}
                  style={styles.photoImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.applyButton}
          onPress={onApply ?? onBack}
          activeOpacity={0.85}
        >
          <Text style={styles.applyButtonText}>Apply Wallpaper</Text>
        </TouchableOpacity>
      </View>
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
    paddingTop: 18,
    paddingBottom: 24,
  },
  previewCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 22,
  },
  previewBgImage: {
    borderRadius: 16,
  },
  previewScrim: {
    backgroundColor: 'rgba(20, 16, 14, 0.28)',
  },
  previewInner: {
    paddingHorizontal: 14,
    paddingVertical: 16,
    gap: 10,
  },
  previewLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 2,
  },
  previewLabelDark: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  incomingBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#EADFD8',
  },
  incomingText: {
    fontSize: 12,
    color: colors.textPrimary,
  },
  outgoingBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
    borderRadius: 14,
    borderBottomRightRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  outgoingText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionLabelNoMargin: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
  },
  surfaceRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  surfaceCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    alignItems: 'center',
    gap: 6,
  },
  surfaceCardSelected: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  surfaceSwatch: {
    width: '100%',
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(88, 65, 60, 0.14)',
  },
  surfaceLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  chooseText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.primary,
  },
  photoRow: {
    flexDirection: 'row',
    gap: 10,
  },
  photoCard: {
    flex: 1,
    aspectRatio: 0.72,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  photoCardSelected: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  applyButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
