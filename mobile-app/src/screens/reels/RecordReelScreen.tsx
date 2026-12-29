import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import {
  ArrowRight,
  Music,
  Settings,
  SwitchCamera,
  Timer,
  Wand2,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface RecordReelScreenProps {
  onClose?: () => void;
  onNext?: () => void;
  onOpenAudio?: () => void;
}

const SPEEDS = ['1x', '2x', '0.5x'] as const;
const DURATIONS = [
  { label: '15s', seconds: 15 },
  { label: '30s', seconds: 30 },
  { label: '1m', seconds: 60 },
  { label: '3m', seconds: 180 },
  { label: '10m', seconds: 600 },
  { label: '20m', seconds: 1200 },
] as const;
const AUDIO_TRACKS = [
  'Add Audio',
  'Kanso Ambient · Dawn',
  'Golden Hour · Tape',
];
const EFFECTS = [null, 'rgba(166, 51, 27, 0.14)', 'rgba(0, 106, 97, 0.16)'];

export default function RecordReelScreen({
  onClose,
  onNext,
  onOpenAudio,
}: RecordReelScreenProps) {
  const cameraRef = useRef<CameraView | null>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [speedIndex, setSpeedIndex] = useState(0);
  const [durationIndex, setDurationIndex] = useState(1);
  const [audioIndex, setAudioIndex] = useState(0);
  const [effectIndex, setEffectIndex] = useState(0);
  const [isFrontCamera, setIsFrontCamera] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [pickedMediaUri, setPickedMediaUri] = useState<string | null>(null);

  const handleOpenGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        quality: 0.9,
      });
      if (!result.canceled && result.assets.length > 0) {
        setPickedMediaUri(result.assets[0].uri);
      }
    } catch {
      // ignore if cancelled or unsupported
    }
  };

  const maxDuration = DURATIONS[durationIndex].seconds;
  const maxLabel = DURATIONS[durationIndex].label;

  // Live recording timer synced with top progress bar
  useEffect(() => {
    if (!isRecording) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 0.1 >= maxDuration) {
          setIsRecording(false);
          return maxDuration;
        }
        return prev + 0.1;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isRecording, maxDuration]);

  // 3-second countdown timer
  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      setIsRecording(true);
      return;
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const progressPercent = Math.min(100, (elapsedSeconds / maxDuration) * 100);
  const formatTime = (sec: number) => {
    const whole = Math.floor(sec);
    const mins = Math.floor(whole / 60);
    const rem = whole % 60;
    return `${mins.toString().padStart(2, '0')}:${rem
      .toString()
      .padStart(2, '0')}`;
  };

  const handleToggleRecord = async () => {
    if (isRecording) {
      setIsRecording(false);
      try {
        cameraRef.current?.stopRecording();
      } catch {
        // ignore if unsupported on web
      }
      return;
    }

    if (elapsedSeconds >= maxDuration) {
      setElapsedSeconds(0);
    }
    setIsRecording(true);
    try {
      cameraRef.current?.recordAsync({ maxDuration }).catch(() => { });
    } catch {
      // ignore if unsupported on web
    }
  };

  return (
    <View style={styles.root}>
      {/* Real Device Camera Preview (or sleek permission prompt) */}
      {permission?.granted ? (
        <CameraView
          ref={cameraRef}
          mode="video"
          style={styles.backgroundImage}
          facing={isFrontCamera ? 'front' : 'back'}
        />
      ) : (
        <View style={styles.permissionBox}>
          <Text style={styles.permissionTitle}>Camera access needed</Text>
          <Text style={styles.permissionSubtitle}>
            Allow camera access to record real reels with all Kanso studio
            tools.
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            onPress={requestPermission}
            activeOpacity={0.85}
          >
            <Text style={styles.permissionButtonText}>Allow Camera</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Live Filter Effect Overlay */}
      {EFFECTS[effectIndex] && (
        <View
          pointerEvents="none"
          style={[
            styles.backgroundImage,
            { backgroundColor: EFFECTS[effectIndex] as string },
          ]}
        />
      )}

      {/* Center 3s Countdown */}
      {countdown !== null && countdown > 0 && (
        <View pointerEvents="none" style={styles.countdownOverlay}>
          <Text style={styles.countdownText}>{countdown}</Text>
        </View>
      )}

      <SafeAreaView
        style={styles.overlay}
        edges={['top', 'bottom']}
        pointerEvents="box-none"
      >
        {/* Top Progress + Controls */}
        <View style={styles.topSection}>
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${progressPercent}%` }]}
            />
          </View>

          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.toolCircle}
              onPress={onClose}
              activeOpacity={0.8}
              accessibilityLabel="Close"
            >
              <X color="#FFFFFF" size={20} strokeWidth={2} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.audioPill,
                audioIndex > 0 && styles.audioPillActive,
              ]}
              onPress={
                onOpenAudio ??
                (() => setAudioIndex((prev) => (prev + 1) % AUDIO_TRACKS.length))
              }
              activeOpacity={0.85}
            >
              <Music
                color={audioIndex > 0 ? '#FFFFFF' : '#FFA39E'}
                size={14}
                strokeWidth={2}
              />
              <Text style={styles.audioText}>{AUDIO_TRACKS[audioIndex]}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toolCircle}
              activeOpacity={0.8}
              accessibilityLabel="Settings"
            >
              <Settings color="#FFFFFF" size={19} strokeWidth={1.85} />
            </TouchableOpacity>
          </View>

          {/* Live Recording Timer Pill */}
          {(isRecording || elapsedSeconds > 0) && (
            <View style={styles.recPill}>
              <View style={[styles.recDot, isRecording && styles.recDotActive]} />
              <Text style={styles.recText}>
                {formatTime(elapsedSeconds)} / {formatTime(maxDuration)}
              </Text>
            </View>
          )}
        </View>

        {/* Left Vertical Camera Tools */}
        <View style={styles.leftTools}>
          <TouchableOpacity
            style={styles.toolCircle}
            onPress={() => setSpeedIndex((prev) => (prev + 1) % SPEEDS.length)}
            activeOpacity={0.8}
          >
            <Text style={styles.toolLabel}>{SPEEDS[speedIndex]}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.toolCircle}
            onPress={() => {
              setDurationIndex((prev) => (prev + 1) % DURATIONS.length);
              setElapsedSeconds(0);
              setIsRecording(false);
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.toolLabel}>{maxLabel}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toolCircle,
              effectIndex > 0 && styles.toolCircleActive,
            ]}
            onPress={() =>
              setEffectIndex((prev) => (prev + 1) % EFFECTS.length)
            }
            activeOpacity={0.8}
          >
            <Wand2 color="#FFFFFF" size={18} strokeWidth={1.85} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toolCircle,
              countdown !== null && styles.toolCircleActive,
            ]}
            onPress={() => {
              if (!isRecording) setCountdown(3);
            }}
            activeOpacity={0.8}
          >
            <Timer color="#FFFFFF" size={18} strokeWidth={1.85} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.toolCircle}
            onPress={() => setIsFrontCamera((prev) => !prev)}
            activeOpacity={0.8}
          >
            <SwitchCamera color="#FFFFFF" size={18} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>

        {/* Bottom Capture Bar */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.galleryThumbBox}
            onPress={handleOpenGallery}
            activeOpacity={0.85}
            accessibilityLabel="Open gallery"
          >
            <Image
              source={
                pickedMediaUri
                  ? { uri: pickedMediaUri }
                  : require('../../../assets/onboarding_01.png')
              }
              style={styles.galleryThumb}
              resizeMode="cover"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.recordOuter}
            onPress={handleToggleRecord}
            activeOpacity={0.85}
            accessibilityLabel="Record reel"
          >
            <View
              style={[
                styles.recordInner,
                isRecording && styles.recordInnerActive,
              ]}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nextPill}
            onPress={onNext}
            activeOpacity={0.85}
          >
            <Text style={styles.nextText}>Next</Text>
            <ArrowRight color="#FFFFFF" size={15} strokeWidth={2.2} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1F1B17',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  permissionBox: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1F1B17',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
    zIndex: 20,
  },
  permissionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  permissionSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(255, 255, 255, 0.78)',
    textAlign: 'center',
  },
  permissionButton: {
    marginTop: spacing.xs,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: 11,
  },
  permissionButtonText: {
    ...typography.button,
    color: '#FFFFFF',
  },
  countdownOverlay: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
    zIndex: 10,
  },
  countdownText: {
    fontSize: 88,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.md,
  },
  topSection: {
    gap: spacing.sm,
  },
  progressTrack: {
    height: 3,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFA39E',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toolCircle: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolCircleActive: {
    backgroundColor: colors.primary,
  },
  toolLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  audioPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  audioPillActive: {
    backgroundColor: colors.primary,
  },
  audioText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
  recPill: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  recDot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: '#9CA3AF',
  },
  recDotActive: {
    backgroundColor: '#EF4444',
  },
  recText: {
    ...typography.mono,
    fontSize: 11,
    color: '#FFFFFF',
  },
  leftTools: {
    gap: 10,
    alignSelf: 'flex-start',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  galleryThumbBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
  },
  galleryThumb: {
    width: '100%',
    height: '100%',
  },
  recordOuter: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    borderWidth: 3.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordInner: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
  recordInnerActive: {
    width: 30,
    height: 30,
    borderRadius: 6,
  },
  nextPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  nextText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
});
