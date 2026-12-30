import React, { useState } from 'react';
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
import { ArrowLeft, Contrast, X } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface AddGuestScreenProps {
  onBack?: () => void;
}

interface GuestItem {
  id: string;
  name: string;
  meta: string;
  avatar: any;
}

const INITIAL_STAGE: GuestItem[] = [
  {
    id: 'sophia',
    name: 'Sophia Lin',
    meta: 'Video & Audio Live',
    avatar: require('../../../assets/user_04.jpg'),
  },
];

const INITIAL_REQUESTS: GuestItem[] = [
  {
    id: 'daniel',
    name: 'Daniel Cho',
    meta: 'Requested 1m ago',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'olivia',
    name: 'Olivia Brooks',
    meta: 'Requested 3m ago',
    avatar: require('../../../assets/user_02.jpg'),
  },
];

export default function AddGuestScreen({ onBack }: AddGuestScreenProps) {
  const [onStage, setOnStage] = useState(INITIAL_STAGE);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [query, setQuery] = useState('');

  const acceptRequest = (guest: GuestItem) => {
    setRequests((prev) => prev.filter((r) => r.id !== guest.id));
    if (onStage.length < 3) {
      setOnStage((prev) => [
        ...prev,
        { ...guest, meta: 'Video & Audio Live' },
      ]);
    }
  };

  const dismissRequest = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  const removeGuest = (id: string) => {
    setOnStage((prev) => prev.filter((g) => g.id !== id));
  };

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
          <Text style={styles.headerTitle}>Add Guest</Text>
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
        <View style={styles.stageCard}>
          <View style={styles.stageHeader}>
            <Text style={styles.stageTitle}>On Stage</Text>
            <View style={styles.slotsPill}>
              <Text style={styles.slotsText}>
                {onStage.length} / 3 slots
              </Text>
            </View>
          </View>

          <View style={styles.stageList}>
            {onStage.map((guest) => (
              <View key={guest.id} style={styles.guestRow}>
                <Image source={guest.avatar} style={styles.avatar} />
                <View style={styles.guestInfo}>
                  <Text style={styles.guestName}>{guest.name}</Text>
                  <Text style={styles.guestLive}>{guest.meta}</Text>
                </View>

                <TouchableOpacity
                  style={styles.removeBtn}
                  activeOpacity={0.75}
                  onPress={() => removeGuest(guest.id)}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Guest Requests ({requests.length})
          </Text>

          <View style={styles.list}>
            {requests.map((req) => (
              <View key={req.id} style={styles.requestCard}>
                <Image source={req.avatar} style={styles.avatar} />
                <View style={styles.guestInfo}>
                  <Text style={styles.guestName}>{req.name}</Text>
                  <Text style={styles.guestMeta}>{req.meta}</Text>
                </View>

                <View style={styles.requestActions}>
                  <TouchableOpacity
                    style={styles.acceptBtn}
                    activeOpacity={0.85}
                    onPress={() => acceptRequest(req)}
                  >
                    <Text style={styles.acceptText}>Accept</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.dismissBtn}
                    activeOpacity={0.75}
                    onPress={() => dismissRequest(req.id)}
                    accessibilityLabel="Dismiss request"
                  >
                    <X color={colors.textPrimary} size={16} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Invite a Viewer</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search watching viewers..."
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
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
  stageCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  stageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stageTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  slotsPill: {
    backgroundColor: '#98F5E1',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  slotsText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0D5C54',
    fontVariant: ['tabular-nums'],
  },
  stageList: {
    gap: 10,
  },
  guestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  guestInfo: {
    flex: 1,
    gap: 2,
  },
  guestName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  guestLive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#166534',
  },
  guestMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  removeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#FDE2E1',
  },
  removeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  list: {
    gap: 10,
  },
  requestCard: {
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
  requestActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  acceptBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  acceptText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  dismissBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchInput: {
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    fontSize: 14,
    color: colors.textPrimary,
  },
});
