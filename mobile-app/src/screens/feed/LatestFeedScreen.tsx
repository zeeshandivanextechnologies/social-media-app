import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Heart,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

const POLL_OPTIONS = [
  { id: 'p1', label: 'Kodak Portra 400', percent: 62 },
  { id: 'p2', label: 'Cinestill 800T', percent: 24 },
  { id: 'p3', label: 'Ilford HP5 Plus', percent: 14 },
];

interface LatestFeedScreenProps {
  onOpenComments?: () => void;
  onOpenProfile?: () => void;
}

export default function LatestFeedScreen({
  onOpenComments,
  onOpenProfile,
}: LatestFeedScreenProps) {
  const [selectedPoll, setSelectedPoll] = useState<string | null>('p1');
  const [likedIds, setLikedIds] = useState<string[]>(['t3']);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {/* Thread Post 1 */}
      <View style={styles.threadCard}>
        <TouchableOpacity
          style={styles.avatar}
          onPress={onOpenProfile}
          activeOpacity={0.75}
        >
          <Image
            source={require('../../../assets/user_03.jpg')}
            style={styles.avatarImage}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <View style={styles.body}>
          <View style={styles.headerRow}>
            <View style={styles.metaRow}>
              <Text style={styles.authorName}>Daniel Smith</Text>
              <Text style={styles.authorMeta}>@daniel.eats · 2m</Text>
            </View>
            <MoreHorizontal color={colors.textSecondary} size={18} />
          </View>

          <Text style={styles.threadText}>
            Testing a 72-hour cold-fermented focaccia recipe with smoked sea
            salt and rosemary oil. Dropping the full step-by-step carousel
            tonight!
          </Text>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => toggleLike('t1')}
            >
              <Heart
                color={
                  likedIds.includes('t1')
                    ? colors.primary
                    : colors.textSecondary
                }
                fill={likedIds.includes('t1') ? colors.primary : 'transparent'}
                size={18}
              />
              <Text
                style={[
                  styles.actionCount,
                  likedIds.includes('t1') && styles.actionCountActive,
                ]}
              >
                {likedIds.includes('t1') ? 65 : 64}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={onOpenComments}
            >
              <MessageCircle color={colors.textSecondary} size={18} />
              <Text style={styles.actionCount}>14</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <Repeat2 color={colors.textSecondary} size={18} />
              <Text style={styles.actionCount}>5</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Thread Post 2 with Interactive Poll */}
      <View style={[styles.threadCard, styles.divider]}>
        <TouchableOpacity
          style={styles.avatar}
          onPress={onOpenProfile}
          activeOpacity={0.75}
        >
          <Image
            source={require('../../../assets/user_02.jpg')}
            style={styles.avatarImage}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <View style={styles.body}>
          <View style={styles.headerRow}>
            <View style={styles.metaRow}>
              <Text style={styles.authorName}>Alex Morgan</Text>
              <Text style={styles.authorMeta}>@alex.morgan · 11m</Text>
            </View>
            <MoreHorizontal color={colors.textSecondary} size={18} />
          </View>

          <Text style={styles.threadText}>
            Which film stock should I pack for the Kyoto trip next week?
          </Text>

          <View style={styles.pollList}>
            {POLL_OPTIONS.map((option) => {
              const isSelected = selectedPoll === option.id;
              return (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.pollOption,
                    isSelected && styles.pollOptionSelected,
                  ]}
                  onPress={() => setSelectedPoll(option.id)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.pollBar,
                      { width: `${option.percent}%` },
                      isSelected && styles.pollBarSelected,
                    ]}
                  />
                  <Text
                    style={[
                      styles.pollLabel,
                      isSelected && styles.pollLabelSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                  <Text
                    style={[
                      styles.pollPercent,
                      isSelected && styles.pollLabelSelected,
                    ]}
                  >
                    {option.percent}%
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => toggleLike('t2')}
            >
              <Heart
                color={
                  likedIds.includes('t2')
                    ? colors.primary
                    : colors.textSecondary
                }
                fill={likedIds.includes('t2') ? colors.primary : 'transparent'}
                size={18}
              />
              <Text
                style={[
                  styles.actionCount,
                  likedIds.includes('t2') && styles.actionCountActive,
                ]}
              >
                {likedIds.includes('t2') ? 93 : 92}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={onOpenComments}
            >
              <MessageCircle color={colors.textSecondary} size={18} />
              <Text style={styles.actionCount}>21</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <Repeat2 color={colors.textSecondary} size={18} />
              <Text style={styles.actionCount}>7</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Thread Post 3 */}
      <View style={[styles.threadCard, styles.divider]}>
        <TouchableOpacity
          style={styles.avatar}
          onPress={onOpenProfile}
          activeOpacity={0.75}
        >
          <Image
            source={require('../../../assets/user_01.jpg')}
            style={styles.avatarImage}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <View style={styles.body}>
          <View style={styles.headerRow}>
            <View style={styles.metaRow}>
              <Text style={styles.authorName}>Sophia Wilson</Text>
              <Text style={styles.authorMeta}>@sophia.studio · 28m</Text>
            </View>
            <MoreHorizontal color={colors.textSecondary} size={18} />
          </View>

          <Text style={styles.threadText}>
            Morning light hit the ceramic shelf just right today. Quiet studio
            hours are my favorite part of the week.
          </Text>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => toggleLike('t3')}
            >
              <Heart
                color={
                  likedIds.includes('t3')
                    ? colors.primary
                    : colors.textSecondary
                }
                fill={likedIds.includes('t3') ? colors.primary : 'transparent'}
                size={18}
              />
              <Text
                style={[
                  styles.actionCount,
                  likedIds.includes('t3') && styles.actionCountActive,
                ]}
              >
                {likedIds.includes('t3') ? 128 : 127}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={onOpenComments}
            >
              <MessageCircle color={colors.textSecondary} size={18} />
              <Text style={styles.actionCount}>9</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <Repeat2 color={colors.textSecondary} size={18} />
              <Text style={styles.actionCount}>12</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: spacing.xl,
  },
  threadCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    gap: spacing.sm,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  body: {
    flex: 1,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  authorName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  authorMeta: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  threadText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  pollList: {
    gap: 6,
    marginTop: 4,
  },
  pollOption: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    overflow: 'hidden',
  },
  pollOptionSelected: {
    borderColor: colors.primary,
  },
  pollBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#F6ECE6',
  },
  pollBarSelected: {
    backgroundColor: '#F9E1DA',
  },
  pollLabel: {
    ...typography.caption,
    color: colors.textPrimary,
    zIndex: 1,
  },
  pollLabelSelected: {
    color: colors.primary,
  },
  pollPercent: {
    ...typography.mono,
    color: colors.textSecondary,
    zIndex: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingTop: 4,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionCount: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  actionCountActive: {
    color: colors.primary,
  },
});
