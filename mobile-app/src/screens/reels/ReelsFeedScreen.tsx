import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  Bookmark,
  Camera,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Music,
  Pause,
  Play,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface ReelsFeedScreenProps {
  onOpenCamera?: () => void;
  onOpenAudio?: () => void;
  onOpenComments?: () => void;
  onOpenShare?: () => void;
  onOpenProfile?: () => void;
}

interface ReelItem {
  id: string;
  username: string;
  avatar: any;
  poster: any;
  caption: string;
  audio: string;
  likes: string;
  comments: string;
  shares: string;
  videoUrl: string;
}

const REELS_DATA: ReelItem[] = [
  {
    id: '1',
    username: 'alex.morgan',
    avatar: require('../../../assets/user_01.jpg'),
    poster: require('../../../assets/feed_02.png'),
    caption:
      '8km coastal tempo before sunrise. 4:15/km cadence and zero traffic. #running #morningritual',
    audio: 'Kanso Ambient · Dawn Loop',
    likes: '14.2k',
    comments: '318',
    shares: '94',
    videoUrl:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  },
  {
    id: '2',
    username: 'sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
    poster: require('../../../assets/feed_01.png'),
    caption:
      'Warm oak, morning light, and slow studio resets. #interiors #minimalism',
    audio: 'Slow Tape · Kyoto Morning',
    likes: '22.8k',
    comments: '412',
    shares: '128',
    videoUrl:
      'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '3',
    username: 'daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
    poster: require('../../../assets/onboarding_02.png'),
    caption:
      'Weekend energy and chasing golden hour roads. #travel #cinematic',
    audio: 'Analog Drift · Coastal Drive',
    likes: '9.4k',
    comments: '184',
    shares: '63',
    videoUrl:
      'https://media.w3.org/2010/05/sintel/trailer.mp4',
  },
  {
    id: '4',
    username: 'olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
    poster: require('../../../assets/onboarding_01.png'),
    caption:
      'Good moments don’t need filters. Just press record. #lifestyle #reels',
    audio: 'Kanso Beats · Soft Pulse',
    likes: '31.5k',
    comments: '620',
    shares: '205',
    videoUrl:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  },
  {
    id: '5',
    username: 'alex.morgan',
    avatar: require('../../../assets/user_01.jpg'),
    poster: require('../../../assets/feed_02.png'),
    caption:
      'Quick edit test for the upcoming travel vlog. #filmmaking #35mm',
    audio: 'Field Notes · Tape 04',
    likes: '7.1k',
    comments: '96',
    shares: '41',
    videoUrl:
      'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '6',
    username: 'sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
    poster: require('../../../assets/feed_01.png'),
    caption:
      'Open road frames and crisp mountain air. #explore #architecture',
    audio: 'Northern Mist · Ambient',
    likes: '18.9k',
    comments: '287',
    shares: '112',
    videoUrl:
      'https://media.w3.org/2010/05/sintel/trailer.mp4',
  },
  {
    id: '7',
    username: 'daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
    poster: require('../../../assets/onboarding_02.png'),
    caption:
      'Testing smooth handheld pans for client reels. #videography #kanso',
    audio: 'Lo-fi Engine · City Loop',
    likes: '11.3k',
    comments: '154',
    shares: '58',
    videoUrl:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  },
  {
    id: '8',
    username: 'olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
    poster: require('../../../assets/onboarding_01.png'),
    caption:
      'Moving fast through the weekend with the crew. #adventure #stories',
    audio: 'Golden Horizon · Remix',
    likes: '26.4k',
    comments: '502',
    shares: '177',
    videoUrl:
      'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '9',
    username: 'alex.morgan',
    avatar: require('../../../assets/user_01.jpg'),
    poster: require('../../../assets/feed_02.png'),
    caption:
      'Late afternoon sunlight & crisp storytelling. #minimal #creator',
    audio: 'Quiet Hour · Instrumental',
    likes: '13.7k',
    comments: '211',
    shares: '89',
    videoUrl:
      'https://media.w3.org/2010/05/sintel/trailer.mp4',
  },
  {
    id: '10',
    username: 'sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
    poster: require('../../../assets/feed_01.png'),
    caption:
      'Final frame from this week’s visual journal. #shortfilm #cinema',
    audio: 'Sintel Theme · Acoustic',
    likes: '42.1k',
    comments: '890',
    shares: '340',
    videoUrl:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  },
];

function ReelCard({
  item,
  height,
  isActive,
  isMuted,
  onToggleMute,
  onOpenCamera,
  onOpenAudio,
  onOpenComments,
  onOpenShare,
  onOpenProfile,
  activeTab,
  setActiveTab,
}: {
  item: ReelItem;
  height: number;
  isActive: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenCamera?: () => void;
  onOpenAudio?: () => void;
  onOpenComments?: () => void;
  onOpenShare?: () => void;
  onOpenProfile?: () => void;
  activeTab: 'Reels' | 'Following';
  setActiveTab: (t: 'Reels' | 'Following') => void;
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(false);
  const [progress, setProgress] = useState(0);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTapRef = useRef<number>(0);
  const heartScale = useRef(new Animated.Value(0)).current;
  const heartOpacity = useRef(new Animated.Value(0)).current;

  const player = useVideoPlayer(item.videoUrl, (p) => {
    p.loop = true;
    p.muted = isMuted;
    if (isActive) {
      p.play();
    }
  });

  useEffect(() => {
    player.muted = isMuted;
  }, [isMuted, player]);

  useEffect(() => {
    if (isActive && !isPaused) {
      player.play();
    } else {
      player.pause();
      if (!isActive) {
        setProgress(0);
        setIsPaused(false);
      }
    }
  }, [isActive, isPaused, player]);

  const togglePlayPause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (next) {
        setShowPlayButton(true);
      } else {
        setShowPlayButton(true);
        hideTimerRef.current = setTimeout(() => setShowPlayButton(false), 1200);
      }
      return next;
    });
  };

  // Live progress bar synced with video playback
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      if (player.duration > 0) {
        setProgress(Math.min(100, (player.currentTime / player.duration) * 100));
      }
    }, 200);
    return () => clearInterval(interval);
  }, [isActive, player]);

  const triggerHeartAnimation = () => {
    heartScale.setValue(0.3);
    heartOpacity.setValue(1);
    Animated.sequence([
      Animated.spring(heartScale, {
        toValue: 1,
        friction: 4,
        tension: 120,
        useNativeDriver: true,
      }),
      Animated.timing(heartOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleReelPress = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      triggerHeartAnimation();
      if (!isLiked) setIsLiked(true);
    } else {
      setShowPlayButton(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (!isPaused) {
        hideTimerRef.current = setTimeout(() => setShowPlayButton(false), 2200);
      }
    }
    lastTapRef.current = now;
  };

  return (
    <View style={[styles.reelContainer, { height }]}>
      {/* Poster Fallback while video loads */}
      <Image
        source={item.poster}
        style={[styles.backgroundMedia, { height }]}
        resizeMode="cover"
      />

      {/* Video Player */}
      <VideoView
        style={[styles.backgroundMedia, { height }]}
        player={player}
        contentFit="cover"
        nativeControls={false}
      />

      {/* Double-Tap Hit Layer */}
      <Pressable style={styles.backgroundMedia} onPress={handleReelPress} />

      {/* Center Play / Pause Button (only shown on tap or when paused) */}
      {(showPlayButton || isPaused) && (
        <TouchableOpacity
          style={styles.centerPlayButton}
          onPress={togglePlayPause}
          activeOpacity={0.8}
          accessibilityLabel={isPaused ? 'Play reel' : 'Pause reel'}
        >
          {isPaused ? (
            <Play color="#FFFFFF" fill="#FFFFFF" size={28} />
          ) : (
            <Pause color="#FFFFFF" size={26} />
          )}
        </TouchableOpacity>
      )}

      {/* Center Heart Pop */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.heartOverlay,
          {
            opacity: heartOpacity,
            transform: [{ scale: heartScale }],
          },
        ]}
      >
        <Heart
          color="#FFFFFF"
          fill={colors.primary}
          size={92}
          strokeWidth={1.5}
        />
      </Animated.View>

      {/* Full-bleed edge-to-edge overlay */}

      <SafeAreaView
        style={styles.overlay}
        edges={['top']}
        pointerEvents="box-none"
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={styles.tabsRow}>
            <TouchableOpacity
              onPress={() => setActiveTab('Reels')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'Reels' && styles.tabTextActive,
                ]}
              >
                Reels
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveTab('Following')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'Following' && styles.tabTextActive,
                ]}
              >
                Following
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.topRightActions}>
            <TouchableOpacity
              style={styles.cameraButton}
              onPress={onToggleMute}
              activeOpacity={0.8}
              accessibilityLabel="Toggle sound"
            >
              {isMuted ? (
                <VolumeX color="#FFFFFF" size={18} strokeWidth={1.85} />
              ) : (
                <Volume2 color="#FFFFFF" size={18} strokeWidth={1.85} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cameraButton}
              onPress={onOpenCamera}
              activeOpacity={0.8}
              accessibilityLabel="Open camera"
            >
              <Camera color="#FFFFFF" size={20} strokeWidth={1.85} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Content Row */}
        <View style={styles.bottomArea} pointerEvents="box-none">
          <View style={styles.contentRow} pointerEvents="box-none">
            <View style={styles.leftInfo}>
              <View style={styles.authorRow}>
                <TouchableOpacity
                  style={styles.authorLeft}
                  onPress={onOpenProfile}
                  activeOpacity={0.8}
                >
                  <Image
                    source={item.avatar}
                    style={styles.avatar}
                    resizeMode="cover"
                  />
                  <Text style={styles.username}>{item.username}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.followPill,
                    isFollowing && styles.followPillActive,
                  ]}
                  onPress={() => setIsFollowing((prev) => !prev)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.followText}>
                    {isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.caption} numberOfLines={2}>
                {item.caption}
              </Text>

              <TouchableOpacity
                style={styles.audioRow}
                onPress={onOpenAudio}
                activeOpacity={0.8}
              >
                <Music color="#FFFFFF" size={14} strokeWidth={2} />
                <Text style={styles.audioText}>{item.audio}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.rightStack}>
              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setIsLiked((prev) => !prev)}
                activeOpacity={0.8}
              >
                <View style={styles.actionCircle}>
                  <Heart
                    color={isLiked ? '#FFA39E' : '#FFFFFF'}
                    fill={isLiked ? '#FFA39E' : 'transparent'}
                    size={22}
                    strokeWidth={1.85}
                  />
                </View>
                <Text style={styles.actionCount} numberOfLines={1}>
                  {item.likes}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={onOpenComments}
                activeOpacity={0.8}
              >
                <View style={styles.actionCircle}>
                  <MessageCircle
                    color="#FFFFFF"
                    size={21}
                    strokeWidth={1.85}
                  />
                </View>
                <Text style={styles.actionCount} numberOfLines={1}>
                  {item.comments}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={onOpenShare}
                activeOpacity={0.8}
              >
                <View style={styles.actionCircle}>
                  <Send color="#FFFFFF" size={20} strokeWidth={1.85} />
                </View>
                <Text style={styles.actionCount} numberOfLines={1}>
                  {item.shares}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setIsSaved((prev) => !prev)}
                activeOpacity={0.8}
              >
                <View style={styles.actionCircle}>
                  <Bookmark
                    color={isSaved ? colors.primary : '#FFFFFF'}
                    fill={isSaved ? colors.primary : 'transparent'}
                    size={20}
                    strokeWidth={1.85}
                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionCircle} activeOpacity={0.8}>
                <MoreHorizontal color="#FFFFFF" size={20} strokeWidth={2} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

export default function ReelsFeedScreen({
  onOpenCamera,
  onOpenAudio,
  onOpenComments,
  onOpenShare,
  onOpenProfile,
}: ReelsFeedScreenProps) {
  const [activeTab, setActiveTab] = useState<'Reels' | 'Following'>('Reels');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [containerHeight, setContainerHeight] = useState(
    Dimensions.get('window').height - 64
  );

  const handleScrollEnd = (e: any) => {
    const offsetY = e.nativeEvent.contentOffset.y;
    const nextIndex = Math.round(offsetY / containerHeight);
    if (nextIndex >= 0 && nextIndex < REELS_DATA.length) {
      setActiveIndex(nextIndex);
    }
  };

  return (
    <View
      style={styles.root}
      onLayout={(e) => {
        const h = e.nativeEvent.layout.height;
        if (h > 0 && Math.abs(h - containerHeight) > 2) {
          setContainerHeight(h);
        }
      }}
    >
      <FlatList
        data={REELS_DATA}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={containerHeight}
        snapToAlignment="start"
        initialNumToRender={1}
        maxToRenderPerBatch={1}
        windowSize={2}
        removeClippedSubviews
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item, index }) => (
          <ReelCard
            item={item}
            height={containerHeight}
            isActive={index === activeIndex}
            isMuted={isMuted}
            onToggleMute={() => setIsMuted((prev) => !prev)}
            onOpenCamera={onOpenCamera}
            onOpenAudio={onOpenAudio}
            onOpenComments={onOpenComments}
            onOpenShare={onOpenShare}
            onOpenProfile={onOpenProfile}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1F1B17',
  },
  reelContainer: {
    width: '100%',
    position: 'relative',
    backgroundColor: '#1F1B17',
  },
  backgroundMedia: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  heartOverlay: {
    position: 'absolute',
    top: '42%',
    alignSelf: 'center',
    zIndex: 10,
  },
  centerPlayButton: {
    position: 'absolute',
    top: '44%',
    alignSelf: 'center',
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9,
  },
  centerPlayButtonHidden: {
    opacity: 0.35,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.72)',
  },
  tabTextActive: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cameraButton: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomArea: {
    gap: spacing.sm,
  },
  contentRow: {
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  leftInfo: {
    flex: 1,
    gap: spacing.xs,
    paddingBottom: spacing.xs,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  authorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  username: {
    ...typography.button,
    color: '#FFFFFF',
  },
  followPill: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  followPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  followText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    color: '#FFFFFF',
  },
  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  audioText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  rightStack: {
    alignItems: 'center',
    gap: 10,
    minWidth: 40,
    flexShrink: 0,
  },
  actionItem: {
    alignItems: 'center',
    gap: 3,
    minWidth: 40,
  },
  actionCircle: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: 'rgba(31, 27, 23, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCount: {
    ...typography.mono,
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    flexShrink: 0,
  },
  progressTrack: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    width: '100%',
  },
  progressFill: {
    height: '100%',
    width: '32%',
    backgroundColor: colors.primary,
  },
});
