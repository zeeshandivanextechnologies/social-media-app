import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowLeft,
  Contrast,
  Mail,
  MessageSquareText,
  QrCode,
  Share,
  Users,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface ShareAppScreenProps {
  onBack?: () => void;
  onOpenQr?: () => void;
}

export default function ShareAppScreen({
  onBack,
  onOpenQr,
}: ShareAppScreenProps) {
  const [copied, setCopied] = useState(false);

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
          <Text style={styles.headerTitle}>Share Kanso</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroBanner}>
          <Users color="#0D5C54" size={26} />
          <Text style={styles.heroTitle}>Invite Friends to Kanso</Text>
          <Text style={styles.heroSubtitle}>
            Share your personal invite link so friends can join your communities
            and follow you right away.
          </Text>
        </View>

        <View style={styles.linkCard}>
          <View style={styles.linkInfo}>
            <Text style={styles.linkLabel}>Your Invite Link</Text>
            <Text style={styles.linkUrl} numberOfLines={1}>
              https://kanso.social/invite/alex94
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.copyBtn, copied && styles.copiedBtn]}
            activeOpacity={0.85}
            onPress={() => setCopied(true)}
          >
            <Text style={[styles.copyText, copied && styles.copiedText]}>
              {copied ? 'Copied' : 'Copy'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Share Via</Text>
          <View style={styles.shareRow}>
            <TouchableOpacity style={styles.shareCard} activeOpacity={0.75}>
              <MessageSquareText color={colors.primary} size={20} />
              <Text style={styles.shareLabel}>Messages</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.shareCard} activeOpacity={0.75}>
              <Mail color="#0D5C54" size={20} />
              <Text style={styles.shareLabel}>Email</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.shareCard}
              activeOpacity={0.75}
              onPress={onOpenQr}
            >
              <QrCode color="#1D4E89" size={20} />
              <Text style={styles.shareLabel}>QR Code</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.shareCard} activeOpacity={0.75}>
              <Share color={colors.textPrimary} size={20} />
              <Text style={styles.shareLabel}>More</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.shareBtn}
          activeOpacity={0.85}
          onPress={() => setCopied(true)}
        >
          <Text style={styles.shareBtnText}>Share Invite Link</Text>
        </TouchableOpacity>
      </View>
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
    gap: 12,
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 18,
    paddingBottom: 24,
  },
  heroBanner: {
    backgroundColor: '#98F5E1',
    borderRadius: radius.lg,
    padding: 20,
    alignItems: 'center',
    gap: 6,
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0D5C54',
    marginTop: 2,
  },
  heroSubtitle: {
    fontSize: 12,
    lineHeight: 17,
    color: '#0D5C54',
    textAlign: 'center',
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  linkInfo: {
    flex: 1,
    gap: 2,
  },
  linkLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  linkUrl: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  copyBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  copiedBtn: {
    backgroundColor: '#98F5E1',
  },
  copyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  copiedText: {
    color: '#0D5C54',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  shareRow: {
    flexDirection: 'row',
    gap: 8,
  },
  shareCard: {
    flex: 1,
    height: 68,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  shareLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  shareBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
