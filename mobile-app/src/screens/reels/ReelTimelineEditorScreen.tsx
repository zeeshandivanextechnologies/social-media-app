import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import {
  ArrowLeft,
  AudioLines,
  Gauge,
  Pause,
  Play,
  Plus,
  Scissors,
  Subtitles,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface ReelTimelineEditorScreenProps {
  onBack?: () => void;
  onNext?: () => void;
}

interface ClipItem {
  id: string;
  source: any;
  duration: number;
}

const INITIAL_CLIPS: ClipItem[] = [
  { id: '1', source: require('../../../assets/onboarding_01.png'), duration: 8 },
  { id: '2', source: require('../../../assets/onboarding_02.png'), duration: 8 },
  { id: '3', source: require('../../../assets/feed_01.png'), duration: 8 },
];

const SPEEDS = [1, 1.5, 2, 0.5] as const;

export default function ReelTimelineEditorScreen({
  onBack,
  onNext,
}: ReelTimelineEditorScreenProps) {
  const [clips, setClips] = useState<ClipItem[]>(INITIAL_CLIPS);
  const [selectedClip, setSelectedClip] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [showCaptions, setShowCaptions] = useState(false);
  const [showTextOverlay, setShowTextOverlay] = useState(false);
  const [overlayText, setOverlayText] = useState('Morning in Kyoto');
  const [editingText, setEditingText] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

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
        quality: 0.9,
      });
      if (!result.canceled && result.assets.length > 0) {
        const newClip: ClipItem = {
          id: `${Date.now()}`,
          source: { uri: result.assets[0].uri },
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
        <View style={styles.previewCard}>
          <Image
            source={clips[selectedClip]?.source}
            style={styles.previewImage}
            resizeMode="cover"
          />

          {showTextOverlay && (
            <View style={styles.textBadge}>
              <Text style={styles.textBadgeLabel}>{overlayText}</Text>
            </View>
          )}

          {showCaptions && (
            <View style={styles.captionBadge}>
              <Text style={styles.captionBadgeText}>
                &ldquo;Quiet morning walk through Higashiyama&rdquo;
              </Text>
            </View>
          )}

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
        </View>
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
                <Image
                  source={clip.source}
                  style={styles.clipImage}
                  resizeMode="cover"
                />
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
            >
              {isMuted ? 'Audio Muted' : 'Dawn Loop · Original Audio'}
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
            onPress={() => setShowCaptions((prev) => !prev)}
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
    backgroundColor: '#2A231F',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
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
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  previewCard: {
    width: '82%',
    aspectRatio: 9 / 14,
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
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  textBadgeLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F1B17',
  },
  captionBadge: {
    position: 'absolute',
    bottom: 18,
    left: 12,
    right: 12,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  audioTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#86F2E4',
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
