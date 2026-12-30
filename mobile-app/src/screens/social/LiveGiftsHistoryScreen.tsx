import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface LiveGiftsHistoryScreenProps {
  onBack?: () => void;
}

const SUPPORTERS = [
  {
    id: 'daniel',
    name: 'Daniel Cho',
    meta: 'Sent Studio Mic \u00B7 2m ago',
    coins: '+500',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'olivia',
    name: 'Olivia Brooks',
    meta: 'Sent Kyoto Lantern \u00B7 6m ago',
    coins: '+250',
    avatar: require('../../../assets/user_02.jpg'),
  },
  {
    id: 'sophia',
    name: 'Sophia Lin',
    meta: 'Sent Origami Lotus \u00B7 11m ago',
    coins: '+100',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    meta: 'Sent Espresso Cup \u00D7 2 \u00B7 15m ago',
    coins: '+50',
    avatar: require('../../../assets/user_01.jpg'),
  },
];

export default function LiveGiftsHistoryScreen({
  onBack,
}: LiveGiftsHistoryScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Live Gifts History</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Coins</Text>
            <Text style={styles.statValue}>8,450</Text>
            <Text style={styles.statPositive}>46 gifts received</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Est. Payout</Text>
            <Text style={styles.statValue}>$84.50</Text>
            <Text style={styles.statMeta}>This stream</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Supporters</Text>
            <Text style={styles.sortText}>Sorted by newest</Text>
          </View>

          <View style={styles.list}>
            {SUPPORTERS.map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={item.avatar} style={styles.avatar} />
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.meta}>{item.meta}</Text>
                </View>
                <View style={styles.coinsBadge}>
                  <Text style={styles.coinsText}>{item.coins}</Text>
                </View>
              </View>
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
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 20,
    paddingBottom: 32,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  statPositive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#166534',
    fontVariant: ['tabular-nums'],
  },
  statMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sortText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  list: {
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  coinsBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#DCFCE7',
  },
  coinsText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#166534',
    fontVariant: ['tabular-nums'],
  },
});
