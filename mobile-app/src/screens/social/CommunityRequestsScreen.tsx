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

interface RequestItem {
  id: string;
  name: string;
  meta: string;
  avatar: ImageSourcePropType;
  note?: string;
}

const INITIAL_REQUESTS: RequestItem[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    meta: '@alex.r · Requested 15m ago',
    avatar: require('../../../assets/user_01.jpg'),
    note: '"Industrial designer based in Kyoto — would love to share timber joinery studies."',
  },
  {
    id: '2',
    name: 'Olivia Park',
    meta: '@oliviap · Requested 2h ago',
    avatar: require('../../../assets/user_02.jpg'),
    note: '"Interior photographer documenting quiet residential spaces."',
  },
  {
    id: '3',
    name: 'Daniel Vance',
    meta: '@dvance · Requested 5h ago',
    avatar: require('../../../assets/user_03.jpg'),
  },
];

interface CommunityRequestsScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunityRequestsScreen({
  onBack,
  onToggleTheme,
}: CommunityRequestsScreenProps) {
  const [requests, setRequests] = useState<RequestItem[]>(INITIAL_REQUESTS);

  const handleRemove = (id: string) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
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
          <Text style={styles.headerTitle}>Join Requests</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.approveAllPill}
            onPress={() => setRequests([])}
            activeOpacity={0.8}
          >
            <Text style={styles.approveAllText}>Approve All</Text>
          </TouchableOpacity>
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
        <Text style={styles.subtitle}>
          {requests.length === INITIAL_REQUESTS.length ? 18 : requests.length}{' '}
          pending requests · Minimal Architecture
        </Text>

        <View style={styles.list}>
          {requests.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.topRow}>
                <Image
                  source={item.avatar}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View style={styles.infoCol}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.meta}>{item.meta}</Text>
                </View>
              </View>

              {item.note && (
                <View style={styles.noteBox}>
                  <Text style={styles.noteText}>{item.note}</Text>
                </View>
              )}

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.declineBtn}
                  onPress={() => handleRemove(item.id)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.declineText}>Decline</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.approveBtn}
                  onPress={() => handleRemove(item.id)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.approveText}>Approve</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          {requests.length === 0 && (
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyText}>All join requests handled!</Text>
            </View>
          )}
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
  approveAllPill: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  approveAllText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0F5C52',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },
  subtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 999,
  },
  infoCol: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  noteBox: {
    backgroundColor: colors.card,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  noteText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  declineBtn: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  approveBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  approveText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyWrap: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13.5,
    color: colors.textSecondary,
    fontWeight: '600',
  },
});
