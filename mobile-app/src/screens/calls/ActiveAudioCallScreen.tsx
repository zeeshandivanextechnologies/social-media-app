import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ChevronDown,
  Lock,
  Mic,
  MicOff,
  PhoneOff,
  UserPlus,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react-native';

interface ActiveAudioCallScreenProps {
  onMinimize?: () => void;
  onEndCall?: () => void;
  onSwitchToVideo?: () => void;
  onAddParticipant?: () => void;
}

export default function ActiveAudioCallScreen({
  onMinimize,
  onEndCall,
  onSwitchToVideo,
  onAddParticipant,
}: ActiveAudioCallScreenProps) {
  const [seconds, setSeconds] = useState(4 * 60 + 18); // 04:18
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDuration = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.topCircle}
          onPress={onMinimize}
          activeOpacity={0.75}
          accessibilityLabel="Minimize call"
        >
          <ChevronDown color="#F5EDE8" size={20} strokeWidth={2} />
        </TouchableOpacity>

        <View style={styles.encryptedPill}>
          <Lock color="#5FE3CF" size={13} strokeWidth={2} />
          <Text style={styles.encryptedText}>End-to-end encrypted</Text>
        </View>

        <TouchableOpacity
          style={styles.topCircle}
          onPress={onAddParticipant}
          activeOpacity={0.75}
          accessibilityLabel="Add participant"
        >
          <UserPlus color="#F5EDE8" size={18} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {/* Center Caller Hero */}
      <View style={styles.center}>
        <View style={styles.avatarOuterRing}>
          <View style={styles.avatarInnerRing}>
            <Image
              source={require('../../../assets/video_01.png')}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>
        </View>

        <Text style={styles.callerName}>Sophia Wilson</Text>
        <Text style={styles.callMeta}>
          {formatDuration(seconds)} · HD Audio
        </Text>
      </View>

      {/* Bottom Controls Dock */}
      <View style={styles.dockWrapper}>
        <View style={styles.dock}>
          <TouchableOpacity
            style={styles.controlItem}
            onPress={() => setIsSpeakerOn((prev) => !prev)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.controlCircle,
                isSpeakerOn && styles.controlCircleActive,
              ]}
            >
              {isSpeakerOn ? (
                <Volume2 color="#FFFFFF" size={22} strokeWidth={1.9} />
              ) : (
                <VolumeX color="#C8BAB3" size={22} strokeWidth={1.9} />
              )}
            </View>
            <Text style={styles.controlLabel}>Speaker</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlItem}
            onPress={() => setIsMuted((prev) => !prev)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.controlCircle,
                isMuted && styles.controlCircleMuted,
              ]}
            >
              {isMuted ? (
                <MicOff color="#FFFFFF" size={22} strokeWidth={1.9} />
              ) : (
                <Mic color="#FFFFFF" size={22} strokeWidth={1.9} />
              )}
            </View>
            <Text style={styles.controlLabel}>Mute</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlItem}
            onPress={onSwitchToVideo}
            activeOpacity={0.8}
          >
            <View style={styles.controlCircle}>
              <Video color="#FFFFFF" size={22} strokeWidth={1.9} />
            </View>
            <Text style={styles.controlLabel}>Video</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlItem}
            onPress={onEndCall}
            activeOpacity={0.85}
          >
            <View style={styles.endCircle}>
              <PhoneOff color="#FFFFFF" size={22} strokeWidth={2} />
            </View>
            <Text style={styles.endLabel}>End</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1A1512',
  },
  topBar: {
    paddingHorizontal: 18,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#2B231F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  encryptedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#241F1C',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  encryptedText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#5FE3CF',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 24,
  },
  avatarOuterRing: {
    width: 148,
    height: 148,
    borderRadius: 74,
    backgroundColor: 'rgba(140, 102, 89, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  avatarInnerRing: {
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 2,
    borderColor: '#E8B7AC',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  callerName: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  callMeta: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#5FE3CF',
    fontVariant: ['tabular-nums'],
  },
  dockWrapper: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  dock: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#241D1A',
    borderWidth: 1,
    borderColor: '#3A2F2A',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 10,
  },
  controlItem: {
    alignItems: 'center',
    gap: 8,
    minWidth: 64,
  },
  controlCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#322925',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlCircleActive: {
    backgroundColor: '#3A2F2A',
  },
  controlCircleMuted: {
    backgroundColor: '#5B342D',
  },
  controlLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#CFC2BC',
  },
  endCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#C61B12',
    alignItems: 'center',
    justifyContent: 'center',
  },
  endLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F29B96',
  },
});
