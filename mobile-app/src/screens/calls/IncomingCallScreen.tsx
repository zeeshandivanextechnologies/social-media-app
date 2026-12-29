import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Bell,
  Lock,
  MessageSquare,
  PhoneOff,
  Video,
} from 'lucide-react-native';

interface IncomingCallScreenProps {
  callerName?: string;
  callerHandle?: string;
  callTypeLabel?: string;
  onAccept?: () => void;
  onDecline?: () => void;
  onMessage?: () => void;
  onRemindMe?: () => void;
}

export default function IncomingCallScreen({
  callerName = 'Sophia Wilson',
  callerHandle = '@sophia.studio',
  callTypeLabel = 'Incoming video call...',
  onAccept,
  onDecline,
  onMessage,
  onRemindMe,
}: IncomingCallScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.encryptedPill}>
          <Lock color="#C8BAB3" size={12} strokeWidth={2} />
          <Text style={styles.encryptedText}>End-to-end encrypted</Text>
        </View>

        <View style={styles.brandPill}>
          <Text style={styles.brandPillText}>Kanso Video</Text>
        </View>
      </View>

      {/* Center Caller Hero */}
      <View style={styles.center}>
        <View style={styles.avatarRing}>
          <Image
            source={require('../../../assets/user_04.jpg')}
            style={styles.avatar}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.callerName}>{callerName}</Text>
        <Text style={styles.callerHandle}>{callerHandle}</Text>
        <Text style={styles.statusText}>{callTypeLabel}</Text>
      </View>

      {/* Bottom Actions */}
      <View style={styles.bottomArea}>
        {/* Secondary Actions */}
        <View style={styles.secondaryRow}>
          <TouchableOpacity
            style={styles.secondaryItem}
            onPress={onMessage}
            activeOpacity={0.75}
          >
            <View style={styles.secondaryCircle}>
              <MessageSquare color="#F5EDE8" size={19} strokeWidth={1.85} />
            </View>
            <Text style={styles.actionLabel}>Message</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryItem}
            onPress={onRemindMe}
            activeOpacity={0.75}
          >
            <View style={styles.secondaryCircle}>
              <Bell color="#F5EDE8" size={19} strokeWidth={1.85} />
            </View>
            <Text style={styles.actionLabel}>Remind me</Text>
          </TouchableOpacity>
        </View>

        {/* Primary Decline / Accept */}
        <View style={styles.primaryRow}>
          <TouchableOpacity
            style={styles.primaryItem}
            onPress={onDecline}
            activeOpacity={0.85}
          >
            <View style={styles.declineCircle}>
              <PhoneOff color="#FFFFFF" size={26} strokeWidth={2} />
            </View>
            <Text style={styles.actionLabel}>Decline</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryItem}
            onPress={onAccept}
            activeOpacity={0.85}
          >
            <View style={styles.acceptCircle}>
              <Video color="#FFFFFF" size={26} strokeWidth={2} />
            </View>
            <Text style={styles.actionLabel}>Accept</Text>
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
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  encryptedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
  },
  encryptedText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#D8CCC5',
  },
  brandPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(199, 77, 50, 0.22)',
  },
  brandPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#F2A997',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  avatarRing: {
    width: 122,
    height: 122,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#58413C',
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
  },
  callerName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F8F1EC',
    marginBottom: 4,
  },
  callerHandle: {
    fontSize: 13,
    color: '#B8ABA3',
    marginBottom: 14,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5FE3CF',
  },
  bottomArea: {
    paddingHorizontal: 32,
    paddingBottom: 34,
    gap: 28,
  },
  secondaryRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 54,
  },
  secondaryItem: {
    alignItems: 'center',
    gap: 8,
  },
  secondaryCircle: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },
  primaryItem: {
    alignItems: 'center',
    gap: 10,
  },
  declineCircle: {
    width: 66,
    height: 66,
    borderRadius: 999,
    backgroundColor: '#A61B0F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptCircle: {
    width: 66,
    height: 66,
    borderRadius: 999,
    backgroundColor: '#1E8449',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E7DBD4',
  },
});
