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
  ArrowLeft,
  Bookmark,
  Heart,
  MessageCircle,
  MoreVertical,
  Music,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react-native';

interface ReelDetailScreenProps {
  onBack?: () => void;
  onOpenComments?: () => void;
  onOpenAudio?: () => void;
  onOpenShare?: () => void;
  onOpenProfile?: () => void;
}

export default function ReelDetailScreen({
  onBack,
  onOpenComments,
  onOpenAudio,
  onOpenShare,
  onOpenProfile,
}: ReelDetailScreenProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <View style={styles.root}>
      {/* Full-bleed Reel Media */}
      <Image
        source={require('../../../assets/feed_01.png')}
        style={styles.bgMedia}
        resizeMode="cover"
      />

      <SafeAreaView
        style={styles.overlay}
        edges={['top', 'bottom']}
        pointerEvents="box-none"
      >
        {/* Top Bar */}
        <View style={styles.topBar} pointerEvents="box-none">
          <View style={styles.topLeft}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={onBack}
              activeOpacity={0.75}
              accessibilityLabel="Go back"
            >
              <ArrowLeft color="#FFFFFF" size={20} strokeWidth={2.2} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Reel</Text>
          </View>

          <View style={styles.topRight}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => setIsMuted((prev) => !prev)}
              activeOpacity={0.75}
              accessibilityLabel="Toggle mute"
            >
              {isMuted ? (
                <VolumeX color="#FFFFFF" size={19} strokeWidth={2} />
              ) : (
                <Volume2 color="#FFFFFF" size={19} strokeWidth={2} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.circleBtn}
              activeOpacity={0.75}
              accessibilityLabel="More options"
            >
              <MoreVertical color="#FFFFFF" size={19} strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Overlay Area */}
        <View style={styles.bottomArea} pointerEvents="box-none">
          <View style={styles.contentRow} pointerEvents="box-none">
            {/* Left Creator & Caption */}
            <View style={styles.leftCol}>
              <View style={styles.creatorRow}>
                <TouchableOpacity
                  style={styles.authorTap}
                  onPress={onOpenProfile}
                  activeOpacity={0.8}
                >
                  <Image
                    source={require('../../../assets/user_01.jpg')}
                    style={styles.avatar}
                  />
                  <Text style={styles.handle}>alex_chen</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.followPill,
                    isFollowing && styles.followingPill,
                  ]}
                  onPress={() => setIsFollowing((prev) => !prev)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.followText}>
                    {isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.caption} numberOfLines={3}>
                8km coastal tempo before sunrise. Easy cadence and ocean air.
                #running #kanso
              </Text>

              <TouchableOpacity
                style={styles.audioPill}
                onPress={onOpenAudio}
                activeOpacity={0.8}
              >
                <Music color="#FFFFFF" size={13} strokeWidth={2.2} />
                <Text style={styles.audioText} numberOfLines={1}>
                  Dawn Loop · Kanso Ambient
                </Text>
              </TouchableOpacity>
            </View>

            {/* Right Actions Column */}
            <View style={styles.rightCol}>
              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setIsLiked((prev) => !prev)}
                activeOpacity={0.8}
              >
                <Heart
                  color={isLiked ? '#E5482E' : '#FFFFFF'}
                  fill={isLiked ? '#E5482E' : 'transparent'}
                  size={27}
                  strokeWidth={2}
                />
                <Text style={styles.actionCount} numberOfLines={1}>
                  14.2k
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={onOpenComments}
                activeOpacity={0.8}
              >
                <MessageCircle color="#FFFFFF" size={26} strokeWidth={2} />
                <Text style={styles.actionCount} numberOfLines={1}>
                  318
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={onOpenShare}
                activeOpacity={0.8}
              >
                <Send color="#FFFFFF" size={24} strokeWidth={2} />
                <Text style={styles.actionCount} numberOfLines={1}>
                  1.1k
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setIsSaved((prev) => !prev)}
                activeOpacity={0.8}
              >
                <Bookmark
                  color="#FFFFFF"
                  fill={isSaved ? '#FFFFFF' : 'transparent'}
                  size={24}
                  strokeWidth={2}
                />
                <Text style={styles.actionCount} numberOfLines={1}>
                  840
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.audioCoverWrap}
                onPress={onOpenAudio}
                activeOpacity={0.85}
              >
                <Image
                  source={require('../../../assets/user_01.jpg')}
                  style={styles.audioCover}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Progress Bar Row */}
          <View style={styles.progressRow}>
            <Text style={styles.timeText}>0:14</Text>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.timeText}>0:24</Text>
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
  bgMedia: {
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 10,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(26, 21, 18, 0.52)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomArea: {
    paddingHorizontal: 14,
    paddingBottom: 12,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  leftCol: {
    flex: 1,
    marginRight: 12,
    gap: 8,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  authorTap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  handle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  followPill: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.75)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 3,
    backgroundColor: 'rgba(26, 21, 18, 0.3)',
  },
  followingPill: {
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  followText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  audioPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(26, 21, 18, 0.52)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  audioText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  rightCol: {
    alignItems: 'center',
    gap: 16,
    minWidth: 64,
    flexShrink: 0,
  },
  actionItem: {
    alignItems: 'center',
    gap: 3,
    minWidth: 64,
    flexShrink: 0,
  },
  actionCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  audioCoverWrap: {
    width: 38,
    height: 38,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
  },
  audioCover: {
    width: '100%',
    height: '100%',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timeText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  progressTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.35)',
    overflow: 'hidden',
  },
  progressFill: {
    width: '58%',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});
