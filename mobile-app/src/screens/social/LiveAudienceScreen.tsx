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
import {
  ArrowLeft,
  Contrast,
  MoreVertical,
  Search,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface LiveAudienceScreenProps {
  onBack?: () => void;
}

const TABS = [
  'All Viewers (348)',
  'Subscribers (42)',
  'Moderators (3)',
] as const;

interface ViewerItem {
  id: string;
  name: string;
  handle: string;
  time: string;
  badge?: 'Mod' | 'Top Gifter';
  showMore?: boolean;
  avatar: any;
}

const VIEWERS: ViewerItem[] = [
  {
    id: 'sophia',
    name: 'Sophia Lin',
    handle: '@sophia.lin',
    time: '28m',
    badge: 'Mod',
    showMore: false,
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: 'daniel',
    name: 'Daniel Cho',
    handle: '@danielcho',
    time: '24m',
    badge: 'Top Gifter',
    showMore: false,
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'olivia',
    name: 'Olivia Brooks',
    handle: '@oliviabrooks',
    time: '19m',
    showMore: true,
    avatar: require('../../../assets/user_02.jpg'),
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    handle: '@marcus.v',
    time: '11m',
    showMore: true,
    avatar: require('../../../assets/user_01.jpg'),
  },
];

export default function LiveAudienceScreen({
  onBack,
}: LiveAudienceScreenProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] =
    useState<(typeof TABS)[number]>('All Viewers (348)');
  const [invited, setInvited] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIEWERS.filter((v) => {
      const matchesQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.handle.toLowerCase().includes(q);
      if (!matchesQuery) return false;
      if (activeTab === 'Moderators (3)') return v.badge === 'Mod';
      if (activeTab === 'Subscribers (42)') return v.badge === 'Top Gifter';
      return true;
    });
  }, [query, activeTab]);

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
          <Text style={styles.headerTitle}>Live Audience</Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.watchingPill}>
            <Text style={styles.watchingText}>348 watching</Text>
          </View>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} />
          </TouchableOpacity>
        </View>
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
            placeholder="Search current viewers..."
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsRow}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabPill, active && styles.tabPillActive]}
                activeOpacity={0.8}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[styles.tabText, active && styles.tabTextActive]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.list}>
          {filtered.map((item) => {
            const isInvited = !!invited[item.id];
            return (
              <View key={item.id} style={styles.card}>
                <Image source={item.avatar} style={styles.avatar} />

                <View style={styles.info}>
                  <View style={styles.nameRow}>
                    <Text style={styles.name}>{item.name}</Text>
                    {item.badge && (
                      <View
                        style={[
                          styles.roleBadge,
                          item.badge === 'Mod'
                            ? styles.modBadge
                            : styles.gifterBadge,
                        ]}
                      >
                        <Text
                          style={[
                            styles.roleText,
                            item.badge === 'Mod'
                              ? styles.modText
                              : styles.gifterText,
                          ]}
                        >
                          {item.badge}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.meta}>
                    {item.handle} {'\u00B7'} {item.time}
                  </Text>
                </View>

                <View style={styles.cardRight}>
                  <TouchableOpacity
                    style={[
                      styles.inviteBtn,
                      isInvited && styles.invitedBtn,
                    ]}
                    activeOpacity={0.75}
                    onPress={() =>
                      setInvited((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                  >
                    <Text
                      style={[
                        styles.inviteText,
                        isInvited && styles.invitedText,
                      ]}
                    >
                      {isInvited ? 'Invited' : 'Invite'}
                    </Text>
                  </TouchableOpacity>

                  {item.showMore && (
                    <TouchableOpacity
                      style={styles.moreBtn}
                      activeOpacity={0.7}
                      accessibilityLabel="More options"
                    >
                      <MoreVertical color={colors.textPrimary} size={18} />
                    </TouchableOpacity>
                  )}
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
    gap: 10,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  watchingPill: {
    backgroundColor: '#98F5E1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  watchingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0D5C54',
    fontVariant: ['tabular-nums'],
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 14,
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
  tabsRow: {
    gap: 8,
    paddingRight: 16,
  },
  tabPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F4EBE7',
  },
  tabPillActive: {
    backgroundColor: '#98F5E1',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  tabTextActive: {
    color: '#0D5C54',
    fontWeight: '700',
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
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  modBadge: {
    backgroundColor: '#E1F0FF',
  },
  gifterBadge: {
    backgroundColor: '#DCFCE7',
  },
  roleText: {
    fontSize: 11,
    fontWeight: '700',
  },
  modText: {
    color: '#1D4E89',
  },
  gifterText: {
    color: '#166534',
  },
  meta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  inviteBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#F4EBE7',
  },
  invitedBtn: {
    backgroundColor: '#98F5E1',
  },
  inviteText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  invitedText: {
    color: '#0D5C54',
  },
  moreBtn: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
