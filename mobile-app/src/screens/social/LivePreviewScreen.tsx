import React, { useState } from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Gift,
  Globe,
  MessageSquare,
  Mic,
  MicOff,
  Radio,
  SlidersHorizontal,
  SwitchCamera,
  UserPlus,
  Wand2,
  X,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface LivePreviewScreenProps {
  onClose?: () => void;
  onGoLive?: () => void;
  onOpenSettings?: () => void;
  onOpenAddGuest?: () => void;
}

export default function LivePreviewScreen({
  onClose,
  onGoLive,
  onOpenSettings,
  onOpenAddGuest,
}: LivePreviewScreenProps) {
  const [title, setTitle] = useState('Morning Pour-Over & Q&A');
  const [micOn, setMicOn] = useState(true);
  const [commentsOn, setCommentsOn] = useState(true);
  const [giftsOn, setGiftsOn] = useState(true);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <Image
        source={require('../../../assets/feed_02.png')}
        style={styles.bgImage}
        resizeMode="cover"
      />
      <View style={styles.scrim} />

      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={onClose}
            activeOpacity={0.75}
            accessibilityLabel="Close live preview"
          >
            <X color="#FFFFFF" size={20} strokeWidth={2.2} />
          </TouchableOpacity>

          <View style={styles.connectionPill}>
            <View style={styles.greenDot} />
            <Text style={styles.connectionText}>Connection Strong</Text>
          </View>

          <TouchableOpacity
            style={styles.iconCircle}
            onPress={onOpenSettings}
            activeOpacity={0.75}
            accessibilityLabel="Open live settings"
          >
            <SlidersHorizontal color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Right Floating Tool Rail */}
        <View style={styles.middleArea}>
          <View style={styles.toolRail}>
            <TouchableOpacity style={styles.toolBtn} activeOpacity={0.75}>
              <SwitchCamera color="#FFFFFF" size={20} strokeWidth={1.9} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toolBtn}
              activeOpacity={0.75}
              onPress={() => setMicOn((prev) => !prev)}
            >
              {micOn ? (
                <Mic color="#FFFFFF" size={20} strokeWidth={1.9} />
              ) : (
                <MicOff color="#F87171" size={20} strokeWidth={1.9} />
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.toolBtn} activeOpacity={0.75}>
              <Wand2 color="#FFFFFF" size={20} strokeWidth={1.9} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toolBtn}
              activeOpacity={0.75}
              onPress={onOpenAddGuest}
            >
              <UserPlus color="#FFFFFF" size={20} strokeWidth={1.9} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Setup Card & Go Live CTA */}
        <View style={styles.bottomArea}>
          <View style={styles.setupCard}>
            <View style={styles.hostRow}>
              <Image
                source={require('../../../assets/user_01.jpg')}
                style={styles.avatar}
              />
              <View style={styles.hostInfo}>
                <Text style={styles.hostName}>Alex Rivera</Text>
                <Text style={styles.hostMeta}>142 followers active now</Text>
              </View>

              <View style={styles.publicPill}>
                <Globe color="#FFFFFF" size={12} strokeWidth={2} />
                <Text style={styles.publicText}>Public</Text>
              </View>
            </View>

            <TextInput
              style={styles.titleInput}
              value={title}
              onChangeText={setTitle}
              placeholder="Add a title..."
              placeholderTextColor="rgba(255,255,255,0.5)"
            />

            <View style={styles.togglesRow}>
              <TouchableOpacity
                style={styles.toggleItem}
                activeOpacity={0.75}
                onPress={() => setCommentsOn((prev) => !prev)}
              >
                <MessageSquare
                  color={commentsOn ? '#FFFFFF' : 'rgba(255,255,255,0.45)'}
                  size={15}
                />
                <Text
                  style={[
                    styles.toggleText,
                    !commentsOn && styles.toggleTextOff,
                  ]}
                >
                  {commentsOn ? 'Comments On' : 'Comments Off'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.toggleItem}
                activeOpacity={0.75}
                onPress={() => setGiftsOn((prev) => !prev)}
              >
                <Gift
                  color={giftsOn ? '#FFFFFF' : 'rgba(255,255,255,0.45)'}
                  size={15}
                />
                <Text
                  style={[styles.toggleText, !giftsOn && styles.toggleTextOff]}
                >
                  {giftsOn ? 'Gifts Enabled' : 'Gifts Off'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.goLiveBtn}
            activeOpacity={0.85}
            onPress={onGoLive}
          >
            <Radio color="#FFFFFF" size={18} strokeWidth={2.2} />
            <Text style={styles.goLiveText}>Go Live Now</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#120C08',
    overflow: 'hidden',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(18, 12, 8, 0.2)',
    zIndex: 1,
  },
  safe: {
    flex: 1,
    zIndex: 2,
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(24, 18, 14, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(24, 18, 14, 0.72)',
  },
  greenDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#22C55E',
  },
  connectionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  middleArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  toolRail: {
    backgroundColor: 'rgba(24, 18, 14, 0.74)',
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 9,
    gap: 18,
    alignItems: 'center',
  },
  toolBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomArea: {
    gap: 12,
  },
  setupCard: {
    backgroundColor: 'rgba(28, 19, 14, 0.88)',
    borderRadius: 18,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  hostInfo: {
    flex: 1,
    gap: 1,
  },
  hostName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  hostMeta: {
    color: 'rgba(255, 255, 255, 0.72)',
    fontSize: 12,
  },
  publicPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  publicText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  titleInput: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    color: '#FFFFFF',
    fontSize: 14,
  },
  togglesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  toggleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  toggleText: {
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 12,
    fontWeight: '600',
  },
  toggleTextOff: {
    color: 'rgba(255, 255, 255, 0.45)',
  },
  goLiveBtn: {
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  goLiveText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
