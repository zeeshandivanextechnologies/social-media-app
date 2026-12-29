import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AudioLines,
  Contrast,
  Image as ImageIcon,
  Scan,
  X,
  Zap,
  ZapOff,
} from 'lucide-react-native';

const MATCHES = [
  {
    id: 'm1',
    handle: '@olivia.studio',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: 'm2',
    handle: '@daniel.arch',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: 'm3',
    handle: '@kanso.living',
    image: require('../../../assets/onboarding_03.png'),
  },
];

interface VisualAudioSearchScreenProps {
  onClose?: () => void;
  onOpenPost?: () => void;
}

export default function VisualAudioSearchScreen({
  onClose,
  onOpenPost,
}: VisualAudioSearchScreenProps) {
  const [mode, setMode] = useState<'visual' | 'sound'>('visual');
  const [flashOn, setFlashOn] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.circleBtn}
            onPress={onClose}
            activeOpacity={0.75}
            accessibilityLabel="Close"
          >
            <X color="#F5EDE8" size={19} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Visual & Audio Search</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.circleBtn}
            onPress={() => setFlashOn((prev) => !prev)}
            activeOpacity={0.75}
            accessibilityLabel="Toggle flash"
          >
            {flashOn ? (
              <Zap color="#F7B9A8" size={18} strokeWidth={2} />
            ) : (
              <ZapOff color="#F5EDE8" size={18} strokeWidth={2} />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.circleBtn}
            activeOpacity={0.75}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color="#F5EDE8" size={18} strokeWidth={1.9} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Mode Switcher */}
      <View style={styles.modeRow}>
        <TouchableOpacity
          style={[
            styles.modePill,
            mode === 'visual' && styles.modePillActive,
          ]}
          onPress={() => setMode('visual')}
          activeOpacity={0.85}
        >
          <Scan
            color={mode === 'visual' ? '#2B1B16' : '#F5EDE8'}
            size={15}
            strokeWidth={2.2}
          />
          <Text
            style={[
              styles.modeText,
              mode === 'visual' && styles.modeTextActive,
            ]}
          >
            Visual Lens
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.modePill,
            mode === 'sound' && styles.modePillActive,
          ]}
          onPress={() => setMode('sound')}
          activeOpacity={0.85}
        >
          <AudioLines
            color={mode === 'sound' ? '#2B1B16' : '#F5EDE8'}
            size={15}
            strokeWidth={2.2}
          />
          <Text
            style={[
              styles.modeText,
              mode === 'sound' && styles.modeTextActive,
            ]}
          >
            Sound Match
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Scanner Preview Card */}
        <View style={styles.previewCard}>
          <Image
            source={require('../../../assets/feed_01.png')}
            style={styles.previewImage}
            resizeMode="cover"
          />

          <View style={styles.scanFrame} pointerEvents="none" />

          <View style={styles.detectedPill}>
            <Text style={styles.detectedText}>
              {mode === 'visual'
                ? 'Detected: Oak Lounge Chair'
                : 'Listening for ambient audio...'}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.galleryBtn}
            activeOpacity={0.8}
            accessibilityLabel="Pick from gallery"
          >
            <ImageIcon color="#FFFFFF" size={18} strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Bottom Visual Matches Card */}
        <View style={styles.matchesCard}>
          <View style={styles.matchesHeader}>
            <Text style={styles.matchesTitle}>
              {mode === 'visual' ? 'Visual Matches' : 'Sound Matches'}
            </Text>
            <Text style={styles.matchScore}>96% match</Text>
          </View>

          <View style={styles.matchesRow}>
            {MATCHES.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.matchItem}
                onPress={onOpenPost}
                activeOpacity={0.85}
              >
                <View style={styles.matchImageBox}>
                  <Image
                    source={item.image}
                    style={styles.matchImage}
                    resizeMode="cover"
                  />
                </View>
                <Text style={styles.matchHandle} numberOfLines={1}>
                  {item.handle}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#161210',
  },
  header: {
    height: 54,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1E1916',
    borderBottomWidth: 1,
    borderBottomColor: '#2E2622',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  circleBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#2D2521',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 11,
    backgroundColor: '#1A1512',
    borderBottomWidth: 1,
    borderBottomColor: '#2E2622',
  },
  modePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2B231F',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  modePillActive: {
    backgroundColor: '#F7B9A8',
  },
  modeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5EDE8',
  },
  modeTextActive: {
    color: '#2B1B16',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 18,
    gap: 20,
  },
  previewCard: {
    width: '100%',
    aspectRatio: 0.9,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#2B231F',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  scanFrame: {
    position: 'absolute',
    top: 24,
    left: 24,
    right: 24,
    bottom: 24,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#E8A598',
    borderRadius: 16,
  },
  detectedPill: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    backgroundColor: 'rgba(22, 18, 16, 0.88)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  detectedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  galleryBtn: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(22, 18, 16, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchesCard: {
    width: '100%',
    backgroundColor: '#221C19',
    borderWidth: 1,
    borderColor: '#362D28',
    borderRadius: 16,
    padding: 12,
    overflow: 'hidden',
  },
  matchesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  matchesTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  matchScore: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5FE3CF',
  },
  matchesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  matchItem: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  matchImageBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#2D2521',
  },
  matchImage: {
    width: '100%',
    height: '100%',
  },
  matchHandle: {
    fontSize: 11.5,
    color: '#CFC2BC',
    fontWeight: '500',
  },
});
