import React from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Contrast,
  MoreVertical,
  Play,
} from 'lucide-react-native';
import { colors } from '../../theme';

const SAVED_VIDEOS = [
  {
    id: '1',
    title: 'Designing Calm Timber Spaces',
    meta: '@olivia.arch · Saved 2d ago',
    duration: '12:40',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: '2',
    title: 'Pour-Over Water Chemistry 101',
    meta: '@daniel.brew · Saved 5d ago',
    duration: '08:15',
    image: require('../../../assets/onboarding_03.png'),
  },
  {
    id: '3',
    title: 'Zone 2 Trail Pacing Breakdown',
    meta: '@alex.runs · Saved 1w ago',
    duration: '15:04',
    image: require('../../../assets/feed_01.png'),
  },
];

interface SavedVideosScreenProps {
  onBack?: () => void;
  onOpenVideo?: () => void;
  onToggleTheme?: () => void;
}

export default function SavedVideosScreen({
  onBack,
  onOpenVideo,
  onToggleTheme,
}: SavedVideosScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Saved Videos</Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>9 videos</Text>
          </View>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.list}>
          {SAVED_VIDEOS.map((video) => (
            <TouchableOpacity
              key={video.id}
              style={styles.card}
              onPress={onOpenVideo}
              activeOpacity={0.88}
            >
              <ImageBackground
                source={video.image}
                style={styles.thumbnail}
                resizeMode="cover"
              >
                <View style={styles.playCircle}>
                  <Play
                    color="#FFFFFF"
                    size={22}
                    strokeWidth={2}
                    fill="#FFFFFF"
                  />
                </View>
                <View style={styles.durationPill}>
                  <Text style={styles.durationText}>{video.duration}</Text>
                </View>
              </ImageBackground>

              <View style={styles.cardFooter}>
                <View style={styles.infoCol}>
                  <Text style={styles.videoTitle} numberOfLines={1}>
                    {video.title}
                  </Text>
                  <Text style={styles.videoMeta}>{video.meta}</Text>
                </View>
                <MoreVertical
                  color={colors.textSecondary}
                  size={18}
                  strokeWidth={2}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  countPill: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F5C52',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 168,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  playCircle: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: 'rgba(18, 14, 12, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 3,
  },
  durationPill: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    backgroundColor: 'rgba(18, 14, 12, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  durationText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  infoCol: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  videoMeta: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
});
