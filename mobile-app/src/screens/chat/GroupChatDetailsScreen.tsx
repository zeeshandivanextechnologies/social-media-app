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
import {
  ArrowLeft,
  BellOff,
  ChevronRight,
  Contrast,
  Folder,
  Link2,
  LogOut,
  MoreHorizontal,
  Palette,
  Pin,
  Search,
  ShieldCheck,
  Timer,
  Trash2,
  UserPlus,
  Video,
} from 'lucide-react-native';
import { colors } from '../../theme';
import RemoveGroupMemberModal from '../../components/RemoveGroupMemberModal';
import MuteConversationModal from '../../components/MuteConversationModal';
import DeleteConversationModal from '../../components/DeleteConversationModal';

interface GroupMember {
  id: string;
  name: string;
  handle: string;
  avatar: ImageSourcePropType;
  isAdmin?: boolean;
}

const GROUP_MEMBERS: GroupMember[] = [
  {
    id: '1',
    name: 'You (Alex Morgan)',
    handle: '@alex.morgan',
    avatar: require('../../../assets/user_01.jpg'),
    isAdmin: true,
  },
  {
    id: '2',
    name: 'Olivia Martin',
    handle: '@olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
    isAdmin: true,
  },
  {
    id: '3',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: '4',
    name: 'Daniel Smith',
    handle: '@daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
  },
];

interface GroupChatDetailsScreenProps {
  onBack?: () => void;
  onAddMember?: () => void;
  onOpenSearch?: () => void;
  onOpenAdminSettings?: () => void;
  onOpenSharedMedia?: () => void;
  onOpenPinnedMessages?: () => void;
  onOpenDisappearing?: () => void;
  onOpenWallpaper?: () => void;
  onStartCall?: () => void;
  onLeaveGroup?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function GroupChatDetailsScreen({
  onBack,
  onAddMember,
  onOpenSearch,
  onOpenAdminSettings,
  onOpenSharedMedia,
  onOpenPinnedMessages,
  onOpenDisappearing,
  onOpenWallpaper,
  onStartCall,
  onLeaveGroup,
  onOpenProfile,
  onToggleTheme,
}: GroupChatDetailsScreenProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [showMuteModal, setShowMuteModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [memberToRemove, setMemberToRemove] = useState<GroupMember | null>(
    null
  );

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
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
          <Text style={styles.headerTitle}>Group Details</Text>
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
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.groupAvatar}>
            <Text style={styles.groupInitials}>KC</Text>
          </View>
          <Text style={styles.groupName}>Kyoto Trip Crew</Text>
          <Text style={styles.groupMeta}>
            Group · {GROUP_MEMBERS.length} members
          </Text>
          <Text style={styles.groupDescription}>
            Autumn itinerary, early trains to Arashiyama, and specialty coffee
            spots.
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionItem}
            onPress={onAddMember}
            activeOpacity={0.75}
          >
            <View style={styles.quickCircle}>
              <UserPlus color={colors.textPrimary} size={18} strokeWidth={1.8} />
            </View>
            <Text style={styles.quickLabel}>Add</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionItem}
            onPress={onOpenSearch}
            activeOpacity={0.75}
          >
            <View style={styles.quickCircle}>
              <Search color={colors.textPrimary} size={18} strokeWidth={1.8} />
            </View>
            <Text style={styles.quickLabel}>Search</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionItem}
            onPress={() => {
              if (isMuted) {
                setIsMuted(false);
              } else {
                setShowMuteModal(true);
              }
            }}
            activeOpacity={0.75}
          >
            <View
              style={[styles.quickCircle, isMuted && styles.quickCircleActive]}
            >
              <BellOff
                color={isMuted ? colors.primary : colors.textPrimary}
                size={18}
                strokeWidth={1.8}
              />
            </View>
            <Text
              style={[styles.quickLabel, isMuted && styles.quickLabelActive]}
            >
              {isMuted ? 'Muted' : 'Mute'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionItem}
            onPress={onStartCall}
            activeOpacity={0.75}
          >
            <View style={styles.quickCircle}>
              <Video color={colors.textPrimary} size={18} strokeWidth={1.8} />
            </View>
            <Text style={styles.quickLabel}>Call</Text>
          </TouchableOpacity>
        </View>

        {/* Settings Card */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.actionRow}
            onPress={onOpenAdminSettings}
            activeOpacity={0.75}
          >
            <View style={styles.actionLeft}>
              <ShieldCheck
                color={colors.textPrimary}
                size={18}
                strokeWidth={1.8}
              />
              <Text style={styles.actionTitle}>Group Admin Settings</Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={17} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionRow, styles.rowDivider]}
            onPress={handleCopy}
            activeOpacity={0.75}
          >
            <View style={styles.actionLeft}>
              <Link2 color={colors.textPrimary} size={18} strokeWidth={1.8} />
              <Text style={styles.actionTitle}>Invite via Link</Text>
            </View>
            <Text style={styles.copyText}>{copied ? 'Copied' : 'Copy'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionRow, styles.rowDivider]}
            onPress={onOpenSharedMedia}
            activeOpacity={0.75}
          >
            <View style={styles.actionLeft}>
              <Folder color={colors.textPrimary} size={18} strokeWidth={1.8} />
              <Text style={styles.actionTitle}>Media, Links &amp; Docs</Text>
            </View>
            <Text style={styles.countText}>38</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionRow, styles.rowDivider]}
            onPress={onOpenPinnedMessages}
            activeOpacity={0.75}
          >
            <View style={styles.actionLeft}>
              <Pin color={colors.textPrimary} size={18} strokeWidth={1.8} />
              <Text style={styles.actionTitle}>Pinned Messages</Text>
            </View>
            <Text style={styles.countText}>3</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionRow, styles.rowDivider]}
            onPress={onOpenDisappearing}
            activeOpacity={0.75}
          >
            <View style={styles.actionLeft}>
              <Timer color={colors.textPrimary} size={18} strokeWidth={1.8} />
              <Text style={styles.actionTitle}>Disappearing Messages</Text>
            </View>
            <Text style={styles.countText}>7 days</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionRow, styles.rowDivider]}
            onPress={onOpenWallpaper}
            activeOpacity={0.75}
          >
            <View style={styles.actionLeft}>
              <Palette color={colors.textPrimary} size={18} strokeWidth={1.8} />
              <Text style={styles.actionTitle}>Chat Wallpaper</Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={17} />
          </TouchableOpacity>
        </View>

        {/* Members */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>
            MEMBERS ({GROUP_MEMBERS.length})
          </Text>
          <TouchableOpacity onPress={onAddMember} activeOpacity={0.7}>
            <Text style={styles.addMemberText}>+ Add Member</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          {GROUP_MEMBERS.map((member, index) => (
            <TouchableOpacity
              key={member.id}
              style={[styles.memberRow, index > 0 && styles.rowDivider]}
              onPress={onOpenProfile}
              activeOpacity={0.75}
            >
              <Image
                source={member.avatar}
                style={styles.memberAvatar}
                resizeMode="cover"
              />
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberHandle}>{member.handle}</Text>
              </View>
              {member.isAdmin ? (
                <View style={styles.adminBadge}>
                  <Text style={styles.adminBadgeText}>Admin</Text>
                </View>
              ) : (
                <TouchableOpacity
                  onPress={() => setMemberToRemove(member)}
                  activeOpacity={0.7}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <MoreHorizontal
                    color={colors.textSecondary}
                    size={18}
                    strokeWidth={2}
                  />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Leave Group */}
        <TouchableOpacity
          style={styles.leaveCard}
          onPress={onLeaveGroup ?? onBack}
          activeOpacity={0.75}
        >
          <LogOut color={colors.primary} size={18} strokeWidth={1.9} />
          <Text style={styles.leaveText}>Leave Group</Text>
        </TouchableOpacity>

        {/* Delete Conversation */}
        <TouchableOpacity
          style={[styles.leaveCard, { marginTop: 10 }]}
          onPress={() => setShowDeleteModal(true)}
          activeOpacity={0.75}
        >
          <Trash2 color="#A61B0F" size={18} strokeWidth={1.9} />
          <Text style={[styles.leaveText, { color: '#A61B0F' }]}>
            Delete Conversation
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <RemoveGroupMemberModal
        visible={Boolean(memberToRemove)}
        memberName={memberToRemove?.name}
        avatar={memberToRemove?.avatar}
        onCancel={() => setMemberToRemove(null)}
        onConfirm={() => setMemberToRemove(null)}
      />

      <MuteConversationModal
        visible={showMuteModal}
        subtitle="Kyoto Trip Crew (4 members)"
        onCancel={() => setShowMuteModal(false)}
        onConfirm={() => {
          setIsMuted(true);
          setShowMuteModal(false);
        }}
      />

      <DeleteConversationModal
        visible={showDeleteModal}
        contactName="Kyoto Trip Crew"
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={() => {
          setShowDeleteModal(false);
          (onLeaveGroup ?? onBack)?.();
        }}
      />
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
    paddingTop: 22,
    paddingBottom: 32,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 22,
  },
  groupAvatar: {
    width: 72,
    height: 72,
    borderRadius: 999,
    backgroundColor: '#9BF0E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  groupInitials: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  groupName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  groupMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  groupDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 17,
    paddingHorizontal: 18,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 22,
    paddingHorizontal: 8,
  },
  quickActionItem: {
    alignItems: 'center',
    gap: 6,
  },
  quickCircle: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickCircleActive: {
    borderColor: colors.primary,
    backgroundColor: '#FCEEE8',
  },
  quickLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  quickLabelActive: {
    color: colors.primary,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 20,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  copyText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
  },
  addMemberText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  memberAvatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  memberHandle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 1,
  },
  adminBadge: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  adminBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  leaveCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  leaveText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
});
