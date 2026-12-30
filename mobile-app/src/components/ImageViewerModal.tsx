import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MoreHorizontal, X } from 'lucide-react-native';

interface ImageViewerModalProps {
  visible: boolean;
  images: any[];
  initialIndex?: number;
  onClose: () => void;
  onMorePress?: (currentIndex: number) => void;
}

export default function ImageViewerModal({
  visible,
  images,
  initialIndex = 0,
  onClose,
  onMorePress,
}: ImageViewerModalProps) {
  const { width: screenWidth } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (visible) {
      setActiveIndex(initialIndex);
      setTimeout(() => {
        scrollRef.current?.scrollTo({
          x: initialIndex * screenWidth,
          animated: false,
        });
      }, 0);
    }
  }, [visible, initialIndex, screenWidth]);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / screenWidth);
    setActiveIndex(Math.max(0, Math.min(idx, images.length - 1)));
  };

  if (!images || images.length === 0) return null;

  return (
    <Modal
      visible={visible}
      transparent={false}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        <StatusBar barStyle="light-content" />

        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={onClose}
              activeOpacity={0.75}
              accessibilityLabel="Close image viewer"
            >
              <X color="#FFFFFF" size={20} strokeWidth={2.2} />
            </TouchableOpacity>

            <View style={styles.counterPill}>
              <Text style={styles.counterText}>
                {activeIndex + 1} / {images.length}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => onMorePress?.(activeIndex)}
              activeOpacity={0.75}
              accessibilityLabel="More options"
            >
              <MoreHorizontal color="#FFFFFF" size={20} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Swipeable Images */}
          <View style={styles.carouselWrap}>
            <ScrollView
              ref={scrollRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={handleScroll}
              scrollEventThrottle={16}
            >
              {images.map((src, idx) => (
                <View key={idx} style={[styles.slide, { width: screenWidth }]}>
                  <Image
                    source={src}
                    style={styles.image}
                    resizeMode="contain"
                  />
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Bottom Dots */}
          <View style={styles.dotsRow}>
            {images.map((_, idx) => {
              const active = idx === activeIndex;
              return (
                <View
                  key={idx}
                  style={[styles.dot, active && styles.dotActive]}
                />
              );
            })}
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1A1512',
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
  },
  counterText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  carouselWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  slide: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1A1512',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: 12,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dotActive: {
    width: 24,
    borderRadius: 4,
    backgroundColor: '#F3B4A6',
  },
});
