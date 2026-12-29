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
import { ArrowLeft, Clock, Trash2 } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface RecentlyViewedScreenProps {
  onBack?: () => void;
}

const INITIAL_ITEMS = [
  {
    id: 'r1',
    title: 'Afternoon sun across the oak bench',
    author: '@sophia.studio',
    viewedAt: '12m ago',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: 'r2',
    title: 'Kyoto street sunrise before the crowds',
    author: '@alex.morgan',
    viewedAt: '45m ago',
    image: require('../../../assets/onboarding_01.png'),
  },
  {
    id: 'r3',
    title: 'Coastal trail run at golden hour',
    author: '@olivia.moves',
    viewedAt: '2h ago',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: 'r4',
    title: 'Slow pour-over morning coffee ritual',
    author: '@daniel.eats',
    viewedAt: 'Yesterday',
    image: require('../../../assets/onboarding_02.png'),
  },
];

export default function RecentlyViewedScreen({
  onBack,
}: RecentlyViewedScreenProps) {
  const [items, setItems] = useState(INITIAL_ITEMS);

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Secondary Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Recently Viewed</Text>
        </View>

        {items.length > 0 && (
          <TouchableOpacity
            onPress={() => setItems([])}
            activeOpacity={0.7}
          >
            <Text style={styles.clearText}>Clear all</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {items.length === 0 ? (
          <View style={styles.emptyState}>
            <Clock color={colors.textSecondary} size={32} strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>No recent history</Text>
            <Text style={styles.emptySubtitle}>
              Posts and threads you open will appear here.
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            {items.map((item, index) => (
              <View
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
              >
                <View style={styles.thumb}>
                  <Image
                    source={item.image}
                    style={styles.thumbImage}
                    resizeMode="cover"
                  />
                </View>

                <View style={styles.body}>
                  <Text style={styles.itemTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.itemMeta}>
                    {item.author} · {item.viewedAt}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeItem(item.id)}
                  activeOpacity={0.7}
                  accessibilityLabel="Remove from history"
                >
                  <Trash2
                    color={colors.textSecondary}
                    size={16}
                    strokeWidth={1.75}
                  />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    ...typography.caption,
    color: colors.primary,
  },
  scrollContent: {
    padding: spacing.md,
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    backgroundColor: '#F6ECE6',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  itemMeta: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  removeButton: {
    padding: spacing.xs,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xl,
  },
  emptyTitle: {
    ...typography.brandHeader,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
