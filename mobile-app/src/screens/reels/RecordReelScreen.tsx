import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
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
import {
  CameraView,
  useCameraPermissions,
  useMicrophonePermissions,
} from 'expo-camera';
import { useVideoPlayer, VideoView } from 'expo-video';
import * as ImagePicker from 'expo-image-picker';
import {
  ArrowRight,
  Check,
  Music,
  Search,
  Settings,
  SwitchCamera,
  Timer,
  Wand2,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import TemplatesEffectsScreen from './TemplatesEffectsScreen';

interface RecordReelScreenProps {
  onClose?: () => void;
  onNext?: (
    mediaUri?: string,
    selectedAudio?: {
      trackName: string;
      artistName: string;
      previewUrl?: string;
    } | null,
    durationSeconds?: number
  ) => void;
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
const EFFECTS = [null, 'rgba(166, 51, 27, 0.14)', 'rgba(0, 106, 97, 0.16)'];

function RecordedVideoPreview({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = false;
    p.play();
  });

  return (
    <VideoView
      style={styles.backgroundImage}
      player={player}
      contentFit="cover"
      nativeControls={false}
    />
  );
}

function SelectedAudioPlayer({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = false;
    p.volume = 1.0;
    p.play();
  });

  useEffect(() => {
    player.muted = false;
    player.volume = 1.0;
    player.play();
    return () => {
      try {
        player.pause();
      } catch { }
    };
  }, [player]);

  return (
    <VideoView
      style={{ width: 1, height: 1, opacity: 0.01, position: 'absolute', top: 0, left: 0 }}
      player={player}
      nativeControls={false}
    />
  );
}

export default function RecordReelScreen({
  onClose,
  onNext,
  onOpenAudio,
}: RecordReelScreenProps) {
  const cameraRef = useRef<CameraView | null>(null);
  const recordPromiseRef = useRef<Promise<{ uri: string } | undefined> | null>(
    null
  );
  const [permission, requestPermission] = useCameraPermissions();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();
  const [speedIndex, setSpeedIndex] = useState(0);
  const [durationIndex, setDurationIndex] = useState(1);
  const [effectIndex, setEffectIndex] = useState(0);
  const [isFrontCamera, setIsFrontCamera] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [pickedMediaUri, setPickedMediaUri] = useState<string | null>(null);
  const [pickedIsVideo, setPickedIsVideo] = useState(false);
  const [readingMedia, setReadingMedia] = useState(false);
  const [isOpeningEditor, setIsOpeningEditor] = useState(false);
  const [showAudioModal, setShowAudioModal] = useState(false);
  const [showTemplatesModal, setShowTemplatesModal] = useState(false);
  const [customEffectOverlay, setCustomEffectOverlay] = useState<string | null>(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [toolsOnRight, setToolsOnRight] = useState(false);
  const [saveToGallery, setSaveToGallery] = useState(false);
  const [saveToArchive, setSaveToArchive] = useState(true);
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
  const [selectedAudio, setSelectedAudio] = useState<{
    trackId: number;
    trackName: string;
    artistName: string;
    previewUrl?: string;
  } | null>(null);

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
          `https://itunes.apple.com/search?media=music&limit=200&term=${encodeURIComponent(term)}`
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

  useEffect(() => {
    if (showAudioModal && audioTracks.length === 0) {
      searchAudioTracks('');
    }
  }, [showAudioModal]);

  const handleOpenGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        quality: 0.8,
        base64: true,
      });
      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];
        const isVideo = asset.type === 'video';
        setPickedIsVideo(isVideo);
        if (!isVideo && asset.base64) {
          setPickedMediaUri(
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
            setPickedMediaUri(dataUri);
          } catch {
            setPickedMediaUri(asset.uri);
          } finally {
            setReadingMedia(false);
          }
        } else {
          setPickedMediaUri(asset.uri);
        }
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

  const startRecording = async () => {
    if (isRecording) return;
    if (!micPermission?.granted) {
      const res = await requestMicPermission();
      if (!res.granted) return;
    }
    if (elapsedSeconds >= maxDuration) {
      setElapsedSeconds(0);
    }
    setIsRecording(true);
    try {
      const p = cameraRef.current?.recordAsync({ maxDuration });
      if (p) {
        recordPromiseRef.current = p;
        p.then((rec) => {
          if (rec?.uri) {
            setPickedMediaUri(rec.uri);
            setPickedIsVideo(true);
          }
        }).catch(() => { });
      }
    } catch {
      // ignore if unsupported on web
    }
  };

  const handleNextPress = async () => {
    if (isOpeningEditor) return;
    setIsOpeningEditor(true);
    try {
      if (isRecording) stopRecording();
      let finalUri = pickedMediaUri;
      if (!finalUri && recordPromiseRef.current) {
        try {
          const rec = await recordPromiseRef.current;
          if (rec?.uri) {
            finalUri = rec.uri;
            setPickedMediaUri(rec.uri);
            setPickedIsVideo(true);
          }
        } catch {
          // ignore
        }
      }
      const finalDuration =
        elapsedSeconds > 0 ? Math.max(1, Math.round(elapsedSeconds)) : undefined;
      onNext?.(finalUri || undefined, selectedAudio, finalDuration);
    } finally {
      setIsOpeningEditor(false);
    }
  };

  const stopRecording = () => {
    if (!isRecording) return;
    setIsRecording(false);
    try {
      cameraRef.current?.stopRecording();
    } catch {
      // ignore if unsupported on web
    }
  };

  return (
    <View style={styles.root}>
      {/* Live Selected Audio Playback */}
      {selectedAudio?.previewUrl ? (
        Platform.OS === 'web' ? (
          React.createElement('audio', {
            src: selectedAudio.previewUrl,
            autoPlay: true,
            loop: true,
            style: { display: 'none' },
          })
        ) : (
          <SelectedAudioPlayer
            key={selectedAudio.previewUrl}
            uri={selectedAudio.previewUrl}
          />
        )
      ) : null}

      {/* Real Device Camera Preview (or picked/recorded video auto-play) */}
      {pickedMediaUri ? (
        pickedIsVideo ? (
          Platform.OS === 'web' ? (
            React.createElement('video', {
              src: pickedMediaUri,
              autoPlay: true,
              loop: true,
              playsInline: true,
              muted: true,
              style: {
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                backgroundColor: '#1F1B17',
              },
            })
          ) : (
            <RecordedVideoPreview uri={pickedMediaUri} />
          )
        ) : (
          <Image
            source={{ uri: pickedMediaUri }}
            style={styles.backgroundImage}
            resizeMode="cover"
          />
        )
      ) : permission?.granted ? (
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
          <TouchableOpacity
            style={[
              styles.permissionButton,
              {
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.45)',
              },
            ]}
            onPress={handleOpenGallery}
            disabled={readingMedia}
            activeOpacity={0.85}
          >
            {readingMedia ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.permissionButtonText}>Pick from Gallery</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      {/* Live Rule-of-Thirds Grid Lines Overlay */}
      {showGrid ? (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <View
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '33.33%',
              width: 1,
              backgroundColor: 'rgba(255,255,255,0.35)',
            }}
          />
          <View
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '66.66%',
              width: 1,
              backgroundColor: 'rgba(255,255,255,0.35)',
            }}
          />
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '33.33%',
              height: 1,
              backgroundColor: 'rgba(255,255,255,0.35)',
            }}
          />
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '66.66%',
              height: 1,
              backgroundColor: 'rgba(255,255,255,0.35)',
            }}
          />
        </View>
      ) : null}

      {/* Live Filter Effect Overlay */}
      {(customEffectOverlay || EFFECTS[effectIndex]) && (
        <View
          pointerEvents="none"
          style={[
            styles.backgroundImage,
            {
              backgroundColor: (customEffectOverlay || EFFECTS[effectIndex]) as string,
            },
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
                selectedAudio && styles.audioPillActive,
              ]}
              onPress={() => setShowAudioModal(true)}
              activeOpacity={0.85}
            >
              <Music
                color={selectedAudio ? '#FFFFFF' : '#FFA39E'}
                size={14}
                strokeWidth={2}
              />
              <Text style={styles.audioText} numberOfLines={1}>
                {selectedAudio ? selectedAudio.trackName : 'Add Audio'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toolCircle}
              onPress={() => setShowSettingsModal(true)}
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

        {/* Vertical Camera Tools (Left / Right) */}
        <View
          style={[
            styles.leftTools,
            toolsOnRight && { left: undefined, right: spacing.md },
          ]}
        >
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
            onPress={() => setShowTemplatesModal(true)}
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
            {pickedMediaUri && !pickedIsVideo ? (
              <Image
                source={{ uri: pickedMediaUri }}
                style={styles.galleryThumb}
                resizeMode="cover"
              />
            ) : (
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(255,255,255,0.16)',
                }}
              >
                <ArrowRight
                  color="#FFFFFF"
                  size={18}
                  style={{ transform: [{ rotate: '-90deg' }] }}
                />
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.recordOuter}
            onPressIn={startRecording}
            onPressOut={stopRecording}
            activeOpacity={0.85}
            accessibilityLabel="Hold to record reel"
          >
            <View
              style={[
                styles.recordInner,
                isRecording && styles.recordInnerActive,
              ]}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.nextPill, isOpeningEditor && { opacity: 0.7 }]}
            onPress={handleNextPress}
            disabled={isOpeningEditor}
            activeOpacity={0.85}
          >
            {isOpeningEditor ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <Text style={styles.nextText}>Next</Text>
                <ArrowRight color="#FFFFFF" size={15} strokeWidth={2.2} />
              </>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {isOpeningEditor ? (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            zIndex: 99,
          }}
        >
          <ActivityIndicator color="#FFFFFF" size="large" />
          <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>
            Preparing reel...
          </Text>
        </View>
      ) : null}

      <Modal
        visible={showTemplatesModal}
        animationType="slide"
        onRequestClose={() => setShowTemplatesModal(false)}
      >
        <TemplatesEffectsScreen
          previewMediaUri={pickedMediaUri}
          initialTab="effects"
          onBack={() => setShowTemplatesModal(false)}
          onApplyEffect={(overlay) => {
            setCustomEffectOverlay(overlay);
            setShowTemplatesModal(false);
          }}
          onUseTemplate={(uri) => {
            if (uri) {
              setPickedMediaUri(uri);
              setPickedIsVideo(
                uri.toLowerCase().startsWith('data:video/') ||
                uri.toLowerCase().endsWith('.mp4') ||
                uri.toLowerCase().endsWith('.mov') ||
                uri.toLowerCase().endsWith('.webm')
              );
            }
            setShowTemplatesModal(false);
          }}
        />
      </Modal>

      {/* Instagram-style Audio Picker Bottom Sheet Modal */}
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
                  {audioQuery ? (
                    <TouchableOpacity
                      onPress={() => {
                        setAudioQuery('');
                        searchAudioTracks('');
                      }}
                    >
                      <X color={colors.textSecondary} size={15} />
                    </TouchableOpacity>
                  ) : null}
                </View>

                {audioLoading ? (
                  <View style={{ paddingVertical: 36, alignItems: 'center' }}>
                    <ActivityIndicator color={colors.primary} size="large" />
                  </View>
                ) : (
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                  >
                    {audioTracks.map((track, idx) => {
                      const isPicked = selectedAudio?.trackId === track.trackId;
                      return (
                        <TouchableOpacity
                          key={track.trackId}
                          activeOpacity={0.75}
                          onPress={() => {
                            setSelectedAudio(track);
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
                                width: 46,
                                height: 46,
                                borderRadius: 8,
                                backgroundColor: '#F6ECE6',
                              }}
                            />
                          ) : (
                            <View
                              style={{
                                width: 46,
                                height: 46,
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
                                color: isPicked
                                  ? colors.primary
                                  : colors.textPrimary,
                              }}
                              numberOfLines={1}
                            >
                              {track.trackName}
                            </Text>
                            <Text
                              style={{
                                fontSize: 12,
                                color: colors.textSecondary,
                                marginTop: 1,
                              }}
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
                    {!audioLoading && audioTracks.length === 0 ? (
                      <Text
                        style={{
                          textAlign: 'center',
                          color: colors.textSecondary,
                          paddingVertical: 24,
                          fontSize: 13,
                        }}
                      >
                        No tracks found.
                      </Text>
                    ) : null}
                  </ScrollView>
                )}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Instagram-style Camera Settings Bottom Sheet */}
      <Modal
        visible={showSettingsModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSettingsModal(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowSettingsModal(false)}>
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
                  paddingHorizontal: 18,
                  paddingTop: 10,
                  paddingBottom: 24,
                  gap: 6,
                }}
              >
                <View
                  style={{
                    alignSelf: 'center',
                    width: 40,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: '#D8C7C0',
                    marginBottom: 6,
                  }}
                />
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: 10,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F0E4DF',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: '700',
                      color: colors.textPrimary,
                    }}
                  >
                    Camera Settings
                  </Text>
                  <TouchableOpacity
                    onPress={() => setShowSettingsModal(false)}
                    activeOpacity={0.7}
                  >
                    <X color={colors.textPrimary} size={20} />
                  </TouchableOpacity>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: 12,
                  }}
                >
                  <Text style={{ fontSize: 15, color: colors.textPrimary }}>
                    Start on front camera
                  </Text>
                  <Switch
                    value={isFrontCamera}
                    onValueChange={setIsFrontCamera}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: 12,
                    borderTopWidth: 1,
                    borderTopColor: '#F0E4DF',
                  }}
                >
                  <Text style={{ fontSize: 15, color: colors.textPrimary }}>
                    Grid lines
                  </Text>
                  <Switch
                    value={showGrid}
                    onValueChange={setShowGrid}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: 12,
                    borderTopWidth: 1,
                    borderTopColor: '#F0E4DF',
                  }}
                >
                  <Text style={{ fontSize: 15, color: colors.textPrimary }}>
                    Camera tools on right side
                  </Text>
                  <Switch
                    value={toolsOnRight}
                    onValueChange={setToolsOnRight}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: 12,
                    borderTopWidth: 1,
                    borderTopColor: '#F0E4DF',
                  }}
                >
                  <Text style={{ fontSize: 15, color: colors.textPrimary }}>
                    Save reels to gallery
                  </Text>
                  <Switch
                    value={saveToGallery}
                    onValueChange={setSaveToGallery}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: 12,
                    borderTopWidth: 1,
                    borderTopColor: '#F0E4DF',
                  }}
                >
                  <Text style={{ fontSize: 15, color: colors.textPrimary }}>
                    Save to archive
                  </Text>
                  <Switch
                    value={saveToArchive}
                    onValueChange={setSaveToArchive}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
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
    maxWidth: 190,
    flexShrink: 1,
    overflow: 'hidden',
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
    flexShrink: 1,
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
