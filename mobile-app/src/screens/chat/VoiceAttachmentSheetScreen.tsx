import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  BarChart2,
  Camera,
  Contrast,
  FileText,
  Image as ImageIcon,
  MapPin,
  Send,
  Trash2,
  User,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface VoiceAttachmentSheetScreenProps {
  onBack?: () => void;
  onSendVoice?: (durationSec: number) => void;
  onDeleteVoice?: () => void;
  onSelectAttachment?: (type: string) => void;
}

const WAVE_BARS = [8, 16, 12, 22, 14, 18, 10];

const ATTACHMENTS = [
  {
    id: 'gallery',
    label: 'Gallery',
    bg: '#EED3CA',
    iconColor: '#8B2E19',
    Icon: ImageIcon,
  },
  {
    id: 'camera',
    label: 'Camera',
    bg: '#9BF3E8',
    iconColor: '#0E4E47',
    Icon: Camera,
  },
  {
    id: 'document',
    label: 'Document',
    bg: '#DCEBFF',
    iconColor: '#1A4B7C',
    Icon: FileText,
  },
  {
    id: 'location',
    label: 'Location',
    bg: '#DDF8E6',
    iconColor: '#14532D',
    Icon: MapPin,
  },
  {
    id: 'poll',
    label: 'Poll',
    bg: '#FBF0C3',
    iconColor: '#6D350A',
    Icon: BarChart2,
  },
  {
    id: 'contact',
    label: 'Contact',
    bg: '#EAE3DE',
    iconColor: '#2F2A26',
    Icon: User,
  },
];

export default function VoiceAttachmentSheetScreen({
  onBack,
  onSendVoice,
  onDeleteVoice,
  onSelectAttachment,
}: VoiceAttachmentSheetScreenProps) {
  const [seconds, setSeconds] = useState(8);
  const [isRecording, setIsRecording] = useState(true);

  useEffect(() => {
    if (!isRecording) return;
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecording]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleDelete = () => {
    setIsRecording(false);
    setSeconds(0);
    onDeleteVoice?.();
  };

  const handleSend = () => {
    setIsRecording(false);
    onSendVoice?.(seconds);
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
          <Text style={styles.headerTitle}>Sophia Wilson</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      {/* Messages Area */}
      <View style={styles.chatArea}>
        <View style={styles.incomingBubble}>
          <Text style={styles.incomingText}>
            Can you send the location pin and raw file?
          </Text>
        </View>
      </View>

      {/* Voice Note Recording Pill */}
      <View style={styles.voiceBarWrapper}>
        <View style={styles.voiceBar}>
          <TouchableOpacity
            style={styles.trashButton}
            onPress={handleDelete}
            activeOpacity={0.75}
            accessibilityLabel="Delete voice note"
          >
            <Trash2 color={colors.primary} size={18} strokeWidth={2} />
          </TouchableOpacity>

          <View style={styles.timerGroup}>
            <View style={[styles.recordDot, !isRecording && styles.recordDotPaused]} />
            <Text style={styles.timerText}>{formatTime(seconds)}</Text>
          </View>

          <View style={styles.waveform}>
            {WAVE_BARS.map((height, idx) => (
              <View
                key={idx}
                style={[styles.waveBar, { height }]}
              />
            ))}
          </View>

          <TouchableOpacity
            style={styles.sendButton}
            onPress={handleSend}
            activeOpacity={0.85}
            accessibilityLabel="Send voice note"
          >
            <Send color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Attachment Bottom Sheet */}
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <View style={styles.grid}>
          {ATTACHMENTS.map(({ id, label, bg, iconColor, Icon }) => (
            <TouchableOpacity
              key={id}
              style={styles.gridItem}
              onPress={() => onSelectAttachment?.(id)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconTile, { backgroundColor: bg }]}>
                <Icon color={iconColor} size={22} strokeWidth={1.9} />
              </View>
              <Text style={styles.gridLabel}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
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
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  chatArea: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  incomingBubble: {
    alignSelf: 'flex-start',
    maxWidth: '78%',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  incomingText: {
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  voiceBarWrapper: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  voiceBar: {
    height: 56,
    borderRadius: 999,
    backgroundColor: '#F3E3DC',
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trashButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F6D7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  recordDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  recordDotPaused: {
    opacity: 0.4,
  },
  timerText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  waveBar: {
    width: 3,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    backgroundColor: '#FCF2EB',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 10,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D9B8B0',
    marginBottom: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
  },
  gridItem: {
    width: '30%',
    alignItems: 'center',
    gap: 7,
  },
  iconTile: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
