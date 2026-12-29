import React, { useMemo, useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast, Search } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface SubscribersScreenProps {
  onBack?: () => void;
  onSelectSubscriber?: (subscriberId: string) => void;
}

interface SubscriberItem {
  id: string;
  name: string;
  tier: 'Studio Insider' | 'Supporter';
  duration: string;
  price: string;
  avatar: any;
}

const SUBSCRIBERS: SubscriberItem[] = [
  {
    id: 'alex',
    name: 'Alex Rivera',
    tier: 'Studio Insider',
    duration: '6 mos',
    price: '$14.99',
    avatar: require('../../../assets/user_01.jpg'),
  },
  {
    id: 'olivia',
    name: 'Olivia Park',
    tier: 'Supporter',
    duration: '3 mos',
    price: '$4.99',
    avatar: require('../../../assets/user_02.jpg'),
  },
  {
    id: 'daniel',
    name: 'Daniel Vance',
    tier: 'Studio Insider',
    duration: '1 mo',
    price: '$14.99',
    avatar: require('../../../assets/user_03.jpg'),
  },
];

export default function SubscribersScreen({
  onBack,
  onSelectSubscriber,
}: SubscribersScreenProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUBSCRIBERS;
    return SUBSCRIBERS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.tier.toLowerCase().includes(q),
    );
  }, [query]);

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
          <Text style={styles.headerTitle}>Subscribers (142)</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchBox}>
          <Search color={colors.textSecondary} size={18} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search subscribers..."
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <View style={styles.list}>
          {filtered.map((item) => {
            const isInsider = item.tier === 'Studio Insider';
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.card}
                activeOpacity={0.75}
                onPress={() => onSelectSubscriber?.(item.id)}
              >
                <Image source={item.avatar} style={styles.avatar} />

                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.meta}>
                    {item.tier} {' \u00B7 '} {item.duration}
                  </Text>
                </View>

                <View
                  style={[
                    styles.priceBadge,
                    isInsider ? styles.insiderBadge : styles.supporterBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.priceText,
                      isInsider ? styles.insiderText : styles.supporterText,
                    ]}
                  >
                    {item.price}
                  </Text>
                </View>
              </TouchableOpacity>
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
    gap: 16,
    paddingBottom: 32,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    paddingVertical: 0,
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
    fontVariant: ['tabular-nums'],
  },
  priceBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  insiderBadge: {
    backgroundColor: '#E1F0FF',
  },
  supporterBadge: {
    backgroundColor: '#98F5E1',
  },
  priceText: {
    fontSize: 12,
    fontWeight: '700',
  },
  insiderText: {
    color: '#1D4E89',
  },
  supporterText: {
    color: '#0D5C54',
  },
});
