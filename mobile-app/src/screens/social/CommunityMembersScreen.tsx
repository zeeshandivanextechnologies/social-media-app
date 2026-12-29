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
import { ArrowLeft, Contrast, Search } from 'lucide-react-native';
import { colors } from '../../theme';

interface CommunityMembersScreenProps {
  onBack?: () => void;
  onMessage?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunityMembersScreen({
  onBack,
  onMessage,
  onOpenProfile,
  onToggleTheme,
}: CommunityMembersScreenProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [alexFollowing, setAlexFollowing] = useState(false);
  const [oliviaFollowing, setOliviaFollowing] = useState(true);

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
          <Text style={styles.headerTitle}>Members (14.2k)</Text>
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
            placeholder="Search members..."
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        {/* Admins & Moderators */}
        <Text style={styles.sectionLabel}>Admins &amp; Moderators</Text>
        <View style={styles.list}>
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
                <View style={styles.adminBadge}>
                  <Text style={styles.adminText}>Admin</Text>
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

          <TouchableOpacity
            style={styles.card}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../../assets/user_03.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>Daniel Vance</Text>
                <View style={styles.modBadge}>
                  <Text style={styles.modText}>Mod</Text>
                </View>
              </View>
              <Text style={styles.meta}>@dvance</Text>
            </View>
            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={onMessage}
              activeOpacity={0.8}
            >
              <Text style={styles.outlineBtnText}>Message</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>

        {/* Recent Members */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          Recent Members
        </Text>
        <View style={styles.list}>
          <TouchableOpacity
            style={styles.card}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <Text style={styles.name}>Alex Rivera</Text>
              <Text style={styles.meta}>Joined 3 days ago</Text>
            </View>
            <TouchableOpacity
              style={[
                styles.outlineBtn,
                !alexFollowing && styles.primaryBtn,
              ]}
              onPress={() => setAlexFollowing((p) => !p)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.outlineBtnText,
                  !alexFollowing && styles.primaryBtnText,
                ]}
              >
                {alexFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../../assets/user_02.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.infoCol}>
              <Text style={styles.name}>Olivia Park</Text>
              <Text style={styles.meta}>Joined 1 week ago</Text>
            </View>
            <TouchableOpacity
              style={[
                styles.outlineBtn,
                !oliviaFollowing && styles.primaryBtn,
              ]}
              onPress={() => setOliviaFollowing((p) => !p)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.outlineBtnText,
                  !oliviaFollowing && styles.primaryBtnText,
                ]}
              >
                {oliviaFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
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
  sectionSpacing: {
    marginTop: 20,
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
  adminBadge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: 999,
  },
  adminText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0369A1',
  },
  modBadge: {
    backgroundColor: '#9BF0E1',
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: 999,
  },
  modText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0F5C52',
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
