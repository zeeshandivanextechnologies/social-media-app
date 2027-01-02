import React, { useEffect, useState } from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import * as ImagePicker from 'expo-image-picker';
import {
  ArrowLeft,
  AudioLines,
  Film,
  Gauge,
  Pause,
  Play,
  Plus,
  Scissors,
  Sparkles,
  Subtitles,
  Trash2,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface ReelTimelineEditorScreenProps {
  initialMediaUri?: string;
  initialDuration?: number;
  remixOriginalUri?: string | null;
  remixLayout?: 'side' | 'stack' | 'pip' | 'after';
  selectedAudio?: {
    trackName: string;
    artistName: string;
    previewUrl?: string;
  } | null;
  onBack?: () => void;
  onNext?: () => void;
}

interface ClipItem {
  id: string;
  uri: string;
  isVideo?: boolean;
  duration: number;
}

const SPEEDS = [1, 1.5, 2, 0.5] as const;

const REEL_FILTERS = [
  { id: 'normal', label: 'Normal', overlay: null },
  { id: 'warm', label: 'Warm', overlay: 'rgba(166, 51, 27, 0.16)' },
  { id: 'teal', label: 'Teal', overlay: 'rgba(0, 106, 97, 0.18)' },
  { id: 'noir', label: 'Noir', overlay: 'rgba(15, 15, 15, 0.42)' },
  { id: 'soft', label: 'Soft', overlay: 'rgba(255, 240, 232, 0.18)' },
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

function ClipVideoPreview({
  uri,
  isPlaying,
  isMuted,
}: {
  uri: string;
  isPlaying: boolean;
  isMuted: boolean;
}) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = isMuted;
    if (isPlaying) p.play();
  });

  useEffect(() => {
    player.muted = isMuted;
  }, [isMuted, player]);

  useEffect(() => {
    if (isPlaying) {
      player.play();
    } else {
      player.pause();
    }
  }, [isPlaying, player]);

  return (
    <VideoView
      style={styles.previewImage}
      player={player}
      contentFit="cover"
      nativeControls={false}
      surfaceType="textureView"
    />
  );
}

function EditorAudioPlayer({
  uri,
  isPlaying,
  isMuted,
}: {
  uri: string;
  isPlaying: boolean;
  isMuted: boolean;
}) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = isMuted;
    if (isPlaying) p.play();
  });

  useEffect(() => {
    player.muted = isMuted;
  }, [isMuted, player]);

  useEffect(() => {
    if (isPlaying && !isMuted) {
      player.play();
    } else {
      player.pause();
    }
  }, [isPlaying, isMuted, player]);

  return (
    <VideoView
      style={{ width: 1, height: 1, position: 'absolute', opacity: 0 }}
      player={player}
      nativeControls={false}
    />
  );
}

export default function ReelTimelineEditorScreen({
  initialMediaUri,
  initialDuration,
  remixOriginalUri,
  remixLayout = 'side',
  selectedAudio,
  onBack,
  onNext,
}: ReelTimelineEditorScreenProps) {
  const defaultDuration =
    initialDuration && initialDuration > 0 ? Math.round(initialDuration) : 1;
  const [clips, setClips] = useState<ClipItem[]>(
    initialMediaUri
      ? [
        {
          id: `${Date.now()}`,
          uri: initialMediaUri,
          isVideo:
            isVideoUri(initialMediaUri) ||
            initialMediaUri.startsWith('file://'),
          duration: defaultDuration,
        },
      ]
      : []
  );

  useEffect(() => {
    if (!initialMediaUri) return;
    setClips((prev) => {
      if (prev.length > 0 && prev[0].uri === initialMediaUri) return prev;
      return [
        {
          id: `${Date.now()}`,
          uri: initialMediaUri,
          isVideo:
            isVideoUri(initialMediaUri) ||
            initialMediaUri.startsWith('file://'),
          duration: defaultDuration,
        },
      ];
    });
    setSelectedClip(0);
  }, [initialMediaUri]);
  const [selectedClip, setSelectedClip] = useState(0);
  const [isPlaying, setIsPlaying] = useState(Boolean(initialMediaUri));
  const [currentTime, setCurrentTime] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [showCaptions, setShowCaptions] = useState(false);
  const [showTextOverlay, setShowTextOverlay] = useState(false);
  const [overlayText, setOverlayText] = useState('');
  const [editingText, setEditingText] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [filterIndex, setFilterIndex] = useState(0);

  const handleDeleteClip = () => {
    if (clips.length === 0) return;
    setClips((prev) => {
      const next = prev.filter((_, i) => i !== selectedClip);
      setSelectedClip((curr) =>
        next.length === 0 ? 0 : Math.min(curr, next.length - 1)
      );
      return next;
    });
  };

  const totalDuration = clips.reduce((acc, c) => acc + c.duration, 0);
  const speed = SPEEDS[speedIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.1 * speed;
        if (next >= totalDuration) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, speed, totalDuration]);

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${rem
      .toFixed(1)
      .padStart(4, '0')}`;
  };

  const handleSplit = () => {
    const target = clips[selectedClip];
    if (!target || target.duration <= 2) return;
    const half = Number((target.duration / 2).toFixed(1));
    const nextClips = [...clips];
    nextClips.splice(
      selectedClip,
      1,
      { ...target, duration: half },
      { ...target, id: `${Date.now()}`, duration: half }
    );
    setClips(nextClips);
  };

  const handleAddClip = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        quality: 0.8,
        base64: true,
      });
      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];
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
              reader.onerror = () => reject(new Error('Read failed'));
              reader.readAsDataURL(blob);
            });
          } catch {
            uri = asset.uri;
          }
        }
        const newClip: ClipItem = {
          id: `${Date.now()}`,
          uri,
          isVideo,
          duration: 6,
        };
        setClips((prev) => [...prev, newClip]);
        setSelectedClip(clips.length);
      }
    } catch {
      // ignore if cancelled
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onBack}
          activeOpacity={0.7}
          accessibilityLabel="Back"
        >
          <ArrowLeft color="#FFFFFF" size={20} strokeWidth={1.85} />
        </TouchableOpacity>

        <Text style={styles.timeText}>
          {formatTime(currentTime)} / {formatTime(totalDuration)}
        </Text>

        <TouchableOpacity
          style={styles.nextPill}
          onPress={onNext ?? onBack}
          activeOpacity={0.85}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>

      {/* Inline Text Editor */}
      {editingText && (
        <View style={styles.editorRow}>
          <TextInput
            style={styles.editorInput}
            value={overlayText}
            onChangeText={setOverlayText}
            placeholder="Type overlay text..."
            placeholderTextColor="rgba(255,255,255,0.6)"
            autoFocus
          />
          <TouchableOpacity
            style={styles.doneBtn}
            onPress={() => setEditingText(false)}
          >
            <Text style={styles.doneBtnText}>Done</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Center Video Preview */}
      <View style={styles.previewArea}>
        <TouchableOpacity
          activeOpacity={clips.length > 0 || remixOriginalUri ? 1 : 0.85}
          onPress={() => clips.length === 0 && !remixOriginalUri && handleAddClip()}
          style={styles.previewCard}
        >
          {remixOriginalUri && remixLayout !== 'after' ? (
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                flexDirection: remixLayout === 'stack' ? 'column' : 'row',
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <View style={{ flex: 1, minWidth: 0, minHeight: 0, overflow: 'hidden' }}>
                {!isVideoUri(remixOriginalUri) && !remixOriginalUri.startsWith('file://') ? (
                  <Image
                    source={{ uri: remixOriginalUri }}
                    style={styles.previewImage}
                    resizeMode="cover"
                  />
                ) : Platform.OS === 'web' ? (
                  React.createElement('video', {
                    src: remixOriginalUri,
                    autoPlay: isPlaying,
                    loop: true,
                    playsInline: true,
                    muted: isMuted,
                    style: {
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      backgroundColor: '#2A231F',
                    },
                  })
                ) : (
                  <ClipVideoPreview
                    uri={remixOriginalUri}
                    isPlaying={isPlaying}
                    isMuted={isMuted}
                  />
                )}
              </View>
              {remixLayout !== 'pip' ? (
                <View
                  style={{
                    width: remixLayout === 'stack' ? '100%' : 2,
                    height: remixLayout === 'stack' ? 2 : '100%',
                    backgroundColor: '#161210',
                  }}
                />
              ) : null}
              <View
                style={
                  remixLayout === 'pip'
                    ? {
                      position: 'absolute',
                      bottom: 12,
                      right: 12,
                      width: 96,
                      height: 136,
                      borderRadius: 10,
                      overflow: 'hidden',
                      borderWidth: 2,
                      borderColor: '#FFFFFF',
                      backgroundColor: '#1F1B17',
                    }
                    : { flex: 1, minWidth: 0, minHeight: 0, overflow: 'hidden', backgroundColor: '#1F1B17' }
                }
              >
                {clips[selectedClip] ? (
                  !clips[selectedClip].isVideo ? (
                    <Image
                      source={{ uri: clips[selectedClip].uri }}
                      style={styles.previewImage}
                      resizeMode="cover"
                    />
                  ) : Platform.OS === 'web' ? (
                    React.createElement('video', {
                      src: clips[selectedClip].uri,
                      autoPlay: isPlaying,
                      loop: true,
                      playsInline: true,
                      muted: isMuted,
                      style: {
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        backgroundColor: '#2A231F',
                      },
                    })
                  ) : (
                    <ClipVideoPreview
                      uri={clips[selectedClip].uri}
                      isPlaying={isPlaying}
                      isMuted={isMuted}
                    />
                  )
                ) : (
                  <View
                    style={{
                      flex: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 12,
                    }}
                  >
                    <Text style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, textAlign: 'center' }}>
                      Your remix clip
                    </Text>
                  </View>
                )}
              </View>
            </View>
          ) : clips[selectedClip] ? (
            <>
              {clips[selectedClip].isVideo && Platform.OS === 'web' ? (
                React.createElement('video', {
                  src: clips[selectedClip].uri,
                  autoPlay: isPlaying,
                  loop: true,
                  playsInline: true,
                  muted: isMuted,
                  style: {
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    backgroundColor: '#2A231F',
                  },
                })
              ) : clips[selectedClip].isVideo ? (
                <ClipVideoPreview
                  uri={clips[selectedClip].uri}
                  isPlaying={isPlaying}
                  isMuted={isMuted}
                />
              ) : (
                <Image
                  source={{ uri: clips[selectedClip].uri }}
                  style={styles.previewImage}
                  resizeMode="cover"
                />
              )}

              {REEL_FILTERS[filterIndex].overlay ? (
                <View
                  pointerEvents="none"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: REEL_FILTERS[filterIndex].overlay as string,
                  }}
                />
              ) : null}

              {showTextOverlay && overlayText ? (
                <View style={styles.textBadge}>
                  <Text style={styles.textBadgeLabel}>{overlayText}</Text>
                </View>
              ) : null}

              {showCaptions && overlayText ? (
                <View style={styles.captionBadge}>
                  <Text style={styles.captionBadgeText}>{overlayText}</Text>
                </View>
              ) : null}

              <TouchableOpacity
                style={styles.playButton}
                onPress={() => setIsPlaying((prev) => !prev)}
                activeOpacity={0.85}
              >
                {isPlaying ? (
                  <Pause color="#FFFFFF" size={24} />
                ) : (
                  <Play color="#FFFFFF" fill="#FFFFFF" size={24} />
                )}
              </TouchableOpacity>
            </>
          ) : (
            <View style={{ alignItems: 'center', gap: 8, padding: 20 }}>
              <Plus color="rgba(255,255,255,0.7)" size={34} strokeWidth={1.8} />
              <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '700' }}>
                Add a clip to edit
              </Text>
              <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, textAlign: 'center' }}>
                Tap here or use + below to select photo or video
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Bottom Timeline & Controls */}
      <View style={styles.bottomSection}>
        {/* Clip Strip */}
        <View style={styles.clipStrip}>
          {clips.map((clip, index) => {
            const isActive = index === selectedClip;
            return (
              <TouchableOpacity
                key={clip.id}
                style={[styles.clipBox, isActive && styles.clipBoxActive]}
                onPress={() => setSelectedClip(index)}
                activeOpacity={0.85}
              >
                {clip.isVideo ? (
                  Platform.OS === 'web' ? (
                    React.createElement('video', {
                      src: clip.uri,
                      muted: true,
                      playsInline: true,
                      style: {
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        backgroundColor: '#352D28',
                      },
                    })
                  ) : (
                    <ClipVideoPreview
                      uri={clip.uri}
                      isPlaying={false}
                      isMuted={true}
                    />
                  )
                ) : (
                  <Image
                    source={{ uri: clip.uri }}
                    style={styles.clipImage}
                    resizeMode="cover"
                  />
                )}
                <Text style={styles.clipDurationBadge}>{clip.duration}s</Text>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={styles.addClipBox}
            onPress={handleAddClip}
            activeOpacity={0.8}
          >
            <Plus color="#FFFFFF" size={20} strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Background Selected Audio Player */}
        {selectedAudio?.previewUrl ? (
          Platform.OS === 'web' ? (
            React.createElement('audio', {
              src: selectedAudio.previewUrl,
              autoPlay: isPlaying && !isMuted,
              loop: true,
              muted: isMuted,
              style: { display: 'none' },
            })
          ) : (
            <EditorAudioPlayer
              uri={selectedAudio.previewUrl}
              isPlaying={isPlaying}
              isMuted={isMuted}
            />
          )
        ) : null}

        {/* Audio Track Pill */}
        <TouchableOpacity
          style={[styles.audioBar, isMuted && styles.audioBarMuted]}
          onPress={() => setIsMuted((prev) => !prev)}
          activeOpacity={0.85}
        >
          <View style={styles.audioLeft}>
            <AudioLines
              color={isMuted ? '#9CA3AF' : '#86F2E4'}
              size={16}
              strokeWidth={2}
            />
            <Text
              style={[styles.audioTitle, isMuted && styles.audioTitleMuted]}
              numberOfLines={1}
            >
              {isMuted
                ? 'Audio Muted'
                : selectedAudio
                  ? `${selectedAudio.trackName} · ${selectedAudio.artistName}`
                  : 'Original Audio'}
            </Text>
          </View>
          <Text
            style={[styles.audioDuration, isMuted && styles.audioTitleMuted]}
          >
            0:{Math.round(totalDuration).toString().padStart(2, '0')}
          </Text>
        </TouchableOpacity>

        {/* Tool Buttons Row (All Working!) */}
        <View style={styles.toolsRow}>
          <TouchableOpacity
            style={styles.toolCard}
            onPress={handleSplit}
            activeOpacity={0.8}
          >
            <Scissors color="#FFFFFF" size={18} strokeWidth={1.75} />
            <Text style={styles.toolLabel}>Split</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toolCard, speedIndex > 0 && styles.toolCardActive]}
            onPress={() => setSpeedIndex((prev) => (prev + 1) % SPEEDS.length)}
            activeOpacity={0.8}
          >
            <Gauge
              color={speedIndex > 0 ? '#F7C6B9' : '#FFFFFF'}
              size={18}
              strokeWidth={1.75}
            />
            <Text
              style={[
                styles.toolLabel,
                speedIndex > 0 && styles.toolLabelActive,
              ]}
            >
              {speed}x
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toolCard, showCaptions && styles.toolCardActive]}
            onPress={() => {
              const next = !showCaptions;
              setShowCaptions(next);
              if (next && !overlayText.trim()) {
                setEditingText(true);
              }
            }}
            activeOpacity={0.8}
          >
            <Subtitles
              color={showCaptions ? '#F7C6B9' : '#FFFFFF'}
              size={18}
              strokeWidth={1.75}
            />
            <Text
              style={[
                styles.toolLabel,
                showCaptions && styles.toolLabelActive,
              ]}
            >
              Captions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toolCard, showTextOverlay && styles.toolCardActive]}
            onPress={() => {
              if (!showTextOverlay) {
                setShowTextOverlay(true);
                setEditingText(true);
              } else {
                setShowTextOverlay(false);
                setEditingText(false);
              }
            }}
            activeOpacity={0.8}
          >
            <Type
              color={showTextOverlay ? '#F7C6B9' : '#FFFFFF'}
              size={18}
              strokeWidth={1.75}
            />
            <Text
              style={[
                styles.toolLabel,
                showTextOverlay && styles.toolLabelActive,
              ]}
            >
              Text
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toolCard, filterIndex > 0 && styles.toolCardActive]}
            onPress={() =>
              setFilterIndex((prev) => (prev + 1) % REEL_FILTERS.length)
            }
            activeOpacity={0.8}
          >
            <Sparkles
              color={filterIndex > 0 ? '#F7C6B9' : '#FFFFFF'}
              size={18}
              strokeWidth={1.75}
            />
            <Text
              style={[
                styles.toolLabel,
                filterIndex > 0 && styles.toolLabelActive,
              ]}
            >
              {REEL_FILTERS[filterIndex].label}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toolCard, isMuted && styles.toolCardActive]}
            onPress={() => setIsMuted((prev) => !prev)}
            activeOpacity={0.8}
          >
            {isMuted ? (
              <VolumeX color="#F7C6B9" size={18} strokeWidth={1.75} />
            ) : (
              <Volume2 color="#FFFFFF" size={18} strokeWidth={1.75} />
            )}
            <Text style={[styles.toolLabel, isMuted && styles.toolLabelActive]}>
              {isMuted ? 'Muted' : 'Volume'}
            </Text>
          </TouchableOpacity>

          {clips.length > 0 ? (
            <TouchableOpacity
              style={styles.toolCard}
              onPress={handleDeleteClip}
              activeOpacity={0.8}
            >
              <Trash2 color="#FFA39E" size={18} strokeWidth={1.75} />
              <Text style={[styles.toolLabel, { color: '#FFA39E' }]}>
                Delete
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1512',
    justifyContent: 'space-between',
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#332B26',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    ...typography.mono,
    color: '#FFFFFF',
    fontSize: 13,
  },
  nextPill: {
    backgroundColor: '#F7C6B9',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  nextText: {
    ...typography.caption,
    color: '#1F1B17',
  },
  editorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.md,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
    backgroundColor: '#2A231F',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    zIndex: 30,
    elevation: 15,
  },
  editorInput: {
    flex: 1,
    ...typography.body,
    color: '#FFFFFF',
    paddingVertical: 4,
  },
  doneBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  doneBtnText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
  previewArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    overflow: 'hidden',
  },
  previewCard: {
    width: '94%',
    maxHeight: '98%',
    aspectRatio: 9 / 14.5,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#2A231F',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  textBadge: {
    position: 'absolute',
    top: 18,
    left: 14,
    right: 14,
    zIndex: 10,
    elevation: 6,
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  textBadgeLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F1B17',
    textAlign: 'center',
  },
  captionBadge: {
    position: 'absolute',
    bottom: 18,
    left: 12,
    right: 12,
    zIndex: 10,
    elevation: 6,
    backgroundColor: 'rgba(26, 21, 18, 0.78)',
    borderRadius: radius.md,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  captionBadgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  playButton: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: 'rgba(26, 21, 18, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  clipStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#26201C',
    borderWidth: 1,
    borderColor: '#3F3631',
    borderRadius: 12,
    padding: 6,
    gap: 6,
  },
  clipBox: {
    flex: 1,
    height: 46,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'transparent',
    position: 'relative',
  },
  clipBoxActive: {
    borderColor: '#F7C6B9',
  },
  clipImage: {
    width: '100%',
    height: '100%',
  },
  clipDurationBadge: {
    position: 'absolute',
    bottom: 2,
    right: 3,
    fontSize: 9,
    fontWeight: '700',
    color: '#FFFFFF',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 3,
    borderRadius: 3,
  },
  addClipBox: {
    width: 46,
    height: 46,
    borderRadius: 8,
    backgroundColor: '#352D28',
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#16332F',
    borderWidth: 1,
    borderColor: '#2A5A53',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
  },
  audioBarMuted: {
    backgroundColor: '#26201C',
    borderColor: '#3F3631',
  },
  audioLeft: {
    flex: 1,
    minWidth: 0,
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  audioTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#86F2E4',
    flexShrink: 1,
  },
  audioTitleMuted: {
    color: '#9CA3AF',
  },
  audioDuration: {
    ...typography.mono,
    fontSize: 11,
    color: '#86F2E4',
  },
  toolsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  toolCard: {
    flex: 1,
    backgroundColor: '#2A231F',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  toolCardActive: {
    backgroundColor: '#3B2B26',
  },
  toolLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  toolLabelActive: {
    color: '#F7C6B9',
  },
});
