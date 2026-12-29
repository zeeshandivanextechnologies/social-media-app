import React, { useEffect, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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
  Mic,
  Pause,
  Phone,
  Play,
  Send,
  Trash2,
  User,
  Video,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface DirectChatScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onOpenVoiceSheet?: () => void;
  onToggleTheme?: () => void;
}

const WAVE_HEIGHTS = [10, 16, 22, 14, 24, 18, 12, 20, 10];
const RECORD_WAVE_BARS = [8, 16, 12, 22, 14, 18, 10];

const ATTACHMENTS = [
  { id: 'gallery', label: 'Gallery', bg: '#EED3CA', iconColor: '#8B2E19', Icon: ImageIcon },
  { id: 'camera', label: 'Camera', bg: '#9BF3E8', iconColor: '#0E4E47', Icon: Camera },
  { id: 'document', label: 'Document', bg: '#DCEBFF', iconColor: '#1A4B7C', Icon: FileText },
  { id: 'location', label: 'Location', bg: '#DDF8E6', iconColor: '#14532D', Icon: MapPin },
  { id: 'poll', label: 'Poll', bg: '#FBF0C3', iconColor: '#6D350A', Icon: BarChart2 },
  { id: 'contact', label: 'Contact', bg: '#EAE3DE', iconColor: '#2F2A26', Icon: User },
];

export default function DirectChatScreen({
  onBack,
  onOpenProfile,
  onOpenVoiceSheet,
  onToggleTheme,
}: DirectChatScreenProps) {
  const [message, setMessage] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);

  useEffect(() => {
    if (!isRecordingVoice) return;
    const timer = setInterval(() => {
      setRecordSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecordingVoice]);

  const formatRecordTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleStartVoice = () => {
    setRecordSeconds(0);
    setIsRecordingVoice(true);
  };

  const handleCancelVoice = () => {
    setIsRecordingVoice(false);
    setRecordSeconds(0);
  };

  const handleSendVoice = () => {
    const label = `Voice note (${formatRecordTime(recordSeconds)})`;
    setSentMessages((prev) => [...prev, label]);
    setIsRecordingVoice(false);
    setRecordSeconds(0);
  };

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setSentMessages((prev) => [...prev, trimmed]);
    setMessage('');
  };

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

            <TouchableOpacity
              style={styles.profileRow}
              onPress={onOpenProfile}
              activeOpacity={0.75}
            >
              <View style={styles.avatarWrapper}>
                <Image
                  source={require('../../../assets/user_04.jpg')}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View style={styles.onlineDot} />
              </View>
              <View>
                <Text style={styles.name}>Sophia Wilson</Text>
                <Text style={styles.status}>Active now</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onToggleTheme}
              activeOpacity={0.7}
            >
              <Contrast color={colors.textPrimary} size={19} strokeWidth={1.75} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <Phone color={colors.textPrimary} size={19} strokeWidth={1.75} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <Video color={colors.textPrimary} size={20} strokeWidth={1.75} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Messages Stream */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.datePill}>
            <Text style={styles.dateText}>Today · 10:14 AM</Text>
          </View>

          {/* Incoming Message */}
          <View style={styles.incomingRow}>
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.miniAvatar}
              resizeMode="cover"
            />
            <View style={styles.incomingBubble}>
              <Text style={styles.incomingText}>
                Morning! Just finished shooting the living room set—want a
                preview?
              </Text>
            </View>
          </View>

          {/* Outgoing Message */}
          <View style={styles.outgoingBlock}>
            <View style={styles.outgoingBubble}>
              <Text style={styles.outgoingText}>
                Yes please! Especially the oak bench angle.
              </Text>
            </View>
            <Text style={styles.receiptText}>10:16 AM · Read</Text>
          </View>

          {/* Incoming Photo Message */}
          <View style={styles.incomingRow}>
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.miniAvatar}
              resizeMode="cover"
            />
            <View style={styles.photoBubble}>
              <Image
                source={require('../../../assets/feed_01.png')}
                style={styles.chatPhoto}
                resizeMode="cover"
              />
              <View style={styles.reactionPill}>
                <Text style={styles.reactionText}>❤️ 1</Text>
              </View>
            </View>
          </View>

          {/* Outgoing Voice Message */}
          <View style={styles.outgoingBlock}>
            <TouchableOpacity
              style={styles.voiceBubble}
              onPress={() => setIsPlayingVoice((prev) => !prev)}
              activeOpacity={0.85}
            >
              <View style={styles.voicePlayCircle}>
                {isPlayingVoice ? (
                  <Pause color="#FFFFFF" size={14} />
                ) : (
                  <Play color="#FFFFFF" fill="#FFFFFF" size={14} />
                )}
              </View>

              <View style={styles.waveform}>
                {WAVE_HEIGHTS.map((h, i) => (
                  <View key={i} style={[styles.waveBar, { height: h }]} />
                ))}
              </View>

              <Text style={styles.voiceDuration}>0:14</Text>
            </TouchableOpacity>
            <Text style={styles.receiptText}>10:19 AM · Delivered</Text>
          </View>

          {/* Live Sent Messages */}
          {sentMessages.map((msg, i) => (
            <View key={i} style={styles.outgoingBlock}>
              <View style={styles.outgoingBubble}>
                <Text style={styles.outgoingText}>{msg}</Text>
              </View>
              <Text style={styles.receiptText}>Just now · Sent</Text>
            </View>
          ))}
        </ScrollView>

        {/* Bottom Composer / Inline Voice Recorder */}
        {isRecordingVoice ? (
          <View style={styles.voiceBarWrapper}>
            <View style={styles.voiceBar}>
              <TouchableOpacity
                style={styles.trashButton}
                onPress={handleCancelVoice}
                activeOpacity={0.75}
                accessibilityLabel="Delete voice note"
              >
                <Trash2 color={colors.primary} size={18} strokeWidth={2} />
              </TouchableOpacity>

              <View style={styles.timerGroup}>
                <View style={styles.recordDot} />
                <Text style={styles.timerText}>
                  {formatRecordTime(recordSeconds)}
                </Text>
              </View>

              <View style={styles.recordWaveform}>
                {RECORD_WAVE_BARS.map((height, idx) => (
                  <View key={idx} style={[styles.recordWaveBar, { height }]} />
                ))}
              </View>

              <TouchableOpacity
                style={styles.voiceSendButton}
                onPress={handleSendVoice}
                activeOpacity={0.85}
                accessibilityLabel="Send voice note"
              >
                <Send color="#FFFFFF" size={18} strokeWidth={2} />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.composerBar}>
            <TouchableOpacity style={styles.cameraCircle} activeOpacity={0.85}>
              <Camera color="#FFFFFF" size={18} strokeWidth={2} />
            </TouchableOpacity>

            <View
              style={[
                styles.inputBox,
                isInputFocused && styles.inputBoxFocused,
              ]}
            >
              <TextInput
                style={styles.input}
                value={message}
                onChangeText={setMessage}
                placeholder="Message..."
                placeholderTextColor="#6B7280"
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onSubmitEditing={handleSend}
              />
            </View>

            {message.trim().length > 0 ? (
              <TouchableOpacity
                style={styles.cameraCircle}
                onPress={handleSend}
                activeOpacity={0.85}
              >
                <Send color="#FFFFFF" size={16} strokeWidth={2} />
              </TouchableOpacity>
            ) : (
              <View style={styles.composerIcons}>
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={handleStartVoice}
                  activeOpacity={0.7}
                  accessibilityLabel="Record voice note"
                >
                  <Mic color={colors.textPrimary} size={20} strokeWidth={1.75} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={() => setShowAttachmentModal(true)}
                  activeOpacity={0.7}
                  accessibilityLabel="Open attachments"
                >
                  <ImageIcon
                    color={colors.textPrimary}
                    size={20}
                    strokeWidth={1.75}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

        {/* Attachment Bottom Sheet Modal */}
        <Modal
          visible={showAttachmentModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowAttachmentModal(false)}
        >
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setShowAttachmentModal(false)}
          >
            <Pressable style={styles.attachmentSheet} onPress={() => {}}>
              <View style={styles.sheetHandle} />
              <View style={styles.attachmentGrid}>
                {ATTACHMENTS.map(({ id, label, bg, iconColor, Icon }) => (
                  <TouchableOpacity
                    key={id}
                    style={styles.attachmentItem}
                    onPress={() => setShowAttachmentModal(false)}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.attachmentTile, { backgroundColor: bg }]}>
                      <Icon color={iconColor} size={22} strokeWidth={1.9} />
                    </View>
                    <Text style={styles.attachmentLabel}>{label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      </KeyboardAvoidingView>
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
    height: 58,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    flex: 1,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatarWrapper: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    position: 'relative',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: radius.full,
    backgroundColor: '#16A34A',
    borderWidth: 1.5,
    borderColor: colors.background,
  },
  name: {
    ...typography.button,
    color: colors.textPrimary,
  },
  status: {
    ...typography.mono,
    fontSize: 11,
    color: '#15803D',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  datePill: {
    alignSelf: 'center',
    backgroundColor: '#F6ECE6',
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  dateText: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  incomingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.xs,
    maxWidth: '85%',
  },
  miniAvatar: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
  },
  incomingBubble: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexShrink: 1,
  },
  incomingText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  outgoingBlock: {
    alignItems: 'flex-end',
    gap: 3,
  },
  outgoingBubble: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    borderBottomRightRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: '80%',
  },
  outgoingText: {
    ...typography.body,
    color: '#FFFFFF',
  },
  receiptText: {
    ...typography.mono,
    fontSize: 10,
    color: colors.textSecondary,
  },
  photoBubble: {
    width: 220,
    height: 168,
    borderRadius: 14,
    overflow: 'visible',
    position: 'relative',
  },
  chatPhoto: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reactionPill: {
    position: 'absolute',
    bottom: -10,
    right: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  reactionText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  voiceBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.primary,
    borderRadius: 16,
    borderBottomRightRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  voicePlayCircle: {
    width: 30,
    height: 30,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  waveBar: {
    width: 3,
    borderRadius: radius.full,
    backgroundColor: '#FFFFFF',
  },
  voiceDuration: {
    ...typography.mono,
    fontSize: 11,
    color: '#FFFFFF',
  },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  cameraCircle: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputBox: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    ...typography.body,
    color: colors.textPrimary,
    padding: 0,
  },
  composerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  voiceBarWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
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
  timerText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  recordWaveform: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  recordWaveBar: {
    width: 3,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
  voiceSendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 23, 0.3)',
    justifyContent: 'flex-end',
  },
  attachmentSheet: {
    backgroundColor: '#FCF2EB',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 10,
    paddingBottom: 28,
    paddingHorizontal: 20,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D9B8B0',
    marginBottom: 18,
  },
  attachmentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
  },
  attachmentItem: {
    width: '30%',
    alignItems: 'center',
    gap: 7,
  },
  attachmentTile: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachmentLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
