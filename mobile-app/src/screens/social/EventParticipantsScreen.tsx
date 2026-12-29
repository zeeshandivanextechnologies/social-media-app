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
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

type TabKey = 'going' | 'interested' | 'invited';

interface EventParticipantsScreenProps {
  onBack?: () => void;
  onMessage?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function EventParticipantsScreen({
  onBack,
  onMessage,
  onOpenProfile,
  onToggleTheme,
}: EventParticipantsScreenProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('going');
  const [followingIds, setFollowingIds] = useState<string[]>(['daniel']);

  const toggleFollow = (id: string) => {
    setFollowingIds((prev) =>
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
          <Text style={styles.headerTitle}>Participants</Text>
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
        {/* Segmented Tabs */}
        <View style={styles.tabBar}>
          {[
            { id: 'going' as TabKey, label: 'Going (42)' },
            { id: 'interested' as TabKey, label: 'Interested (19)' },
            { id: 'invited' as TabKey, label: 'Invited (8)' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                style={[styles.tabItem, isActive && styles.tabItemActive]}
                onPress={() => setActiveTab(tab.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.tabText, isActive && styles.tabTextActive]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Participants List */}
        <View style={styles.list}>
          {/* Host */}
          <TouchableOpacity
            style={styles.card}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>Sophia Chen</Text>
                <View style={styles.hostBadge}>
                  <Text style={styles.hostText}>Host</Text>
                </View>
              </View>
              <Text style={styles.meta}>@sophia.arch</Text>
            </View>
            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={onMessage}
              activeOpacity={0.8}
            >
              <Text style={styles.outlineBtnText}>Message</Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {[
            {
              id: 'alex',
              name: 'Alex Rivera',
              meta: '@alex.r · Going',
              avatar: require('../../../assets/user_01.jpg'),
            },
            {
              id: 'daniel',
              name: 'Daniel Vance',
              meta: '@dvance · Going',
              avatar: require('../../../assets/user_03.jpg'),
            },
            {
              id: 'olivia',
              name: 'Olivia Park',
              meta: '@oliviap · Going',
              avatar: require('../../../assets/user_02.jpg'),
            },
          ].map((person) => {
            const isFollowing = followingIds.includes(person.id);
            return (
              <TouchableOpacity
                key={person.id}
                style={styles.card}
                onPress={onOpenProfile}
                activeOpacity={0.75}
              >
                <Image
                  source={person.avatar}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View style={styles.infoCol}>
                  <Text style={styles.name}>{person.name}</Text>
                  <Text style={styles.meta}>{person.meta}</Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.outlineBtn,
                    !isFollowing && styles.primaryBtn,
                  ]}
                  onPress={() => toggleFollow(person.id)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.outlineBtnText,
                      !isFollowing && styles.primaryBtnText,
                    ]}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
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
    paddingTop: 14,
    paddingBottom: 32,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 3,
    marginBottom: 16,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabItemActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  list: {
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 999,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  hostBadge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: 999,
  },
  hostText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0369A1',
  },
  meta: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  outlineBtn: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  outlineBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  primaryBtnText: {
    color: '#FFFFFF',
  },
});
