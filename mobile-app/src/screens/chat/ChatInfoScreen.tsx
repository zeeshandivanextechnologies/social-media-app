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
  Ban,
  BellOff,
  Contrast,
  Flag,
  Palette,
  Phone,
  Search,
  Timer,
  User,
} from 'lucide-react-native';
import { colors } from '../../theme';
import BlockUserModal from '../../components/BlockUserModal';

interface ChatInfoScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onSeeAllMedia?: () => void;
  onBlock?: () => void;
  onReport?: () => void;
}

const THEMES = ['Warm Stone', 'Terracotta', 'Forest', 'Ocean'];
const DISAPPEARING_OPTIONS = ['Off', '24h', '7d'];

const SHARED_MEDIA = [
  require('../../../assets/feed_01.png'),
  require('../../../assets/feed_02.png'),
  require('../../../assets/onboarding_03.png'),
];

export default function ChatInfoScreen({
  onBack,
  onOpenProfile,
  onSeeAllMedia,
  onBlock,
  onReport,
}: ChatInfoScreenProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);
  const [disappearingIndex, setDisappearingIndex] = useState(0);

  const cycleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % THEMES.length);
  };

  const cycleDisappearing = () => {
    setDisappearingIndex((prev) => (prev + 1) % DISAPPEARING_OPTIONS.length);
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
          <Text style={styles.headerTitle}>Details</Text>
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
        {/* Profile Hero */}
        <View style={styles.hero}>
          <Image
            source={require('../../../assets/user_04.jpg')}
            style={styles.avatar}
          />
          <Text style={styles.name}>Sophia Wilson</Text>
          <Text style={styles.meta}>@sophia.studio · Active now</Text>
        </View>

        {/* 4 Quick Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionItem}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <View style={styles.actionCircle}>
              <User color={colors.textPrimary} size={20} strokeWidth={1.85} />
            </View>
            <Text style={styles.actionLabel}>Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} activeOpacity={0.75}>
            <View style={styles.actionCircle}>
              <Search color={colors.textPrimary} size={20} strokeWidth={1.85} />
            </View>
            <Text style={styles.actionLabel}>Search</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => setIsMuted((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View
              style={[
                styles.actionCircle,
                isMuted && styles.actionCircleActive,
              ]}
            >
              <BellOff
                color={isMuted ? colors.primary : colors.textPrimary}
                size={20}
                strokeWidth={1.85}
              />
            </View>
            <Text
              style={[
                styles.actionLabel,
                isMuted && styles.actionLabelActive,
              ]}
            >
              {isMuted ? 'Muted' : 'Mute'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} activeOpacity={0.75}>
            <View style={styles.actionCircle}>
              <Phone color={colors.textPrimary} size={20} strokeWidth={1.85} />
            </View>
            <Text style={styles.actionLabel}>Call</Text>
          </TouchableOpacity>
        </View>

        {/* Settings Card */}
        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.cardRow, styles.cardRowBorder]}
            onPress={cycleTheme}
            activeOpacity={0.75}
          >
            <View style={styles.cardRowLeft}>
              <Palette color={colors.textSecondary} size={18} strokeWidth={1.85} />
              <Text style={styles.cardRowTitle}>Chat Theme</Text>
            </View>
            <Text style={styles.themeValue}>{THEMES[themeIndex]}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardRow}
            onPress={cycleDisappearing}
            activeOpacity={0.75}
          >
            <View style={styles.cardRowLeft}>
              <Timer color={colors.textSecondary} size={18} strokeWidth={1.85} />
              <Text style={styles.cardRowTitle}>Disappearing Messages</Text>
            </View>
            <Text style={styles.valueMuted}>
              {DISAPPEARING_OPTIONS[disappearingIndex]}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Shared Media */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shared Media (24)</Text>
          <TouchableOpacity onPress={onSeeAllMedia} activeOpacity={0.7}>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.mediaGrid}>
          {SHARED_MEDIA.map((source, index) => (
            <TouchableOpacity
              key={index}
              style={styles.mediaItem}
              activeOpacity={0.85}
            >
              <Image
                source={source}
                style={styles.mediaImage}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Danger Actions Card */}
        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.cardRow, styles.cardRowBorder]}
            onPress={() => setShowBlockModal(true)}
            activeOpacity={0.75}
          >
            <View style={styles.cardRowLeft}>
              <Ban color={colors.primary} size={18} strokeWidth={1.85} />
              <Text style={styles.dangerText}>Block Sophia Wilson</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardRow}
            onPress={onReport}
            activeOpacity={0.75}
          >
            <View style={styles.cardRowLeft}>
              <Flag color={colors.primary} size={18} strokeWidth={1.85} />
              <Text style={styles.dangerText}>Report conversation</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BlockUserModal
        visible={showBlockModal}
        userName="Sophia Wilson"
        onCancel={() => setShowBlockModal(false)}
        onConfirm={() => {
          setShowBlockModal(false);
          onBlock?.();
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
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 28,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  name: {
    fontSize: 21,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  meta: {
    marginTop: 4,
    fontSize: 13,
    color: colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    marginBottom: 22,
  },
  actionItem: {
    alignItems: 'center',
    gap: 6,
    minWidth: 64,
  },
  actionCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCircleActive: {
    borderColor: colors.primary,
  },
  actionLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  actionLabelActive: {
    color: colors.primary,
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 15,
  },
  cardRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  cardRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cardRowTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  themeValue: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.primary,
  },
  valueMuted: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  mediaGrid: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 20,
  },
  mediaItem: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  dangerText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.primary,
  },
});
