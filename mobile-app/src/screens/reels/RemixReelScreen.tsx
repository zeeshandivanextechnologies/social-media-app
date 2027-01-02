import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  Columns2,
  Delete,
  Layers,
  PictureInPicture2,
  Rows2,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  SwitchCamera,
  Timer,
  X,
} from 'lucide-react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '../../theme';

type RemixLayout = 'side' | 'stack' | 'pip' | 'after';

const LAYOUTS: { id: RemixLayout; label: string; Icon: any }[] = [
  { id: 'side', label: 'Side', Icon: Columns2 },
  { id: 'stack', label: 'Stack', Icon: Rows2 },
  { id: 'pip', label: 'PiP', Icon: PictureInPicture2 },
  { id: 'after', label: 'After', Icon: SkipForward },
];

interface RemixReelScreenProps {
  originalVideoUrl?: string;
  originalUsername?: string;
  onClose?: () => void;
  onNext?: (mediaUri?: string, durationSec?: number, layout?: RemixLayout) => void;
}

function isImageUri(uri: string): boolean {
  const lower = uri.toLowerCase();
  return (
    lower.startsWith('data:image/') ||
    lower.endsWith('.jpg') ||
    lower.endsWith('.jpeg') ||
    lower.endsWith('.png') ||
    lower.endsWith('.webp') ||
    lower.endsWith('.gif')
  );
}

const OriginalVideoPane = React.memo(function OriginalVideoPane({
  uri,
  muted,
}: {
  uri: string;
  muted: boolean;
}) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = muted;
    p.play();
  });

  useEffect(() => {
    player.muted = muted;
  }, [muted, player]);

  return (
    <VideoView
      style={styles.paneImage}
      player={player}
      contentFit="cover"
      surfaceType="textureView"
      nativeControls={false}
    />
  );
});

export default function RemixReelScreen({
  originalVideoUrl,
  originalUsername,
  onClose,
  onNext,
}: RemixReelScreenProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();
  const cameraRef = useRef<CameraView>(null);
  const recordPromiseRef = useRef<Promise<{ uri: string } | undefined> | null>(null);
  const isStartingRef = useRef(false);
  const [recordedUri, setRecordedUri] = useState<string | null>(null);
  const [layout, setLayout] = useState<RemixLayout>('side');
  const [isFrontCamera, setIsFrontCamera] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [isOpeningEditor, setIsOpeningEditor] = useState(false);
  const [readingMedia, setReadingMedia] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [previewSize, setPreviewSize] = useState({ width: 0, height: 0 });
  const [timerDelay, setTimerDelay] = useState<0 | 3 | 10>(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isOriginalMuted, setIsOriginalMuted] = useState(false);
  const [filterIndex, setFilterIndex] = useState(0);

  const FILTERS = [
    { name: 'Normal', overlay: 'transparent' },
    { name: 'Warm', overlay: 'rgba(255, 160, 90, 0.16)' },
    { name: 'Cool', overlay: 'rgba(90, 170, 255, 0.16)' },
    { name: 'Mono', overlay: 'rgba(30, 30, 30, 0.35)' },
    { name: 'Rosy', overlay: 'rgba(232, 120, 140, 0.18)' },
  ];
  const activeFilter = FILTERS[filterIndex];

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      startRecording();
      return;
    }
    const t = setTimeout(() => setCountdown((c) => (c !== null ? c - 1 : null)), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const startRecording = async () => {
    if (isRecording || isStartingRef.current) return;
    isStartingRef.current = true;
    try {
      if (!micPermission?.granted) {
        const res = await requestMicPermission();
        if (!res.granted) return;
      }
      if (elapsed >= 30) setElapsed(0);
      setRecordedUri(null);
      setIsRecording(true);
      const p = cameraRef.current?.recordAsync({ maxDuration: 30 });
      if (p) {
        recordPromiseRef.current = p;
        p.then((rec) => {
          if (rec?.uri) {
            setRecordedUri(rec.uri);
          }
        })
          .catch(() => {})
          .finally(() => {
            recordPromiseRef.current = null;
          });
      }
    } catch {
      setIsRecording(false);
    } finally {
      isStartingRef.current = false;
    }
  };

  const stopRecording = () => {
    if (!isRecording) return;
    setIsRecording(false);
    try {
      cameraRef.current?.stopRecording();
    } catch {
      // ignore
    }
  };

  const handleOpenGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['videos', 'images'],
        quality: 0.8,
        base64: true,
      });
      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];
        const isVideo = asset.type === 'video';
        if (!isVideo && asset.base64) {
          setRecordedUri(
            `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
          );
        } else if (isVideo && Platform.OS === 'web' && asset.uri.startsWith('blob:')) {
          setReadingMedia(true);
          try {
            const resp = await fetch(asset.uri);
            const blob = await resp.blob();
            const dataUri = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(String(reader.result || asset.uri));
              reader.onerror = () => reject(new Error('Read failed'));
              reader.readAsDataURL(blob);
            });
            setRecordedUri(dataUri);
          } catch {
            setRecordedUri(asset.uri);
          } finally {
            setReadingMedia(false);
          }
        } else {
          setRecordedUri(asset.uri);
        }
      }
    } catch {
      // ignore if cancelled
    }
  };

  const handlePressInRecord = () => {
    if (countdown !== null) {
      setCountdown(null);
      return;
    }
    if (timerDelay > 0 && !isRecording) {
      setCountdown(timerDelay);
      return;
    }
    startRecording();
  };

  const handlePressOutRecord = () => {
    if (timerDelay === 0 && isRecording) {
      stopRecording();
    }
  };

  const handleCycleTimer = () => {
    setTimerDelay((prev) => (prev === 0 ? 3 : prev === 3 ? 10 : 0));
  };

  const handleCycleFilter = () => {
    setFilterIndex((prev) => (prev + 1) % FILTERS.length);
  };

  useEffect(() => {
    if (!isRecording) return;
    const t = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= 30) {
          setIsRecording(false);
          return 30;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [isRecording]);

  const formatTimer = (sec: number) =>
    `0:${Math.floor(sec).toString().padStart(2, '0')} / 0:30`;

  const ringSize = 76;
  const ringStroke = 4;
  const ringRadius = (ringSize - ringStroke) / 2;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const progress = Math.min(1, elapsed / 30);
  const strokeDashoffset = ringCircumference * (1 - progress);

  const halfWidth = previewSize.width > 0 ? Math.floor((previewSize.width - 2) / 2) : undefined;
  const halfHeight = previewSize.height > 0 ? Math.floor((previewSize.height - 2) / 2) : undefined;

  const getPaneStyle = (paneLayout: RemixLayout) => {
    if (paneLayout === 'side' && halfWidth !== undefined) {
      return {
        width: halfWidth,
        height: previewSize.height,
        position: 'relative' as const,
        overflow: 'hidden' as const,
      };
    }
    if (paneLayout === 'stack' && halfHeight !== undefined) {
      return {
        width: previewSize.width,
        height: halfHeight,
        position: 'relative' as const,
        overflow: 'hidden' as const,
      };
    }
    return [
      styles.splitPane,
      paneLayout === 'side' && styles.halfWidthPane,
      paneLayout === 'stack' && styles.halfHeightPane,
    ];
  };

  const renderOriginalPane = (paneLayout: RemixLayout) => (
    <View style={getPaneStyle(paneLayout)}>
      {originalVideoUrl ? (
        isImageUri(originalVideoUrl) ? (
          <Image
            source={{ uri: originalVideoUrl }}
            style={styles.paneImage}
            resizeMode="cover"
          />
        ) : Platform.OS === 'web' ? (
          React.createElement('video', {
            src: originalVideoUrl,
            autoPlay: true,
            loop: true,
            muted: isOriginalMuted,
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
        ) : (
          <OriginalVideoPane uri={originalVideoUrl} muted={isOriginalMuted} />
        )
      ) : (
        <View
          style={[
            styles.paneImage,
            { backgroundColor: '#241E1A', alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>
            No original reel
          </Text>
        </View>
      )}
      <View style={styles.paneBadge}>
        <Text style={styles.paneBadgeText}>Original</Text>
      </View>
    </View>
  );

  const renderCameraPane = (paneLayout: RemixLayout, isPip = false) => (
    <View
      style={
        isPip
          ? {
            position: 'absolute',
            bottom: 14,
            right: 14,
            width: 112,
            height: 158,
            borderRadius: 12,
            overflow: 'hidden',
            borderWidth: 2,
            borderColor: '#FFFFFF',
            backgroundColor: '#1F1B17',
          }
          : getPaneStyle(paneLayout)
      }
    >
      {recordedUri ? (
        isImageUri(recordedUri) ? (
          <Image
            source={{ uri: recordedUri }}
            style={styles.paneImage}
            resizeMode="cover"
          />
        ) : Platform.OS === 'web' ? (
          React.createElement('video', {
            src: recordedUri,
            autoPlay: true,
            loop: true,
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
        ) : (
          <OriginalVideoPane uri={recordedUri} muted={false} />
        )
      ) : permission?.granted ? (
        <CameraView
          ref={cameraRef}
          mode="video"
          facing={isFrontCamera ? 'front' : 'back'}
          style={styles.paneImage}
        />
      ) : (
        <View
          style={[
            styles.paneImage,
            {
              backgroundColor: '#241E1A',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 12,
              gap: 10,
            },
          ]}
        >
          <TouchableOpacity onPress={requestPermission} activeOpacity={0.8}>
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: '600',
                textAlign: 'center',
              }}
            >
              Tap to allow camera
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleOpenGallery}
            activeOpacity={0.85}
            style={{
              backgroundColor: colors.primary,
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 7,
            }}
          >
            {readingMedia ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={{ color: '#FFFFFF', fontSize: 11.5, fontWeight: '700' }}>
                Pick from Gallery
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}
      {activeFilter.overlay !== 'transparent' ? (
        <View
          pointerEvents="none"
          style={[
            styles.paneImage,
            {
              position: 'absolute',
              top: 0,
              left: 0,
              backgroundColor: activeFilter.overlay,
            },
          ]}
        />
      ) : null}
      <View style={styles.paneBadge}>
        <Text style={styles.paneBadgeText}>You</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={onClose}
          activeOpacity={0.75}
          accessibilityLabel="Close remix"
        >
          <X color="#FFFFFF" size={20} strokeWidth={2.2} />
        </TouchableOpacity>

        <View style={styles.remixPill}>
          <Layers color="#E89886" size={14} strokeWidth={2} />
          <Text style={styles.remixText}>
            Remixing @{originalUsername || 'creator'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.nextBtn, isOpeningEditor && { opacity: 0.7 }]}
          disabled={isOpeningEditor}
          onPress={async () => {
            if (isOpeningEditor) return;
            setIsOpeningEditor(true);
            try {
              if (isRecording) {
                stopRecording();
              }
              let uri = recordedUri;
              if (!uri && recordPromiseRef.current) {
                try {
                  const rec = await Promise.race([
                    recordPromiseRef.current,
                    new Promise<undefined>((resolve) =>
                      setTimeout(() => resolve(undefined), 1200)
                    ),
                  ]);
                  if (rec?.uri) {
                    uri = rec.uri;
                    setRecordedUri(rec.uri);
                  }
                } catch {
                  // ignore
                }
              }
              if (!uri && elapsed === 0) {
                Alert.alert('Record Remix', 'Pehle remix video record karo.');
                return;
              }
              onNext?.(uri || undefined, Math.max(1, Math.round(elapsed)), layout);
            } finally {
              setIsOpeningEditor(false);
            }
          }}
          activeOpacity={0.85}
        >
          {isOpeningEditor ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.nextText}>Next</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Dynamic Layout Preview */}
      <View
        style={styles.previewArea}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          if (width !== previewSize.width || height !== previewSize.height) {
            setPreviewSize({ width, height });
          }
        }}
      >
        {layout === 'side' ? (
          <View style={styles.splitRow}>
            {renderOriginalPane('side')}
            <View style={styles.divider} />
            {renderCameraPane('side', false)}
          </View>
        ) : layout === 'stack' ? (
          <View style={[styles.splitRow, { flexDirection: 'column' }]}>
            {renderOriginalPane('stack')}
            <View style={{ height: 2, backgroundColor: '#14110E' }} />
            {renderCameraPane('stack', false)}
          </View>
        ) : layout === 'pip' ? (
          <View style={styles.splitRow}>
            {renderOriginalPane('pip')}
            {renderCameraPane('pip', true)}
          </View>
        ) : (
          <View style={styles.splitRow}>{renderCameraPane('after', false)}</View>
        )}

        {/* Countdown Overlay */}
        {countdown !== null ? (
          <View pointerEvents="none" style={styles.countdownOverlay}>
            <Text style={styles.countdownText}>{countdown}</Text>
          </View>
        ) : null}

        {/* Right Floating Tools */}
        <View style={styles.toolsCol}>
          <TouchableOpacity
            style={styles.toolCircle}
            onPress={() => setIsFrontCamera((prev) => !prev)}
            activeOpacity={0.8}
            accessibilityLabel="Flip camera"
          >
            <SwitchCamera color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toolCircle,
              timerDelay > 0 && styles.toolCircleActive,
            ]}
            onPress={handleCycleTimer}
            activeOpacity={0.8}
            accessibilityLabel="Recording timer"
          >
            <Timer color="#FFFFFF" size={18} strokeWidth={2} />
            {timerDelay > 0 ? (
              <Text style={styles.toolMiniLabel}>{timerDelay}s</Text>
            ) : null}
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toolCircle,
              isOriginalMuted && styles.toolCircleActive,
            ]}
            onPress={() => setIsOriginalMuted((prev) => !prev)}
            activeOpacity={0.8}
            accessibilityLabel="Toggle original audio"
          >
            <SlidersHorizontal color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toolCircle,
              filterIndex > 0 && styles.toolCircleActive,
            ]}
            onPress={handleCycleFilter}
            activeOpacity={0.8}
            accessibilityLabel="Cycle filter"
          >
            <Sparkles color="#FFFFFF" size={18} strokeWidth={2} />
            {filterIndex > 0 ? (
              <Text style={styles.toolMiniLabel}>{activeFilter.name}</Text>
            ) : null}
          </TouchableOpacity>
        </View>
      </View>

      {/* Layout Selector */}
      <View style={styles.layoutRow}>
        {LAYOUTS.map(({ id, label, Icon }) => {
          const isActive = layout === id;
          return (
            <TouchableOpacity
              key={id}
              style={[styles.layoutCard, isActive && styles.layoutCardActive]}
              onPress={() => setLayout(id)}
              activeOpacity={0.8}
            >
              <Icon color="#FFFFFF" size={18} strokeWidth={2} />
              <Text style={styles.layoutLabel}>{label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Record Controls */}
      <View style={styles.recordBar}>
        <Text style={styles.timerText}>{formatTimer(elapsed)}</Text>

        <TouchableOpacity
          style={styles.recordOuter}
          onPressIn={handlePressInRecord}
          onPressOut={handlePressOutRecord}
          activeOpacity={0.85}
          accessibilityLabel="Record remix"
        >
          <Svg
            width={ringSize}
            height={ringSize}
            style={styles.progressSvg}
          >
            <Circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={ringRadius}
              stroke="rgba(255,255,255,0.3)"
              strokeWidth={ringStroke}
              fill="none"
            />
            {progress > 0 ? (
              <Circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={ringRadius}
                stroke={colors.primary}
                strokeWidth={ringStroke}
                fill="none"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                rotation="-90"
                origin={`${ringSize / 2}, ${ringSize / 2}`}
              />
            ) : null}
          </Svg>
          <View
            style={[
              styles.recordInner,
              isRecording && styles.recordInnerActive,
            ]}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteCircle}
          onPress={() => {
            stopRecording();
            setCountdown(null);
            setElapsed(0);
            setRecordedUri(null);
          }}
          activeOpacity={0.8}
        >
          <Delete color="#FFFFFF" size={18} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {isOpeningEditor ? (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.58)',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            zIndex: 99,
          }}
        >
          <ActivityIndicator color="#FFFFFF" size="large" />
          <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>
            Preparing remix...
          </Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#161210',
  },
  topBar: {
    height: 54,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  remixPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2B231F',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  remixText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F5EDE8',
  },
  nextBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  nextText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  previewArea: {
    flex: 1,
    position: 'relative',
  },
  splitRow: {
    flex: 1,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  splitPane: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    position: 'relative',
    overflow: 'hidden',
  },
  halfWidthPane: {
    flexBasis: '50%',
    maxWidth: '50%',
    height: '100%',
  },
  halfHeightPane: {
    flexBasis: '50%',
    maxHeight: '50%',
    width: '100%',
  },
  divider: {
    width: 2,
    backgroundColor: '#161210',
  },
  paneImage: {
    width: '100%',
    height: '100%',
  },
  paneBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(22, 18, 16, 0.72)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  paneBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  toolsCol: {
    position: 'absolute',
    right: 12,
    top: '30%',
    gap: 12,
    zIndex: 20,
    elevation: 20,
  },
  toolCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(22, 18, 16, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolCircleActive: {
    backgroundColor: colors.primary,
  },
  toolMiniLabel: {
    position: 'absolute',
    bottom: -11,
    fontSize: 9,
    fontWeight: '700',
    color: '#FFFFFF',
    backgroundColor: 'rgba(22, 18, 16, 0.8)',
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  countdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    zIndex: 15,
  },
  countdownText: {
    fontSize: 72,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  layoutRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 16,
  },
  layoutCard: {
    flex: 1,
    height: 56,
    borderRadius: 10,
    backgroundColor: '#261F1C',
    borderWidth: 1,
    borderColor: '#3A2F2A',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  layoutCardActive: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#2E1E19',
  },
  layoutLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  recordBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingBottom: 18,
  },
  timerText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#CFC2BC',
    fontVariant: ['tabular-nums'],
    minWidth: 80,
  },
  recordOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  progressSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  recordInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#B8321A',
  },
  recordInnerActive: {
    width: 28,
    height: 28,
    borderRadius: 6,
  },
  deleteCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#2B231F',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 42,
  },
});
