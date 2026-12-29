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
import { ArrowLeft, Contrast, Copy, Search } from 'lucide-react-native';
import { colors } from '../../theme';

interface CommunityInviteScreenProps {
  onBack?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunityInviteScreen({
  onBack,
  onToggleTheme,
}: CommunityInviteScreenProps) {
  const [copied, setCopied] = useState(false);
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [alexInvited, setAlexInvited] = useState(false);
  const [oliviaInvited, setOliviaInvited] = useState(true);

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
          <Text style={styles.headerTitle}>Invite Members</Text>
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
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Invite Link Card */}
        <View style={styles.linkCard}>
          <View style={styles.infoCol}>
            <Text style={styles.linkTitle}>Invite Link</Text>
            <Text style={styles.linkUrl}>kanso.app/c/minimal-arch</Text>
          </View>
          <TouchableOpacity
            style={styles.copyBtn}
            onPress={handleCopy}
            activeOpacity={0.8}
          >
            <Copy color="#0F5C52" size={14} strokeWidth={2.2} />
            <Text style={styles.copyBtnText}>{copied ? 'Copied' : 'Copy'}</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchBox, isFocused && styles.searchBoxFocused]}>
          <Search
            color={isFocused ? colors.primary : colors.textSecondary}
            size={17}
            strokeWidth={1.9}
          />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search followers to invite..."
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        {/* Suggested Connections */}
        <Text style={styles.sectionLabel}>Suggested Connections</Text>
        <View style={styles.list}>
          <View style={styles.card}>
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <Text style={styles.name}>Alex Rivera</Text>
              <Text style={styles.meta}>@alex.r</Text>
            </View>
            <TouchableOpacity
              style={[styles.inviteBtn, alexInvited && styles.invitedBtn]}
              onPress={() => setAlexInvited((p) => !p)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.inviteBtnText,
                  alexInvited && styles.invitedBtnText,
                ]}
              >
                {alexInvited ? 'Invited' : 'Invite'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Image
              source={require('../../../assets/user_02.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <Text style={styles.name}>Olivia Park</Text>
              <Text style={styles.meta}>@oliviap</Text>
            </View>
            <TouchableOpacity
              style={[styles.inviteBtn, oliviaInvited && styles.invitedBtn]}
              onPress={() => setOliviaInvited((p) => !p)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.inviteBtnText,
                  oliviaInvited && styles.invitedBtnText,
                ]}
              >
                {oliviaInvited ? 'Invited' : 'Invite'}
              </Text>
            </TouchableOpacity>
          </View>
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
    paddingTop: 16,
    paddingBottom: 32,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  linkTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  linkUrl: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  copyBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F5C52',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 18,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
    padding: 0,
  },
  sectionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: 10,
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
  name: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  inviteBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 999,
  },
  invitedBtn: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inviteBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  invitedBtnText: {
    color: colors.textPrimary,
  },
});
