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
import { ArrowLeft, Contrast, ImagePlus } from 'lucide-react-native';
import { colors } from '../../theme';

const FRAMES = [
  { id: '0', time: '0:02', image: require('../../../assets/feed_01.png') },
  { id: '1', time: '0:08', image: require('../../../assets/feed_01.png') },
  { id: '2', time: '0:12', image: require('../../../assets/feed_02.png') },
  { id: '3', time: '0:16', image: require('../../../assets/onboarding_03.png') },
  { id: '4', time: '0:20', image: require('../../../assets/feed_01.png') },
  { id: '5', time: '0:24', image: require('../../../assets/feed_01.png') },
];

interface SelectCoverScreenProps {
  onBack?: () => void;
  onDone?: () => void;
}

export default function SelectCoverScreen({
  onBack,
  onDone,
}: SelectCoverScreenProps) {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const activeFrame = FRAMES[selectedIndex];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Select Cover</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.doneBtn}
            onPress={onDone}
            activeOpacity={0.85}
          >
            <Text style={styles.doneText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Cover Preview */}
        <View style={styles.previewWrap}>
          <View style={styles.previewCard}>
            <Image
              source={activeFrame.image}
              style={styles.previewImage}
              resizeMode="cover"
            />
            <View style={[styles.cropLine, styles.cropLineTop]} />
            <View style={[styles.cropLine, styles.cropLineBottom]} />
            <View style={styles.cropPill}>
              <Text style={styles.cropPillText}>
                {activeFrame.time} · Profile Crop
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.helperText}>
          Dashed lines show how your cover appears on your profile grid.
        </Text>

        {/* Frame Strip */}
        <Text style={styles.sectionLabel}>CHOOSE FRAME FROM VIDEO</Text>
        <View style={styles.stripCard}>
          {FRAMES.map((frame, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <TouchableOpacity
                key={frame.id}
                style={[styles.frameItem, isActive && styles.frameItemActive]}
                onPress={() => setSelectedIndex(idx)}
                activeOpacity={0.85}
              >
                <Image
                  source={frame.image}
                  style={styles.frameImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Add from camera roll */}
        <TouchableOpacity style={styles.rollBtn} activeOpacity={0.8}>
          <ImagePlus color={colors.primary} size={18} strokeWidth={2} />
          <Text style={styles.rollBtnText}>Add from camera roll</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18.5,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  doneBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  doneText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 28,
  },
  previewWrap: {
    alignItems: 'center',
    marginBottom: 12,
  },
  previewCard: {
    width: 210,
    height: 350,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#2B231F',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  cropLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.85)',
  },
  cropLineTop: {
    top: '18%',
  },
  cropLineBottom: {
    bottom: '18%',
  },
  cropPill: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    backgroundColor: 'rgba(26, 21, 18, 0.78)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  cropPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  helperText: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  stripCard: {
    flexDirection: 'row',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 6,
    gap: 4,
    marginBottom: 16,
  },
  frameItem: {
    flex: 1,
    height: 76,
    borderRadius: 6,
    overflow: 'hidden',
    opacity: 0.65,
  },
  frameItemActive: {
    borderWidth: 2,
    borderColor: colors.primary,
    opacity: 1,
  },
  frameImage: {
    width: '100%',
    height: '100%',
  },
  rollBtn: {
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
  rollBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
