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
  Contrast,
  Info,
  UserPlus,
  UserX,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface AccountItem {
  id: string;
  name: string;
  subtitle: string;
  avatar?: any;
  actionLabel: string;
}

const INITIAL_BLOCKED: AccountItem[] = [
  {
    id: 'b1',
    name: 'Ethan Brown',
    subtitle: '@ethan.b · Blocked Oct 12',
    avatar: require('../../../assets/user_03.jpg'),
    actionLabel: 'Unblock',
  },
  {
    id: 'b2',
    name: '@promo_bot_99',
    subtitle: 'Blocked Nov 03',
    actionLabel: 'Unblock',
  },
];

const INITIAL_RESTRICTED: AccountItem[] = [
  {
    id: 'r1',
    name: 'Marcus Lee',
    subtitle: '@marcus.l · Restricted Oct 28',
    avatar: require('../../../assets/user_02.jpg'),
    actionLabel: 'Unrestrict',
  },
];

const INITIAL_MUTED: AccountItem[] = [
  {
    id: 'm1',
    name: 'Daily News Feed',
    subtitle: '@dailynews · Posts & Stories muted',
    actionLabel: 'Unmute',
  },
];

interface BlockedRestrictedScreenProps {
  onBack?: () => void;
  onAddAccount?: () => void;
}

export default function BlockedRestrictedScreen({
  onBack,
  onAddAccount,
}: BlockedRestrictedScreenProps) {
  const [activeTab, setActiveTab] = useState<'blocked' | 'restricted' | 'muted'>('blocked');
  const [blocked, setBlocked] = useState(INITIAL_BLOCKED);
  const [restricted, setRestricted] = useState(INITIAL_RESTRICTED);
  const [muted, setMuted] = useState(INITIAL_MUTED);

  const currentList =
    activeTab === 'blocked'
      ? blocked
      : activeTab === 'restricted'
        ? restricted
        : muted;

  const handleAction = (id: string) => {
    if (activeTab === 'blocked') {
      setBlocked((prev) => prev.filter((item) => item.id !== id));
    } else if (activeTab === 'restricted') {
      setRestricted((prev) => prev.filter((item) => item.id !== id));
    } else {
      setMuted((prev) => prev.filter((item) => item.id !== id));
    }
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
          <Text style={styles.headerTitle}>Blocked & Restricted</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onAddAccount}
            activeOpacity={0.7}
            accessibilityLabel="Add account"
          >
            <UserPlus color={colors.primary} size={20} strokeWidth={1.9} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'blocked' && styles.tabItemActive]}
          onPress={() => setActiveTab('blocked')}
          activeOpacity={0.75}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'blocked' && styles.tabTextActive,
            ]}
          >
            Blocked ({blocked.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === 'restricted' && styles.tabItemActive,
          ]}
          onPress={() => setActiveTab('restricted')}
          activeOpacity={0.75}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'restricted' && styles.tabTextActive,
            ]}
          >
            Restricted ({restricted.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'muted' && styles.tabItemActive]}
          onPress={() => setActiveTab('muted')}
          activeOpacity={0.75}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'muted' && styles.tabTextActive,
            ]}
          >
            Muted ({muted.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Info color={colors.textSecondary} size={17} strokeWidth={1.9} />
          <Text style={styles.infoText}>
            Blocked accounts cannot find your profile, posts, or message you.
            They are not notified when blocked.
          </Text>
        </View>

        {/* Accounts List */}
        <View style={styles.list}>
          {currentList.map((item) => (
            <View key={item.id} style={styles.card}>
              {item.avatar ? (
                <Image source={item.avatar} style={styles.avatar} />
              ) : (
                <View style={styles.iconCircle}>
                  <UserX
                    color={colors.textSecondary}
                    size={19}
                    strokeWidth={1.9}
                  />
                </View>
              )}

              <View style={styles.cardInfo}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => handleAction(item.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.actionText}>{item.actionLabel}</Text>
              </TouchableOpacity>
            </View>
          ))}
          {currentList.length === 0 && (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No accounts in this list.</Text>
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
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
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
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 16,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  list: {
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
  },
  name: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  actionBtn: {
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  actionText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptyBox: {
    paddingVertical: 28,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13.5,
    color: colors.textSecondary,
  },
});
