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
  Mic,
  MicOff,
  PhoneOff,
  SwitchCamera,
  Video,
  VideoOff,
  Wand2,
} from 'lucide-react-native';

interface ActiveVideoCallScreenProps {
  onEndCall?: () => void;
  onSwitchToAudio?: () => void;
}

export default function ActiveVideoCallScreen({
  onEndCall,
}: ActiveVideoCallScreenProps) {
  const [seconds, setSeconds] = useState(8 * 60 + 42); // 08:42
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [effectsOn, setEffectsOn] = useState(false);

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
    <View style={styles.root}>
      {/* Full-Screen Remote Video */}
      <Image
        source={require('../../../assets/video_01.png')}
        style={styles.remoteVideo}
        resizeMode="cover"
      />

      {/* Safe Overlay */}
      <SafeAreaView style={styles.overlay} edges={['top', 'bottom']} pointerEvents="box-none">
        {/* Top Row: Caller Pill + PiP Self View */}
        <View style={styles.topRow} pointerEvents="box-none">
          <View style={styles.callerPill}>
            <View style={styles.liveDot} />
            <Text style={styles.callerName}>Sophia Wilson</Text>
            <Text style={styles.timerText}>{formatDuration(seconds)}</Text>
          </View>

          <View style={styles.pipCard}>
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.pipImage}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Bottom Control Dock */}
        <View style={styles.dockWrapper}>
          <View style={styles.dock}>
            <TouchableOpacity
              style={[styles.controlCircle, effectsOn && styles.controlCircleActive]}
              onPress={() => setEffectsOn((prev) => !prev)}
              activeOpacity={0.8}
              accessibilityLabel="Toggle effects"
            >
              <Wand2 color="#FFFFFF" size={20} strokeWidth={1.9} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.controlCircle}
              activeOpacity={0.8}
              accessibilityLabel="Flip camera"
            >
              <SwitchCamera color="#FFFFFF" size={20} strokeWidth={1.9} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.controlCircle, isCameraOff && styles.controlCircleMuted]}
              onPress={() => setIsCameraOff((prev) => !prev)}
              activeOpacity={0.8}
              accessibilityLabel="Toggle camera"
            >
              {isCameraOff ? (
                <VideoOff color="#FFFFFF" size={20} strokeWidth={1.9} />
              ) : (
                <Video color="#FFFFFF" size={20} strokeWidth={1.9} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.controlCircle, isMuted && styles.controlCircleMuted]}
              onPress={() => setIsMuted((prev) => !prev)}
              activeOpacity={0.8}
              accessibilityLabel="Toggle mute"
            >
              {isMuted ? (
                <MicOff color="#FFFFFF" size={20} strokeWidth={1.9} />
              ) : (
                <Mic color="#FFFFFF" size={20} strokeWidth={1.9} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.endCircle}
              onPress={onEndCall}
              activeOpacity={0.85}
              accessibilityLabel="End call"
            >
              <PhoneOff color="#FFFFFF" size={20} strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1A1512',
  },
  remoteVideo: {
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
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  callerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(26, 21, 18, 0.72)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
  },
  callerName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  timerText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#E5DDD8',
    fontVariant: ['tabular-nums'],
  },
  pipCard: {
    width: 84,
    height: 112,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
    backgroundColor: '#2B231F',
  },
  pipImage: {
    width: '100%',
    height: '100%',
  },
  dockWrapper: {
    paddingHorizontal: 18,
    paddingBottom: 18,
  },
  dock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(26, 21, 18, 0.78)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  controlCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlCircleActive: {
    backgroundColor: 'rgba(95, 227, 207, 0.3)',
  },
  controlCircleMuted: {
    backgroundColor: 'rgba(198, 27, 18, 0.45)',
  },
  endCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#C61B12',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
