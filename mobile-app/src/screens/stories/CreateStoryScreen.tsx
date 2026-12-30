import React, { useRef, useState } from 'react';
import {
  Animated,
  Image,
  PanResponder,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowRight,
  Music,
  PenLine,
  Star,
  Sticker,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface CreateStoryScreenProps {
  onClose?: () => void;
  onShareStory?: () => void;
  onShareCloseFriends?: () => void;
}

function useDraggable() {
  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.extractOffset();
      },
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: () => {
        pan.flattenOffset();
      },
    })
  ).current;
  return { pan, responder };
}

export default function CreateStoryScreen({
  onClose,
  onShareStory,
  onShareCloseFriends,
}: CreateStoryScreenProps) {
  const [showText, setShowText] = useState(false);
  const [storyText, setStoryText] = useState('Morning ritual ☕');
  const [editingText, setEditingText] = useState(false);
  const [showPoll, setShowPoll] = useState(false);
  const [showMusic, setShowMusic] = useState(false);
  const [showDraw, setShowDraw] = useState(false);
  const [selectedVote, setSelectedVote] = useState<'v60' | 'aeropress'>('v60');

  const labelDrag = useDraggable();
  const pollDrag = useDraggable();
  const musicDrag = useDraggable();
  const drawDrag = useDraggable();

  const handleToggleText = () => {
    if (!showText) {
      setShowText(true);
      setEditingText(true);
    } else if (editingText) {
      setEditingText(false);
    } else {
      setShowText(false);
    }
  };

  return (
    <View style={styles.root}>
      {/* Full-bleed Story Background */}
      <Image
        source={require('../../../assets/onboarding_02.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <View pointerEvents="none" style={styles.bottomScrim} />

      <SafeAreaView style={styles.overlay} edges={['top', 'bottom']}>
        {/* Top Toolbar (All 4 buttons working!) */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.toolCircle}
            onPress={onClose}
            activeOpacity={0.8}
            accessibilityLabel="Close"
          >
            <X color="#FFFFFF" size={20} strokeWidth={2} />
          </TouchableOpacity>

          <View style={styles.rightTools}>
            <TouchableOpacity
              style={[styles.toolCircle, showText && styles.toolCircleActive]}
              onPress={handleToggleText}
              activeOpacity={0.8}
              accessibilityLabel="Add text"
            >
              <Text style={styles.aaText}>Aa</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toolCircle, showPoll && styles.toolCircleActive]}
              onPress={() => setShowPoll((prev) => !prev)}
              activeOpacity={0.8}
              accessibilityLabel="Add poll sticker"
            >
              <Sticker color="#FFFFFF" size={18} strokeWidth={1.75} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toolCircle, showMusic && styles.toolCircleActive]}
              onPress={() => setShowMusic((prev) => !prev)}
              activeOpacity={0.8}
              accessibilityLabel="Add music"
            >
              <Music color="#FFFFFF" size={18} strokeWidth={1.75} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toolCircle, showDraw && styles.toolCircleActive]}
              onPress={() => setShowDraw((prev) => !prev)}
              activeOpacity={0.8}
              accessibilityLabel="Add note"
            >
              <PenLine color="#FFFFFF" size={18} strokeWidth={1.75} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Optional Inline Text Editor when Aa is tapped */}
        {editingText && (
          <View style={styles.textEditorRow}>
            <TextInput
              style={styles.textEditorInput}
              value={storyText}
              onChangeText={setStoryText}
              placeholder="Type your story text..."
              placeholderTextColor="rgba(255,255,255,0.65)"
              autoFocus
            />
            <TouchableOpacity
              style={styles.doneChip}
              onPress={() => setEditingText(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.doneChipText}>Done</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Center Draggable Stickers (Only shown when added!) */}
        <View style={styles.centerSection}>
          {showText && (
            <Animated.View
              {...labelDrag.responder.panHandlers}
              style={[
                styles.labelSticker,
                { transform: labelDrag.pan.getTranslateTransform() },
              ]}
            >
              <Text style={styles.labelStickerText}>
                {storyText || 'Morning ritual ☕'}
              </Text>
            </Animated.View>
          )}

          {showPoll && (
            <Animated.View
              {...pollDrag.responder.panHandlers}
              style={[
                styles.pollCard,
                { transform: pollDrag.pan.getTranslateTransform() },
              ]}
            >
              <Text style={styles.pollQuestion}>V60 or AeroPress today?</Text>

              <TouchableOpacity
                style={styles.pollOption}
                onPress={() => setSelectedVote('v60')}
                activeOpacity={0.85}
              >
                <View style={[styles.pollFill, { width: '68%' }]} />
                <Text style={styles.pollLabel}>V60 Pour-over</Text>
                <Text
                  style={[
                    styles.pollPercent,
                    selectedVote === 'v60' && styles.pollPercentActive,
                  ]}
                >
                  68%
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.pollOption}
                onPress={() => setSelectedVote('aeropress')}
                activeOpacity={0.85}
              >
                <View style={[styles.pollFill, { width: '32%' }]} />
                <Text style={styles.pollLabel}>AeroPress</Text>
                <Text
                  style={[
                    styles.pollPercent,
                    selectedVote === 'aeropress' && styles.pollPercentActive,
                  ]}
                >
                  32%
                </Text>
              </TouchableOpacity>
            </Animated.View>
          )}

          {showMusic && (
            <Animated.View
              {...musicDrag.responder.panHandlers}
              style={[
                styles.musicSticker,
                { transform: musicDrag.pan.getTranslateTransform() },
              ]}
            >
              <Music color={colors.primary} size={16} strokeWidth={2} />
              <Text style={styles.musicText}>Golden Hour · Slow Tape</Text>
            </Animated.View>
          )}

          {showDraw && (
            <Animated.View
              {...drawDrag.responder.panHandlers}
              style={[
                styles.drawSticker,
                { transform: drawDrag.pan.getTranslateTransform() },
              ]}
            >
              <PenLine color="#FFFFFF" size={14} strokeWidth={2} />
              <Text style={styles.drawText}>Shot on Kanso 35mm</Text>
            </Animated.View>
          )}
        </View>

        {/* Bottom Footer Buttons */}
        <View style={styles.footerRow}>
          <TouchableOpacity
            style={styles.closeFriendsPill}
            onPress={onShareCloseFriends ?? onShareStory}
            activeOpacity={0.85}
          >
            <Star color="#22C55E" size={16} strokeWidth={2.2} />
            <Text style={styles.closeFriendsText}>Close Friends</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.yourStoryPill}
            onPress={onShareStory}
            activeOpacity={0.85}
          >
            <Text style={styles.yourStoryText}>Your Story</Text>
            <ArrowRight color="#FFFFFF" size={16} strokeWidth={2.2} />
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
  bottomScrim: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rightTools: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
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
  aaText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  textEditorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(31, 27, 23, 0.85)',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  textEditorInput: {
    flex: 1,
    ...typography.body,
    color: '#FFFFFF',
    paddingVertical: 4,
  },
  doneChip: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  doneChipText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  labelSticker: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  labelStickerText: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  pollCard: {
    width: '78%',
    backgroundColor: 'rgba(255, 248, 245, 0.94)',
    borderRadius: 14,
    padding: spacing.md,
    gap: spacing.sm,
  },
  pollQuestion: {
    ...typography.button,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  pollOption: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 9,
    overflow: 'hidden',
  },
  pollFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#F6ECE6',
  },
  pollLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
    zIndex: 1,
  },
  pollPercent: {
    ...typography.mono,
    fontSize: 12,
    color: colors.textSecondary,
    zIndex: 1,
  },
  pollPercentActive: {
    color: colors.primary,
  },
  musicSticker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 248, 245, 0.94)',
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  musicText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  drawSticker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(166, 51, 27, 0.9)',
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  drawText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
  footerRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  closeFriendsPill: {
    flex: 1,
    minHeight: 44,
    backgroundColor: 'rgba(31, 27, 23, 0.85)',
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  closeFriendsText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
  yourStoryPill: {
    flex: 1,
    minHeight: 44,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  yourStoryText: {
    ...typography.button,
    color: '#FFFFFF',
  },
});
