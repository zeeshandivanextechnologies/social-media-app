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
import {
  ArrowLeft,
  ChevronRight,
  Contrast,
  EyeOff,
  ShieldCheck,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface MessageRequestsScreenProps {
  onBack?: () => void;
  onAccept?: (id: string) => void;
  onToggleTheme?: () => void;
}

const INITIAL_REQUESTS = [
  {
    id: '1',
    name: 'Ethan Brown',
    handle: '@eth.brown · 2 mutuals',
    time: '4h',
    message:
      'Hey Alex! Loved your Kyoto morning thread—are you shooting with a 35mm prime?',
    avatar: require('../../../assets/user_03.jpg'),
    initials: null,
  },
  {
    id: '2',
    name: 'Maya Rao',
    handle: '@maya.ceramics',
    time: '1d',
    message:
      'Hi! Would love to collaborate on a studio ceramics feature next month.',
    avatar: null,
    initials: 'MR',
  },
];

export default function MessageRequestsScreen({
  onBack,
  onAccept,
  onToggleTheme,
}: MessageRequestsScreenProps) {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  const handleDelete = (id: string) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAccept = (id: string) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
    onAccept?.(id);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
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
          <Text style={styles.headerTitle}>Message Requests</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Privacy Notice Banner */}
        <View style={styles.infoBanner}>
          <ShieldCheck color="#006A61" size={18} strokeWidth={2} />
          <Text style={styles.infoText}>
            They won&apos;t know you&apos;ve seen their request until you
            accept.
          </Text>
        </View>

        {/* Request Cards */}
        {requests.map((req) => (
          <View key={req.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.userLeft}>
                {req.avatar ? (
                  <Image
                    source={req.avatar}
                    style={styles.avatar}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.initialsAvatar}>
                    <Text style={styles.initialsText}>{req.initials}</Text>
                  </View>
                )}
                <View style={styles.userMeta}>
                  <Text style={styles.userName}>{req.name}</Text>
                  <Text style={styles.userHandle}>{req.handle}</Text>
                </View>
              </View>
              <Text style={styles.timeText}>{req.time}</Text>
            </View>

            <Text style={styles.messageText}>{req.message}</Text>

            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(req.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.acceptButton}
                onPress={() => handleAccept(req.id)}
                activeOpacity={0.85}
              >
                <Text style={styles.acceptText}>Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Hidden Requests Row */}
        <TouchableOpacity style={styles.hiddenRow} activeOpacity={0.8}>
          <View style={styles.hiddenLeft}>
            <EyeOff color={colors.textPrimary} size={18} strokeWidth={1.75} />
            <Text style={styles.hiddenTitle}>Hidden Requests</Text>
          </View>
          <View style={styles.hiddenRight}>
            <Text style={styles.hiddenCount}>3 filtered</Text>
            <ChevronRight color={colors.textSecondary} size={16} />
          </View>
        </TouchableOpacity>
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
    fontWeight: '700',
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
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    gap: spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
  },
  initialsAvatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: '#EFE4DE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  userMeta: {
    flex: 1,
    gap: 1,
  },
  userName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  userHandle: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  timeText: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  messageText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: 4,
  },
  deleteButton: {
    flex: 1,
    height: 38,
    backgroundColor: '#FCE8E2',
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: {
    ...typography.caption,
    color: colors.primary,
  },
  acceptButton: {
    flex: 1,
    height: 38,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
  hiddenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  hiddenLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  hiddenTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  hiddenRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  hiddenCount: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
});
