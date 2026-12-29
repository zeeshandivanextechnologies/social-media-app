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
import { ArrowLeft, Contact, Contrast, X } from 'lucide-react-native';
import { colors } from '../../theme';

const FILTER_CHIPS = ['All', 'Contacts', 'Mutual Friends', 'Nearby'];

interface PersonItem {
  id: string;
  name: string;
  meta: string;
  avatar: any;
  isFollowing: boolean;
}

const INITIAL_PEOPLE: PersonItem[] = [
  {
    id: 'p1',
    name: 'Claire Bennett',
    meta: 'Followed by sophia.studio + 4 m',
    avatar: require('../../../assets/user_04.jpg'),
    isFollowing: false,
  },
  {
    id: 'p2',
    name: 'Julian Mercer',
    meta: 'In your contacts',
    avatar: require('../../../assets/user_03.jpg'),
    isFollowing: false,
  },
  {
    id: 'p3',
    name: 'Hana Kobayashi',
    meta: 'Followed by daniel.roast',
    avatar: require('../../../assets/user_02.jpg'),
    isFollowing: false,
  },
  {
    id: 'p4',
    name: 'Theo Morales',
    meta: 'Nearby in Kyoto · 3 mutual',
    avatar: require('../../../assets/user_01.jpg'),
    isFollowing: false,
  },
];

interface PeopleYouMayKnowScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
}

export default function PeopleYouMayKnowScreen({
  onBack,
  onOpenProfile,
}: PeopleYouMayKnowScreenProps) {
  const [activeChip, setActiveChip] = useState('All');
  const [contactsSynced, setContactsSynced] = useState(false);
  const [people, setPeople] = useState(INITIAL_PEOPLE);

  const toggleFollow = (id: string) => {
    setPeople((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFollowing: !item.isFollowing } : item,
      ),
    );
  };

  const dismissPerson = (id: string) => {
    setPeople((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>People You May Know</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeChip === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveChip(chip)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Sync Contacts Card */}
        <View style={styles.syncCard}>
          <View style={styles.syncIconCircle}>
            <Contact color="#0E4E47" size={20} strokeWidth={2} />
          </View>
          <View style={styles.rowInfo}>
            <Text style={styles.syncTitle}>Sync Contacts</Text>
            <Text style={styles.rowSubtitle}>
              {contactsSynced
                ? 'Contacts synced successfully'
                : 'Find friends already on Kanso'}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.connectBtn}
            onPress={() => setContactsSynced(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.connectText}>
              {contactsSynced ? 'Synced' : 'Connect'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Suggestions List Card */}
        <View style={styles.groupCard}>
          {people.map((person, index) => {
            const isLast = index === people.length - 1;
            return (
              <View
                key={person.id}
                style={[styles.row, !isLast && styles.rowBorder]}
              >
                <TouchableOpacity
                  style={styles.rowLeft}
                  onPress={onOpenProfile}
                  activeOpacity={0.75}
                >
                  <Image source={person.avatar} style={styles.avatar} />
                  <View style={styles.rowInfo}>
                    <Text style={styles.name} numberOfLines={1}>
                      {person.name}
                    </Text>
                    <Text style={styles.rowSubtitle} numberOfLines={1}>
                      {person.meta}
                    </Text>
                  </View>
                </TouchableOpacity>

                <View style={styles.actions}>
                  <TouchableOpacity
                    style={
                      person.isFollowing ? styles.followingBtn : styles.followBtn
                    }
                    onPress={() => toggleFollow(person.id)}
                    activeOpacity={0.85}
                  >
                    <Text
                      style={
                        person.isFollowing
                          ? styles.followingText
                          : styles.followText
                      }
                    >
                      {person.isFollowing ? 'Following' : 'Follow'}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => dismissPerson(person.id)}
                    hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
                    activeOpacity={0.7}
                  >
                    <X color={colors.textSecondary} size={17} strokeWidth={2} />
                  </TouchableOpacity>
                </View>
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
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  chipsRow: {
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  syncCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 16,
    gap: 12,
  },
  syncIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#9BF3E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  connectBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  connectText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
  },
  rowInfo: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  followBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  followText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  followingBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  followingText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
