import React, { useState } from 'react';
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
import * as ImagePicker from 'expo-image-picker';
import { ArrowLeft, Contrast, Film, ImagePlus } from 'lucide-react-native';
import { colors } from '../../theme';

interface SelectCoverScreenProps {
  mediaUri?: string | null;
  onBack?: () => void;
  onDone?: (coverUri?: string) => void;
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

const FRAME_TIMES = [
  { label: '0:01', seconds: 1 },
  { label: '0:04', seconds: 4 },
  { label: '0:08', seconds: 8 },
  { label: '0:12', seconds: 12 },
  { label: '0:16', seconds: 16 },
  { label: '0:22', seconds: 22 },
];

export default function SelectCoverScreen({
  mediaUri,
  onBack,
  onDone,
}: SelectCoverScreenProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [customCoverUri, setCustomCoverUri] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);

  const activeUri = customCoverUri || mediaUri || null;
  const activeIsVideo = activeUri ? isVideoUri(activeUri) : false;

  const handlePickFromRoll = async () => {
    try {
      setPicking(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [9, 16],
        quality: 0.85,
        base64: true,
      });
      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];
        if (asset.base64) {
          setCustomCoverUri(
            `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
          );
        } else {
          setCustomCoverUri(asset.uri);
        }
      }
    } catch {
      // ignore if cancelled
    } finally {
      setPicking(false);
    }
  };

  const renderThumb = (uri: string | null, seekSec = 0) => {
    if (!uri) {
      return (
        <View
          style={[
            styles.frameImage,
            { backgroundColor: '#2A231F', alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          <Film color="#FFFFFF" size={16} />
        </View>
      );
    }
    if (isVideoUri(uri)) {
      if (Platform.OS === 'web') {
        return React.createElement('video', {
          src: uri,
          muted: true,
          playsInline: true,
          preload: 'metadata',
          onLoadedMetadata: (e: any) => {
            const el = e?.currentTarget;
            if (el && el.duration) {
              el.currentTime = Math.min(seekSec, Math.max(0, el.duration - 0.1));
            }
          },
          style: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            backgroundColor: '#1F1B17',
          },
        });
      }
      return (
        <View
          style={[
            styles.frameImage,
            { backgroundColor: '#1F1B17', alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          <Film color="#FFFFFF" size={16} />
        </View>
      );
    }
    return (
      <Image source={{ uri }} style={styles.frameImage} resizeMode="cover" />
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
          <Text style={styles.headerTitle}>Select Cover</Text>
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
            style={styles.doneBtn}
            onPress={() => onDone?.(customCoverUri || undefined)}
            activeOpacity={0.85}
          >
            <Text style={styles.doneText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Cover Preview */}
        <View style={styles.previewWrap}>
          <View style={styles.previewCard}>
            {activeUri ? (
              activeIsVideo && Platform.OS === 'web' ? (
                React.createElement('video', {
                  key: `preview-${selectedIndex}`,
                  src: activeUri,
                  muted: true,
                  playsInline: true,
                  preload: 'metadata',
                  onLoadedMetadata: (e: any) => {
                    const el = e?.currentTarget;
                    const target = FRAME_TIMES[selectedIndex].seconds;
                    if (el && el.duration) {
                      el.currentTime = Math.min(target, Math.max(0, el.duration - 0.1));
                    }
                  },
                  style: {
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    backgroundColor: '#1F1B17',
                  },
                })
              ) : activeIsVideo ? (
                <View
                  style={[
                    styles.previewImage,
                    {
                      backgroundColor: '#1F1B17',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Film color="#FFFFFF" size={34} strokeWidth={1.7} />
                </View>
              ) : (
                <Image
                  source={{ uri: activeUri }}
                  style={styles.previewImage}
                  resizeMode="cover"
                />
              )
            ) : (
              <View
                style={[
                  styles.previewImage,
                  {
                    backgroundColor: '#1F1B17',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                ]}
              >
                <Film color="#FFFFFF" size={34} strokeWidth={1.7} />
              </View>
            )}
            <View style={[styles.cropLine, styles.cropLineTop]} />
            <View style={[styles.cropLine, styles.cropLineBottom]} />
            <View style={styles.cropPill}>
              <Text style={styles.cropPillText}>
                {customCoverUri
                  ? 'Custom Cover · Profile Crop'
                  : `${FRAME_TIMES[selectedIndex].label} · Profile Crop`}
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.helperText}>
          Dashed lines show how your cover appears on your profile grid.
        </Text>

        {/* Frame Strip */}
        <Text style={styles.sectionLabel}>CHOOSE FRAME FROM VIDEO</Text>
        <View style={styles.stripCard}>
          {FRAME_TIMES.map((frame, idx) => {
            const isActive = !customCoverUri && idx === selectedIndex;
            return (
              <TouchableOpacity
                key={frame.label}
                style={[styles.frameItem, isActive && styles.frameItemActive]}
                onPress={() => {
                  setCustomCoverUri(null);
                  setSelectedIndex(idx);
                }}
                activeOpacity={0.85}
              >
                {renderThumb(mediaUri || null, frame.seconds)}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Add from camera roll */}
        <TouchableOpacity
          style={styles.rollBtn}
          onPress={handlePickFromRoll}
          disabled={picking}
          activeOpacity={0.8}
        >
          {picking ? (
            <ActivityIndicator color={colors.primary} size="small" />
          ) : (
            <>
              <ImagePlus color={colors.primary} size={18} strokeWidth={2} />
              <Text style={styles.rollBtnText}>Add from camera roll</Text>
            </>
          )}
        </TouchableOpacity>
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
  doneBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  doneText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 28,
  },
  previewWrap: {
    alignItems: 'center',
    marginBottom: 12,
  },
  previewCard: {
    width: '100%',
    height: 350,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#2B231F',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  cropLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.85)',
  },
  cropLineTop: {
    top: '18%',
  },
  cropLineBottom: {
    bottom: '18%',
  },
  cropPill: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    backgroundColor: 'rgba(26, 21, 18, 0.78)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  cropPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  helperText: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  stripCard: {
    flexDirection: 'row',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 6,
    gap: 4,
    marginBottom: 16,
  },
  frameItem: {
    flex: 1,
    minWidth: 0,
    height: 76,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#1F1B17',
    opacity: 0.65,
  },
  frameItemActive: {
    borderWidth: 2,
    borderColor: colors.primary,
    opacity: 1,
  },
  frameImage: {
    width: '100%',
    height: '100%',
  },
  rollBtn: {
    height: 46,
    borderRadius: 10,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  rollBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
