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
  Clapperboard,
  Contrast,
  Globe,
  LayoutGrid,
  Lock,
  Music,
  Plus,
  Users,
} from 'lucide-react-native';
import { colors } from '../../theme';
import CreateCollectionModal from '../../components/CreateCollectionModal';

interface MyCollectionsScreenProps {
  onBack?: () => void;
  onCreateCollection?: () => void;
  onOpenReels?: () => void;
  onOpenAudio?: () => void;
  onOpenCollection?: () => void;
  onToggleTheme?: () => void;
}

export default function MyCollectionsScreen({
  onBack,
  onCreateCollection,
  onOpenReels,
  onOpenAudio,
  onOpenCollection,
  onToggleTheme,
}: MyCollectionsScreenProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);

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
          <Text style={styles.headerTitle}>My Collections</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.plusBtn}
            onPress={() => setShowCreateModal(true)}
            activeOpacity={0.85}
            accessibilityLabel="Create collection"
          >
            <Plus color="#FFFFFF" size={18} strokeWidth={2.4} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Shortcut Row */}
        <View style={styles.shortcutRow}>
          <TouchableOpacity
            style={styles.shortcutCard}
            onPress={onOpenCollection}
            activeOpacity={0.8}
          >
            <LayoutGrid color={colors.primary} size={18} strokeWidth={1.9} />
            <Text style={styles.shortcutLabel}>All Saved</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shortcutCard}
            onPress={onOpenReels}
            activeOpacity={0.8}
          >
            <Clapperboard color="#1E8449" size={18} strokeWidth={1.9} />
            <Text style={styles.shortcutLabel}>Reels</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shortcutCard}
            onPress={onOpenAudio}
            activeOpacity={0.8}
          >
            <Music color="#0F766E" size={18} strokeWidth={1.9} />
            <Text style={styles.shortcutLabel}>Audio</Text>
          </TouchableOpacity>
        </View>

        {/* Collections 2-Column Grid */}
        <View style={styles.grid}>
          {/* Kyoto Trip 2x2 Collage */}
          <TouchableOpacity
            style={styles.card}
            onPress={onOpenCollection}
            activeOpacity={0.88}
          >
            <View style={styles.collage}>
              <Image
                source={require('../../../assets/feed_01.png')}
                style={styles.collageTile}
                resizeMode="cover"
              />
              <Image
                source={require('../../../assets/feed_02.png')}
                style={styles.collageTile}
                resizeMode="cover"
              />
              <Image
                source={require('../../../assets/onboarding_03.png')}
                style={styles.collageTile}
                resizeMode="cover"
              />
              <Image
                source={require('../../../assets/feed_01.png')}
                style={styles.collageTile}
                resizeMode="cover"
              />
            </View>
            <View style={styles.cardFooter}>
              <View style={styles.infoCol}>
                <Text style={styles.cardTitle}>Kyoto Trip</Text>
                <Text style={styles.cardMeta}>24 items</Text>
              </View>
              <Lock color={colors.textSecondary} size={14} strokeWidth={2} />
            </View>
          </TouchableOpacity>

          {/* Studio Inspo */}
          <TouchableOpacity
            style={styles.card}
            onPress={onOpenCollection}
            activeOpacity={0.88}
          >
            <Image
              source={require('../../../assets/feed_02.png')}
              style={styles.coverImage}
              resizeMode="cover"
            />
            <View style={styles.cardFooter}>
              <View style={styles.infoCol}>
                <Text style={styles.cardTitle}>Studio Inspo</Text>
                <Text style={styles.cardMeta}>16 items · Shared</Text>
              </View>
              <Users color="#0F766E" size={14} strokeWidth={2} />
            </View>
          </TouchableOpacity>

          {/* Coffee Spots */}
          <TouchableOpacity
            style={styles.card}
            onPress={onOpenCollection}
            activeOpacity={0.88}
          >
            <Image
              source={require('../../../assets/onboarding_03.png')}
              style={styles.coverImage}
              resizeMode="cover"
            />
            <View style={styles.cardFooter}>
              <View style={styles.infoCol}>
                <Text style={styles.cardTitle}>Coffee Spots</Text>
                <Text style={styles.cardMeta}>11 items</Text>
              </View>
              <Globe color={colors.textSecondary} size={14} strokeWidth={2} />
            </View>
          </TouchableOpacity>

          {/* Morning Runs */}
          <TouchableOpacity
            style={styles.card}
            onPress={onOpenCollection}
            activeOpacity={0.88}
          >
            <Image
              source={require('../../../assets/feed_01.png')}
              style={styles.coverImage}
              resizeMode="cover"
            />
            <View style={styles.cardFooter}>
              <View style={styles.infoCol}>
                <Text style={styles.cardTitle}>Morning Runs</Text>
                <Text style={styles.cardMeta}>8 items</Text>
              </View>
              <Lock color={colors.textSecondary} size={14} strokeWidth={2} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <CreateCollectionModal
        visible={showCreateModal}
        onCancel={() => setShowCreateModal(false)}
        onCreate={() => {
          setShowCreateModal(false);
          onCreateCollection?.();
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusBtn: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: colors.primary,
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
  shortcutRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  shortcutCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 6,
  },
  shortcutLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  card: {
    width: '48.3%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  collage: {
    width: '100%',
    height: 148,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  collageTile: {
    width: '50%',
    height: 74,
  },
  coverImage: {
    width: '100%',
    height: 148,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 10,
    minHeight: 54,
    gap: 6,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardMeta: {
    fontSize: 10.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
});
