import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Contrast, Mic, Send, X } from 'lucide-react-native';
import { colors } from '../../theme';

const QUICK_REPLIES = [
  'Love this light!',
  'Where in Kyoto is this?',
  'Amazing framing',
];

interface StoryReplyScreenProps {
  onClose?: () => void;
  onSend?: (text: string) => void;
}

export default function StoryReplyScreen({
  onClose,
  onSend,
}: StoryReplyScreenProps) {
  const [reply, setReply] = useState('That morning mist looks so calm!');
  const [isFocused, setIsFocused] = useState(false);

  const handleSend = () => {
    const trimmed = reply.trim();
    if (!trimmed) return;
    onSend?.(trimmed);
  };

  return (
    <View style={styles.root}>
      {/* Background Story Image */}
      <Image
        source={require('../../../assets/feed_02.png')}
        style={styles.bgImage}
        resizeMode="cover"
      />
      <View style={styles.dimLayer} />

      <SafeAreaView style={styles.overlay} edges={['top', 'bottom']}>
        {/* Top Story Progress + Author */}
        <View style={styles.topSection}>
          <View style={styles.progressRow}>
            <View style={styles.track}>
              <View style={[styles.fill, { width: '100%' }]} />
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: '40%' }]} />
            </View>
            <View style={styles.track} />
            <View style={styles.track} />
          </View>

          <View style={styles.headerRow}>
            <View style={styles.authorLeft}>
              <Image
                source={require('../../../assets/user_04.jpg')}
                style={styles.avatar}
              />
              <Text style={styles.username}>sophia.studio</Text>
              <Text style={styles.timeText}>42m</Text>
            </View>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={onClose}
              activeOpacity={0.75}
              accessibilityLabel="Close story reply"
            >
              <X color="#FFFFFF" size={18} strokeWidth={2.2} />
            </TouchableOpacity>
          </View>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {/* Bottom Reply Sheet */}
          <View style={styles.sheet}>
            <View style={styles.handle} />

            {/* Replying To Card */}
            <View style={styles.replyingCard}>
              <Image
                source={require('../../../assets/feed_02.png')}
                style={styles.replyThumb}
                resizeMode="cover"
              />
              <View style={styles.replyInfo}>
                <Text style={styles.replyLabel}>Replying to story</Text>
                <Text style={styles.replyMeta}>
                  sophia.studio · Higashiyama, Kyoto
                </Text>
              </View>
              <TouchableOpacity activeOpacity={0.7}>
                <Contrast
                  color={colors.textPrimary}
                  size={18}
                  strokeWidth={1.9}
                />
              </TouchableOpacity>
            </View>

            {/* Quick Reply Chips */}
            <View style={styles.chipsWrap}>
              {QUICK_REPLIES.map((chip) => (
                <TouchableOpacity
                  key={chip}
                  style={styles.chip}
                  onPress={() => setReply(chip)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.chipText}>{chip}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Composer Row */}
            <View style={styles.composerRow}>
              <TouchableOpacity style={styles.micBtn} activeOpacity={0.8}>
                <Mic color={colors.textPrimary} size={18} strokeWidth={2} />
              </TouchableOpacity>

              <View
                style={[styles.inputBox, isFocused && styles.inputBoxFocused]}
              >
                <TextInput
                  style={styles.input}
                  value={reply}
                  onChangeText={setReply}
                  placeholder="Write a reply..."
                  placeholderTextColor="#8F7872"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onSubmitEditing={handleSend}
                />
              </View>

              <TouchableOpacity
                style={styles.sendBtn}
                onPress={handleSend}
                activeOpacity={0.85}
                accessibilityLabel="Send reply"
              >
                <Send color="#FFFFFF" size={18} strokeWidth={2} />
              </TouchableOpacity>
            </View>

            <Text style={styles.helperText}>
              Your reply will appear in your direct chat with Sophia.
            </Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1F1B17',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  dimLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(31, 27, 23, 0.35)',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topSection: {
    paddingHorizontal: 14,
    paddingTop: 8,
    gap: 10,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 4,
  },
  track: {
    flex: 1,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.35)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  username: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  timeText: {
    fontSize: 12.5,
    color: 'rgba(255,255,255,0.8)',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(31, 27, 23, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    backgroundColor: '#FFF8F5',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 18,
  },
  handle: {
    alignSelf: 'center',
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D9B8B0',
    marginBottom: 14,
  },
  replyingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 10,
    gap: 10,
    marginBottom: 14,
  },
  replyThumb: {
    width: 42,
    height: 42,
    borderRadius: 8,
  },
  replyInfo: {
    flex: 1,
  },
  replyLabel: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  replyMeta: {
    marginTop: 1,
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  micBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputBox: {
    flex: 1,
    height: 42,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    fontSize: 13.5,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helperText: {
    textAlign: 'center',
    fontSize: 11.5,
    color: colors.textSecondary,
  },
});
