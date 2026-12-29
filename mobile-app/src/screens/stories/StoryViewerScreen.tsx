import React, { useRef, useState } from 'react';
import {
  Animated,
  Image,
  KeyboardAvoidingView,
  PanResponder,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Heart,
  MapPin,
  MoreHorizontal,
  Send,
  Volume2,



  VolumeX,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface StoryViewerScreenProps {
  onClose?: () => void;
  onOpenInsights?: () => void;
}

const REACTIONS = ['❤️', '🔥', '👏', '✨'];

export default function StoryViewerScreen({
  onClose,
  onOpenInsights,
}: StoryViewerScreenProps) {
  const [muted, setMuted] = useState(false);
  const [liked, setLiked] = useState(false);
  const [reply, setReply] = useState('');
  const [lastReaction, setLastReaction] = useState<string | null>(null);

  // Draggable sticker position (Instagram-style PanResponder)
  const stickerPan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        stickerPan.extractOffset();
      },
      onPanResponderMove: Animated.event(
        [null, { dx: stickerPan.x, dy: stickerPan.y }],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: () => {
        stickerPan.flattenOffset();
      },
    })
  ).current;

  return (
    <View style={styles.root}>
      {/* Full-bleed Story Image */}
      <Image
        source={require('../../../assets/stories_01.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <SafeAreaView style={styles.overlay} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {/* Top Progress + Author Bar */}
          <View style={styles.topSection}>
            <View style={styles.progressRow}>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: '100%' }]} />
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: '40%' }]} />
              </View>
              <View style={styles.progressTrack} />
              <View style={styles.progressTrack} />
            </View>

            <View style={styles.headerRow}>
              <View style={styles.authorLeft}>
                <Image
                  source={require('../../../assets/user_04.jpg')}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <Text style={styles.username}>sophia.studio</Text>
                <Text style={styles.timeText}>42m</Text>
              </View>

              <View style={styles.headerActions}>
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={() => setMuted((prev) => !prev)}
                  activeOpacity={0.75}
                >
                  {muted ? (
                    <VolumeX color="#FFFFFF" size={20} strokeWidth={1.75} />
                  ) : (
                    <Volume2 color="#FFFFFF" size={20} strokeWidth={1.75} />
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={onOpenInsights}
                  activeOpacity={0.75}
                >
                  <MoreHorizontal color="#FFFFFF" size={20} strokeWidth={1.75} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={onClose}
                  activeOpacity={0.75}
                >
                  <X color="#FFFFFF" size={22} strokeWidth={2} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Center Draggable Location Sticker */}
          <View style={styles.centerSection}>
            <Animated.View
              {...panResponder.panHandlers}
              style={[
                styles.locationSticker,
                { transform: stickerPan.getTranslateTransform() },
              ]}
            >
              <MapPin color={colors.primary} size={16} strokeWidth={2.2} />
              <Text style={styles.locationText}>Higashiyama, Kyoto</Text>
            </Animated.View>

            {lastReaction && (
              <Text style={styles.reactionToast}>{lastReaction}</Text>
            )}
          </View>

          {/* Bottom Reactions + Reply Composer */}
          <View style={styles.bottomSection}>
            <View style={styles.reactionsRow}>
              {REACTIONS.map((emoji) => (
                <TouchableOpacity
                  key={emoji}
                  style={styles.reactionCircle}
                  onPress={() => setLastReaction(emoji)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.reactionEmoji}>{emoji}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.replyRow}>
              <View style={styles.replyInputBox}>
                <TextInput
                  style={styles.replyInput}
                  value={reply}
                  onChangeText={setReply}
                  placeholder="Reply to sophia.studio..."
                  placeholderTextColor="rgba(255,255,255,0.75)"
                />
              </View>

              <TouchableOpacity
                style={styles.circleAction}
                onPress={() => setLiked((prev) => !prev)}
                activeOpacity={0.8}
              >
                <Heart
                  color={liked ? colors.primary : '#FFFFFF'}
                  fill={liked ? colors.primary : 'transparent'}
                  size={20}
                  strokeWidth={2}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.circleAction}
                onPress={() => setReply('')}
                activeOpacity={0.8}
              >
                <Send color="#FFFFFF" size={18} strokeWidth={2} />
              </TouchableOpacity>
            </View>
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
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
  },
  flex: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.md,
  },
  topSection: {
    gap: spacing.sm,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 4,
  },
  progressTrack: {
    flex: 1,
    height: 2.5,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    overflow: 'hidden',
  },
  progressFill: {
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
    gap: spacing.sm,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  username: {
    ...typography.button,
    color: '#FFFFFF',
  },
  timeText: {
    ...typography.mono,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerSection: {
    alignItems: 'center',
    gap: spacing.md,
  },
  locationSticker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 248, 245, 0.94)',
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  locationText: {
    ...typography.button,
    fontSize: 13,
    color: colors.textPrimary,
  },
  reactionToast: {
    fontSize: 44,
  },
  bottomSection: {
    gap: spacing.md,
  },
  reactionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  reactionCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reactionEmoji: {
    fontSize: 20,
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  replyInputBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.45)',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    backgroundColor: 'rgba(31, 27, 23, 0.35)',
  },
  replyInput: {
    ...typography.body,
    color: '#FFFFFF',
    padding: 0,
  },
  circleAction: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
