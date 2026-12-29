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
  Columns2,
  Delete,
  Layers,
  PictureInPicture2,
  Rows2,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  SwitchCamera,
  Timer,
  X,
} from 'lucide-react-native';
import { colors } from '../../theme';

type RemixLayout = 'side' | 'stack' | 'pip' | 'after';

const LAYOUTS: { id: RemixLayout; label: string; Icon: any }[] = [
  { id: 'side', label: 'Side', Icon: Columns2 },
  { id: 'stack', label: 'Stack', Icon: Rows2 },
  { id: 'pip', label: 'PiP', Icon: PictureInPicture2 },
  { id: 'after', label: 'After', Icon: SkipForward },
];

interface RemixReelScreenProps {
  onClose?: () => void;
  onNext?: () => void;
}

export default function RemixReelScreen({
  onClose,
  onNext,
}: RemixReelScreenProps) {
  const [layout, setLayout] = useState<RemixLayout>('side');
  const [isRecording, setIsRecording] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={onClose}
          activeOpacity={0.75}
          accessibilityLabel="Close remix"
        >
          <X color="#FFFFFF" size={20} strokeWidth={2.2} />
        </TouchableOpacity>

        <View style={styles.remixPill}>
          <Layers color="#E89886" size={14} strokeWidth={2} />
          <Text style={styles.remixText}>Remixing @alex_chen</Text>
        </View>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={onNext}
          activeOpacity={0.85}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>

      {/* Split-Screen Preview */}
      <View style={styles.previewArea}>
        <View style={styles.splitRow}>
          <View style={styles.splitPane}>
            <Image
              source={require('../../../assets/feed_01.png')}
              style={styles.paneImage}
              resizeMode="cover"
            />
            <View style={styles.paneBadge}>
              <Text style={styles.paneBadgeText}>Original</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.splitPane}>
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.paneImage}
              resizeMode="cover"
            />
            <View style={styles.paneBadge}>
              <Text style={styles.paneBadgeText}>You</Text>
            </View>
          </View>
        </View>

        {/* Right Floating Tools */}
        <View style={styles.toolsCol}>
          <TouchableOpacity style={styles.toolCircle} activeOpacity={0.8}>
            <SwitchCamera color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolCircle} activeOpacity={0.8}>
            <Timer color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolCircle} activeOpacity={0.8}>
            <SlidersHorizontal color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolCircle} activeOpacity={0.8}>
            <Sparkles color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Layout Selector */}
      <View style={styles.layoutRow}>
        {LAYOUTS.map(({ id, label, Icon }) => {
          const isActive = layout === id;
          return (
            <TouchableOpacity
              key={id}
              style={[styles.layoutCard, isActive && styles.layoutCardActive]}
              onPress={() => setLayout(id)}
              activeOpacity={0.8}
            >
              <Icon color="#FFFFFF" size={18} strokeWidth={2} />
              <Text style={styles.layoutLabel}>{label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Record Controls */}
      <View style={styles.recordBar}>
        <Text style={styles.timerText}>
          {isRecording ? '0:06 / 0:24' : '0:00 / 0:24'}
        </Text>

        <TouchableOpacity
          style={styles.recordOuter}
          onPress={() => setIsRecording((prev) => !prev)}
          activeOpacity={0.85}
          accessibilityLabel="Record remix"
        >
          <View
            style={[
              styles.recordInner,
              isRecording && styles.recordInnerActive,
            ]}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteCircle} activeOpacity={0.8}>
          <Delete color="#FFFFFF" size={18} strokeWidth={2} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#161210',
  },
  topBar: {
    height: 54,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  remixPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2B231F',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  remixText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F5EDE8',
  },
  nextBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  nextText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  previewArea: {
    flex: 1,
    position: 'relative',
  },
  splitRow: {
    flex: 1,
    flexDirection: 'row',
  },
  splitPane: {
    flex: 1,
    overflow: 'hidden',
  },
  divider: {
    width: 2,
    backgroundColor: '#161210',
  },
  paneImage: {
    width: '100%',
    height: '100%',
  },
  paneBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(22, 18, 16, 0.72)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  paneBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  toolsCol: {
    position: 'absolute',
    right: 12,
    top: '34%',
    gap: 12,
  },
  toolCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(22, 18, 16, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  layoutRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 16,
  },
  layoutCard: {
    flex: 1,
    height: 56,
    borderRadius: 10,
    backgroundColor: '#261F1C',
    borderWidth: 1,
    borderColor: '#3A2F2A',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  layoutCardActive: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#2E1E19',
  },
  layoutLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  recordBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingBottom: 18,
  },
  timerText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#CFC2BC',
    fontVariant: ['tabular-nums'],
    minWidth: 80,
  },
  recordOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 3.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#B8321A',
  },
  recordInnerActive: {
    width: 28,
    height: 28,
    borderRadius: 6,
  },
  deleteCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#2B231F',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 42,
  },
});
