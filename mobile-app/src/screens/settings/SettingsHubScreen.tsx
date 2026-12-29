import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  AtSign,
  Ban,
  Bell,
  Bookmark,
  Cake,
  ChevronRight,
  Cloud,
  Contrast,
  EyeOff,
  FolderHeart,
  Heart,
  HelpCircle,
  Lock,
  MessageCircle,
  Palette,
  PlaySquare,
  Radio,
  Search,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface SettingsHubScreenProps {
  onBack?: () => void;
  onOpenAccountCenter?: () => void;
  onOpenPrivacy?: () => void;
  onOpenSecurity?: () => void;
  onOpenBlocked?: () => void;
  onOpenHiddenWords?: () => void;
  onOpenNotifications?: () => void;
  onOpenAppearance?: () => void;
  onOpenDataStorage?: () => void;
  onOpenHelp?: () => void;
  onOpenLikes?: () => void;
  onOpenComments?: () => void;
  onOpenNewFollowers?: () => void;
  onOpenMentions?: () => void;
  onOpenBirthdays?: () => void;
  onOpenLiveAlerts?: () => void;
  onOpenSavedReels?: () => void;
  onOpenSavedVideos?: () => void;
  onOpenMyCollections?: () => void;
  onOpenCommunities?: () => void;
  onLogout?: () => void;
}

export default function SettingsHubScreen({
  onBack,
  onOpenAccountCenter,
  onOpenPrivacy,
  onOpenSecurity,
  onOpenBlocked,
  onOpenHiddenWords,
  onOpenNotifications,
  onOpenAppearance,
  onOpenDataStorage,
  onOpenHelp,
  onOpenLikes,
  onOpenComments,
  onOpenNewFollowers,
  onOpenMentions,
  onOpenBirthdays,
  onOpenLiveAlerts,
  onOpenSavedReels,
  onOpenSavedVideos,
  onOpenMyCollections,
  onOpenCommunities,
  onLogout,
}: SettingsHubScreenProps) {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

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
          <Text style={styles.headerTitle}>Settings & Privacy</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        {/* Search Settings */}
        <View
          style={[
            styles.searchBox,
            isSearchFocused && styles.searchBoxFocused,
          ]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.85} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search settings..."
            placeholderTextColor="#8F7872"
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </View>

        {/* Account Center Card */}
        <TouchableOpacity
          style={styles.accountCard}
          onPress={onOpenAccountCenter}
          activeOpacity={0.8}
        >
          <Image
            source={require('../../../assets/user_01.jpg')}
            style={styles.avatar}
          />
          <View style={styles.accountInfo}>
            <Text style={styles.accountName}>Alex Morgan</Text>
            <Text style={styles.accountMeta}>
              @alex.morgan · Account Center
            </Text>
          </View>
          <ChevronRight
            color={colors.textSecondary}
            size={18}
            strokeWidth={2}
          />
        </TouchableOpacity>

        {/* PRIVACY & SECURITY */}
        <Text style={styles.sectionLabel}>PRIVACY & SECURITY</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenPrivacy}
            activeOpacity={0.75}
          >
            <Lock color={colors.primary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Account Privacy</Text>
            <Text style={styles.rowValue}>Public</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenSecurity}
            activeOpacity={0.75}
          >
            <ShieldCheck color="#1B665D" size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Security & Active Sessions</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenBlocked}
            activeOpacity={0.75}
          >
            <Ban color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Blocked & Restricted</Text>
            <Text style={styles.rowValue}>4</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={onOpenHiddenWords}
            activeOpacity={0.75}
          >
            <EyeOff color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Hidden Words & Moderation</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>
        </View>

        {/* APP & PREFERENCES */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          APP & PREFERENCES
        </Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenNotifications}
            activeOpacity={0.75}
          >
            <Bell color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Notifications</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenAppearance}
            activeOpacity={0.75}
          >
            <Palette color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Appearance & Accessibility</Text>
            <Text style={styles.rowValue}>Warm Stone</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenDataStorage}
            activeOpacity={0.75}
          >
            <Cloud color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Data, Storage & Media</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={onOpenHelp}
            activeOpacity={0.75}
          >
            <HelpCircle
              color={colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <Text style={styles.rowTitle}>Help, Legal & Account Status</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>
        </View>

        {/* Your Activity */}
        <Text style={[styles.sectionLabel, { marginTop: 18 }]}>
          YOUR ACTIVITY
        </Text>
        <View style={[styles.groupCard, { marginBottom: 18 }]}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenLikes}
            activeOpacity={0.75}
          >
            <Heart color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Likes</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenComments}
            activeOpacity={0.75}
          >
            <MessageCircle
              color={colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <Text style={styles.rowTitle}>Comments</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenNewFollowers}
            activeOpacity={0.75}
          >
            <UserPlus color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>New Followers</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenMentions}
            activeOpacity={0.75}
          >
            <AtSign color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Mentions &amp; Tags</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenBirthdays}
            activeOpacity={0.75}
          >
            <Cake color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Birthdays</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenLiveAlerts}
            activeOpacity={0.75}
          >
            <Radio color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Live Alerts</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenSavedReels}
            activeOpacity={0.75}
          >
            <Bookmark
              color={colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <Text style={styles.rowTitle}>Saved Reels</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenSavedVideos}
            activeOpacity={0.75}
          >
            <PlaySquare
              color={colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <Text style={styles.rowTitle}>Saved Videos</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onOpenMyCollections}
            activeOpacity={0.75}
          >
            <FolderHeart
              color={colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <Text style={styles.rowTitle}>My Collections</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={onOpenCommunities}
            activeOpacity={0.75}
          >
            <Users color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <Text style={styles.rowTitle}>Communities</Text>
            <ChevronRight
              color={colors.textSecondary}
              size={17}
              strokeWidth={2}
            />
          </TouchableOpacity>
        </View>

        {/* Log Out */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={onLogout}
          activeOpacity={0.85}
        >
          <Text style={styles.logoutText}>Log Out (@alex.morgan)</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Kanso v2.8.0 (Build 419)</Text>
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
    fontSize: 18.5,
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
  searchBox: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 20,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  accountMeta: {
    marginTop: 2,
    fontSize: 12.5,
    color: colors.textSecondary,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  sectionGap: {
    marginTop: 20,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 15,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowTitle: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rowValue: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textSecondary,
    marginRight: 2,
  },
  logoutBtn: {
    marginTop: 24,
    height: 48,
    borderRadius: 999,
    backgroundColor: '#FBEAE5',
    borderWidth: 1,
    borderColor: '#E5BEB6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#B91C1C',
  },
  versionText: {
    marginTop: 12,
    textAlign: 'center',
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
