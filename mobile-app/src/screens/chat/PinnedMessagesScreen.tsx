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
import { ArrowLeft, Contrast, Pin } from 'lucide-react-native';
import { colors } from '../../theme';

interface PinnedMessage {
  id: string;
  author: string;
  date: string;
  avatar: ImageSourcePropType;
  body: string;
  code?: string;
  bodyAfter?: string;
}

const INITIAL_PINNED: PinnedMessage[] = [
  {
    id: '1',
    author: 'Olivia Martin',
    date: 'Dec 24',
    avatar: require('../../../assets/user_02.jpg'),
    body: 'Meeting point: Kyoto Station Central Gate at 06:45 AM sharp. Bring ICOCA card!',
  },
  {
    id: '2',
    author: 'Daniel Smith',
    date: 'Dec 20',
    avatar: require('../../../assets/user_03.jpg'),
    body: 'Ryokan check-in code is ',
    code: 'KYO-4821',
    bodyAfter: '. Luggage drop opens at 11:00 AM.',
  },
  {
    id: '3',
    author: 'Sophia Wilson',
    date: 'Dec 18',
    avatar: require('../../../assets/user_04.jpg'),
    body: 'Shared Google Map list of all temples & coffee spots is in Shared Links.',
  },
];

interface PinnedMessagesScreenProps {
  onBack?: () => void;
  onJumpToMessage?: () => void;
  onToggleTheme?: () => void;
}

export default function PinnedMessagesScreen({
  onBack,
  onJumpToMessage,
  onToggleTheme,
}: PinnedMessagesScreenProps) {
  const [items, setItems] = useState<PinnedMessage[]>(INITIAL_PINNED);

  const handleUnpin = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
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
          <View>
            <Text style={styles.headerTitle}>Pinned Messages</Text>
            <Text style={styles.headerSubtitle}>
              {items.length} pinned in Kyoto Trip Crew
            </Text>
          </View>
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
        {items.map((item) => (
          <View key={item.id} style={styles.card}>
            {/* Author Row */}
            <View style={styles.authorRow}>
              <View style={styles.authorLeft}>
                <Image
                  source={item.avatar}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <Text style={styles.authorName}>{item.author}</Text>
                <Text style={styles.dateText}>· {item.date}</Text>
              </View>
              <Pin color={colors.primary} size={16} strokeWidth={2} />
            </View>

            {/* Body */}
            <Text style={styles.bodyText}>
              {item.body}
              {item.code && (
                <Text style={styles.codePill}> {item.code} </Text>
              )}
              {item.bodyAfter ?? ''}
            </Text>

            {/* Footer */}
            <View style={styles.footerRow}>
              <TouchableOpacity
                onPress={onJumpToMessage ?? onBack}
                activeOpacity={0.7}
              >
                <Text style={styles.jumpText}>Jump to message</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleUnpin(item.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.unpinText}>Unpin</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {items.length === 0 && (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>No pinned messages left.</Text>
          </View>
        )}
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
    paddingVertical: 10,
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
  headerSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
    gap: 14,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  authorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: 999,
  },
  authorName: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  dateText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  bodyText: {
    fontSize: 13,
    color: colors.textPrimary,
    lineHeight: 19,
    marginBottom: 12,
  },
  codePill: {
    backgroundColor: '#EFE5DF',
    fontWeight: '700',
    fontSize: 12,
    color: colors.textPrimary,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  jumpText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  unpinText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  emptyWrap: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
