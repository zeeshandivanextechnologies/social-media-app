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
  Camera,
  Contrast,
  KeyRound,
  Music,
  UserCircle,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface ConnectedAccountsScreenProps {
  onBack?: () => void;
}

export default function ConnectedAccountsScreen({
  onBack,
}: ConnectedAccountsScreenProps) {
  const [appleConnected, setAppleConnected] = useState(true);
  const [googleConnected, setGoogleConnected] = useState(false);
  const [spotifyConnected, setSpotifyConnected] = useState(false);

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
          <Text style={styles.headerTitle}>Connected Accounts</Text>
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
        {/* SIGN-IN & RECOVERY */}
        <Text style={styles.sectionLabel}>SIGN-IN & RECOVERY</Text>
        <View style={styles.groupCard}>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.iconCircle}>
              <KeyRound color={colors.textPrimary} size={18} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Apple ID</Text>
              <Text style={styles.rowSubtitle}>
                {appleConnected ? 'a***n@icloud.com' : 'Not connected'}
              </Text>
            </View>
            <TouchableOpacity
              style={appleConnected ? styles.outlineBtn : styles.primaryBtn}
              onPress={() => setAppleConnected((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text
                style={
                  appleConnected ? styles.outlineBtnText : styles.primaryBtnText
                }
              >
                {appleConnected ? 'Unlink' : 'Connect'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <View style={styles.iconCircle}>
              <UserCircle
                color={colors.textPrimary}
                size={19}
                strokeWidth={2}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Google</Text>
              <Text style={styles.rowSubtitle}>
                {googleConnected ? 'alex.morgan@gmail.com' : 'Not connected'}
              </Text>
            </View>
            <TouchableOpacity
              style={googleConnected ? styles.outlineBtn : styles.primaryBtn}
              onPress={() => setGoogleConnected((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text
                style={
                  googleConnected
                    ? styles.outlineBtnText
                    : styles.primaryBtnText
                }
              >
                {googleConnected ? 'Unlink' : 'Connect'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* CROSS-POSTING & APPS */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          CROSS-POSTING & APPS
        </Text>
        <View style={styles.groupCard}>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.tealCircle}>
              <Camera color="#0E4E47" size={18} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Lightroom Sync</Text>
              <Text style={styles.greenSub}>
                Connected · Auto-import drafts
              </Text>
            </View>
            <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.8}>
              <Text style={styles.outlineBtnText}>Manage</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <View style={styles.iconCircle}>
              <Music color={colors.textPrimary} size={18} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Spotify</Text>
              <Text style={styles.rowSubtitle}>
                {spotifyConnected
                  ? 'Connected · Sharing active'
                  : 'Share tracks to Stories & Notes'}
              </Text>
            </View>
            <TouchableOpacity
              style={spotifyConnected ? styles.outlineBtn : styles.primaryBtn}
              onPress={() => setSpotifyConnected((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text
                style={
                  spotifyConnected
                    ? styles.outlineBtnText
                    : styles.primaryBtnText
                }
              >
                {spotifyConnected ? 'Manage' : 'Connect'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* LINKED KANSO PROFILES */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          LINKED KANSO PROFILES
        </Text>
        <View style={styles.profileCard}>
          <Image
            source={require('../../../assets/user_01.jpg')}
            style={styles.avatar}
          />
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Alex Studio</Text>
            <Text style={styles.rowSubtitle}>@alex.studio · Portfolio</Text>
          </View>
          <View style={styles.linkedPill}>
            <Text style={styles.linkedText}>Linked</Text>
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
    paddingTop: 16,
    paddingBottom: 28,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  sectionGap: {
    marginTop: 22,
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
    paddingVertical: 14,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tealCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#9BF3E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  greenSub: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '600',
    color: '#1E7F34',
  },
  outlineBtn: {
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  outlineBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  primaryBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  linkedPill: {
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  linkedText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#14532D',
  },
});
