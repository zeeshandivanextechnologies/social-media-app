import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface CommentNotif {
  id: string;
  actor: string;
  action: string;
  quote: string;
  time: string;
  avatar: ImageSourcePropType;
  thumb: ImageSourcePropType;
}

const COMMENTS: CommentNotif[] = [
  {
    id: '1',
    actor: 'daniel.roast',
    action: 'commented on your post:',
    quote: '"Which 35mm film stock did you shoot this on?"',
    time: '18m',
    avatar: require('../../../assets/user_03.jpg'),
    thumb: require('../../../assets/feed_01.png'),
  },
  {
    id: '2',
    actor: 'sophia.studio',
    action: 'replied to your comment:',
    quote: '"Totally agree, the natural light here is unmatched."',
    time: '2h',
    avatar: require('../../../assets/user_04.jpg'),
    thumb: require('../../../assets/feed_02.png'),
  },
  {
    id: '3',
    actor: 'olivia.m',
    action: 'commented on your Reel:',
    quote: '"Saving this route for next Sunday!"',
    time: '1d',
    avatar: require('../../../assets/user_02.jpg'),
    thumb: require('../../../assets/onboarding_03.png'),
  },
];

interface CommentsNotificationsScreenProps {
  onBack?: () => void;
  onReply?: () => void;
  onOpenProfile?: () => void;
  onOpenPost?: () => void;
  onToggleTheme?: () => void;
}

export default function CommentsNotificationsScreen({
  onBack,
  onReply,
  onOpenProfile,
  onOpenPost,
  onToggleTheme,
}: CommentsNotificationsScreenProps) {
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
          <Text style={styles.headerTitle}>Comments</Text>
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

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>RECENT COMMENTS</Text>

        <View style={styles.card}>
          {COMMENTS.map((item, index) => {
            const isLiked = likedIds.includes(item.id);
            return (
              <View
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
              >
                <TouchableOpacity onPress={onOpenProfile} activeOpacity={0.8}>
                  <Image
                    source={item.avatar}
                    style={styles.avatar}
                    resizeMode="cover"
                  />
                </TouchableOpacity>

                <View style={styles.bodyCol}>
                  <TouchableOpacity onPress={onOpenPost} activeOpacity={0.75}>
                    <Text style={styles.rowText}>
                      <Text style={styles.bold}>{item.actor}</Text>{' '}
                      {item.action} {item.quote}{' '}
                      <Text style={styles.timeText}>{item.time}</Text>
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.actionsRow}>
                    <TouchableOpacity onPress={onReply} activeOpacity={0.7}>
                      <Text style={styles.replyText}>Reply</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => toggleLike(item.id)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.likeText,
                          isLiked && styles.likeTextActive,
                        ]}
                      >
                        {isLiked ? 'Liked' : 'Like'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity onPress={onOpenPost} activeOpacity={0.85}>
                  <Image
                    source={item.thumb}
                    style={styles.thumb}
                    resizeMode="cover"
                  />
                </TouchableOpacity>
              </View>
            );
          })}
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 32,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
    marginTop: 2,
  },
  bodyCol: {
    flex: 1,
  },
  rowText: {
    fontSize: 12.5,
    color: colors.textPrimary,
    lineHeight: 17,
  },
  bold: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  timeText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  replyText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  likeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  likeTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginTop: 2,
  },
});
