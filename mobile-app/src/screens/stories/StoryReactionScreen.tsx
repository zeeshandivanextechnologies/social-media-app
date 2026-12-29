import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  CheckCircle2,
  Contrast,
  MessageSquare,
  X,
} from 'lucide-react-native';
import { colors } from '../../theme';

const EMOJIS = ['❤️', '🔥', '👏', '✨', '😂', '😮', '😢', '🙌'];

interface StoryReactionScreenProps {
  onClose?: () => void;
  onWriteReply?: () => void;
}

export default function StoryReactionScreen({
  onClose,
  onWriteReply,
}: StoryReactionScreenProps) {
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>('❤️');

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
              accessibilityLabel="Close reactions"
            >
              <X color="#FFFFFF" size={18} strokeWidth={2.2} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Reactions Sheet */}
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.sheetHeader}>
            <View>
              <Text style={styles.sheetTitle}>Quick Reactions</Text>
              <Text style={styles.sheetSub}>
                Tap an emoji to react to this story
              </Text>
            </View>
            <TouchableOpacity activeOpacity={0.7}>
              <Contrast
                color={colors.textPrimary}
                size={20}
                strokeWidth={1.85}
              />
            </TouchableOpacity>
          </View>

          {/* 4x2 Emoji Grid */}
          <View style={styles.emojiGrid}>
            {EMOJIS.map((emoji) => {
              const isSelected = selectedEmoji === emoji;
              return (
                <TouchableOpacity
                  key={emoji}
                  style={[
                    styles.emojiCard,
                    isSelected && styles.emojiCardActive,
                  ]}
                  onPress={() => setSelectedEmoji(emoji)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.emojiText}>{emoji}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Sent Confirmation Banner */}
          {selectedEmoji && (
            <View style={styles.sentBanner}>
              <View style={styles.sentLeft}>
                <CheckCircle2 color="#14532D" size={16} strokeWidth={2.2} />
                <Text style={styles.sentText}>
                  Sent {selectedEmoji} to sophia.studio
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setSelectedEmoji(null)}
                activeOpacity={0.7}
              >
                <Text style={styles.undoText}>Undo</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Write a reply button */}
          <TouchableOpacity
            style={styles.replyBtn}
            onPress={onWriteReply}
            activeOpacity={0.8}
          >
            <MessageSquare
              color={colors.textPrimary}
              size={17}
              strokeWidth={2}
            />
            <Text style={styles.replyBtnText}>Write a reply instead</Text>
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
    paddingBottom: 20,
  },
  handle: {
    alignSelf: 'center',
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D9B8B0',
    marginBottom: 14,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sheetSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginBottom: 14,
  },
  emojiCard: {
    width: '23%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiCardActive: {
    backgroundColor: '#F7E7E0',
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  emojiText: {
    fontSize: 22,
  },
  sentBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#DCFCE7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  sentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sentText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#14532D',
  },
  undoText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#14532D',
    textDecorationLine: 'underline',
  },
  replyBtn: {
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
  replyBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
