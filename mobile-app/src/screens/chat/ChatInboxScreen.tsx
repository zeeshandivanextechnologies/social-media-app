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
  ChevronDown,
  Contrast,
  Phone,
  Search,
  SquarePen,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface ChatInboxScreenProps {
  onBack?: () => void;
  onOpenChat?: (id: string) => void;
  onOpenRequests?: () => void;
  onOpenCalls?: () => void;
  onNewMessage?: () => void;
  onToggleTheme?: () => void;
}

const NOTES = [
  {
    id: 'me',
    name: 'Your note',
    avatar: require('../../../assets/user_01.jpg'),
    online: false,
    note: 'Note...',
  },
  {
    id: 'sophia',
    name: 'Sophia',
    avatar: require('../../../assets/user_04.jpg'),
    online: true,
    note: null,
  },
  {
    id: 'daniel',
    name: 'Daniel',
    avatar: require('../../../assets/user_03.jpg'),
    online: true,
    note: null,
  },
  {
    id: 'olivia',
    name: 'Olivia',
    avatar: require('../../../assets/user_02.jpg'),
    online: false,
    note: null,
  },
];

const CONVERSATIONS = [
  {
    id: '1',
    name: 'Sophia Wilson',
    message: 'Sent a photo · "Check the oak bench light!"',
    time: '2m',
    unread: 2,
    online: true,
    typing: false,
    avatar: require('../../../assets/user_04.jpg'),
    initials: null,
  },
  {
    id: '2',
    name: 'Kyoto Trip Crew (4)',
    message: 'Daniel is typing...',
    time: '18m',
    unread: 1,
    online: false,
    typing: true,
    avatar: null,
    initials: 'KC',
  },
  {
    id: '3',
    name: 'Olivia Martin',
    message: 'Seen · 35mm f/2 worked great there',
    time: '3h',
    unread: 0,
    online: false,
    typing: false,
    avatar: require('../../../assets/user_02.jpg'),
    initials: null,
  },
  {
    id: '4',
    name: 'Daniel Smith',
    message: 'Voice message (0:14)',
    time: '1d',
    unread: 0,
    online: false,
    typing: false,
    avatar: require('../../../assets/user_03.jpg'),
    initials: null,
  },
];

export default function ChatInboxScreen({
  onBack,
  onOpenChat,
  onOpenRequests,
  onOpenCalls,
  onNewMessage,
  onToggleTheme,
}: ChatInboxScreenProps) {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeTab, setActiveTab] = useState<'primary' | 'general' | 'requests'>(
    'primary'
  );

  const filtered = CONVERSATIONS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.message.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {onBack && (
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onBack}
              activeOpacity={0.7}
            >
              <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
            </TouchableOpacity>
          )}
          <Text style={styles.username}>alex.morgan</Text>
          <ChevronDown color={colors.textPrimary} size={18} strokeWidth={2} />
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenCalls}
            activeOpacity={0.7}
          >
            <Phone color={colors.textPrimary} size={19} strokeWidth={1.75} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onNewMessage}
            activeOpacity={0.7}
          >
            <SquarePen color={colors.primary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Search Input */}
        <View
          style={[
            styles.searchBox,
            isSearchFocused && styles.searchBoxFocused,
          ]}
        >
          <Search color={colors.textSecondary} size={18} strokeWidth={1.75} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search messages or people..."
            placeholderTextColor="#6B7280"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </View>

        {/* Active Notes Strip */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.notesRow}
        >
          {NOTES.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.noteItem}
              activeOpacity={0.8}
            >
              <View style={styles.noteAvatarWrapper}>
                <Image
                  source={item.avatar}
                  style={styles.noteAvatar}
                  resizeMode="cover"
                />
                {item.note && (
                  <View style={styles.noteBubble}>
                    <Text style={styles.noteBubbleText}>{item.note}</Text>
                  </View>
                )}
                {item.online && <View style={styles.onlineDot} />}
              </View>
              <Text style={styles.noteName} numberOfLines={1}>
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Segmented Tabs */}
        <View style={styles.tabTrack}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'primary' && styles.tabActive]}
            onPress={() => setActiveTab('primary')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'primary' && styles.tabTextActive,
              ]}
            >
              Primary
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'general' && styles.tabActive]}
            onPress={() => setActiveTab('general')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'general' && styles.tabTextActive,
              ]}
            >
              General
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'requests' && styles.tabActive]}
            onPress={() => {
              if (onOpenRequests) {
                onOpenRequests();
              } else {
                setActiveTab('requests');
              }
            }}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'requests'
                  ? styles.tabTextActive
                  : styles.requestsAccent,
              ]}
            >
              Requests (2)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Conversations List */}
        <View style={styles.list}>
          {filtered.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.chatRow, index > 0 && styles.chatDivider]}
              onPress={() => onOpenChat?.(item.id)}
              activeOpacity={0.75}
            >
              <View style={styles.chatAvatarWrapper}>
                {item.avatar ? (
                  <Image
                    source={item.avatar}
                    style={styles.chatAvatar}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.groupAvatar}>
                    <Text style={styles.groupInitials}>{item.initials}</Text>
                  </View>
                )}
                {item.online && <View style={styles.onlineDotSmall} />}
              </View>

              <View style={styles.chatInfo}>
                <View style={styles.chatHeaderRow}>
                  <Text style={styles.chatName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text
                    style={[
                      styles.chatTime,
                      item.unread > 0 && styles.chatTimeUnread,
                    ]}
                  >
                    {item.time}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.chatPreview,
                    item.typing && styles.chatTyping,
                  ]}
                  numberOfLines={1}
                >
                  {item.message}
                </Text>
              </View>

              {item.unread > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{item.unread}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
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
    gap: 4,
  },
  username: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    ...typography.body,
    color: colors.textPrimary,
  },
  notesRow: {
    gap: spacing.md,
    paddingTop: 6,
  },
  noteItem: {
    alignItems: 'center',
    gap: 6,
    width: 68,
  },
  noteAvatarWrapper: {
    width: 58,
    height: 58,
    borderRadius: radius.full,
    position: 'relative',
  },
  noteAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  noteBubble: {
    position: 'absolute',
    top: -6,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  noteBubbleText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: radius.full,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: colors.background,
  },
  noteName: {
    fontSize: 12,
    color: colors.textPrimary,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  tabText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
  },
  requestsAccent: {
    color: colors.primary,
  },
  list: {
    marginTop: 2,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 12,
  },
  chatDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  chatAvatarWrapper: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    position: 'relative',
  },
  chatAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  groupAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
    backgroundColor: '#86F2E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupInitials: {
    fontSize: 15,
    fontWeight: '700',
    color: '#006A61',
  },
  onlineDotSmall: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 11,
    height: 11,
    borderRadius: radius.full,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: colors.background,
  },
  chatInfo: {
    flex: 1,
    gap: 2,
  },
  chatHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  chatName: {
    flex: 1,
    ...typography.button,
    color: colors.textPrimary,
  },
  chatTime: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  chatTimeUnread: {
    color: colors.primary,
  },
  chatPreview: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  chatTyping: {
    color: colors.primary,
    fontWeight: '500',
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
