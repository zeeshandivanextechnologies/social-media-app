import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Info } from 'lucide-react-native';
import { colors } from '../../theme';

const DRAFTS = [
  {
    id: '1',
    title: 'Morning Run',
    time: '2h ago',
    duration: '0:24',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: '2',
    title: 'Kyoto Walk',
    time: 'Yesterday',
    duration: '0:15',
    image: require('../../../assets/feed_02.png'),
  },
  {
    id: '3',
    title: 'Pour Over',
    time: 'Dec 22',
    duration: '0:38',
    image: require('../../../assets/onboarding_03.png'),
  },
  {
    id: '4',
    title: 'Studio Tour',
    time: 'Dec 18',
    duration: '0:12',
    image: require('../../../assets/feed_01.png'),
  },
];

interface ReelDraftsScreenProps {
  onBack?: () => void;
  onOpenDraft?: () => void;
}

export default function ReelDraftsScreen({
  onBack,
  onOpenDraft,
}: ReelDraftsScreenProps) {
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
          <Text style={styles.headerTitle}>Reel Drafts</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.selectText}>Select</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Info
            color="#1D639A"
            size={17}
            strokeWidth={2}
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>
            Drafts are stored locally on this device. Uninstalling Kanso will
            remove unsaved drafts.
          </Text>
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>SAVED DRAFTS</Text>
          <Text style={styles.countText}>{DRAFTS.length} drafts</Text>
        </View>

        {/* 3-Column Portrait Grid */}
        <View style={styles.grid}>
          {DRAFTS.map((draft) => (
            <TouchableOpacity
              key={draft.id}
              style={styles.gridItem}
              onPress={onOpenDraft}
              activeOpacity={0.85}
            >
              <Image
                source={draft.image}
                style={styles.gridImage}
                resizeMode="cover"
              />
              <View style={styles.durationBadge}>
                <Text style={styles.durationText}>{draft.duration}</Text>
              </View>
              <View style={styles.bottomOverlay}>
                <Text style={styles.draftTitle} numberOfLines={1}>
                  {draft.title}
                </Text>
                <Text style={styles.draftTime} numberOfLines={1}>
                  {draft.time}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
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
  headerRight: {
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
  selectText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.primary,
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
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#E8F4FD',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 16,
  },
  infoIcon: {
    marginTop: 1,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: '#1D4E73',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  countText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  gridItem: {
    width: '32%',
    aspectRatio: 0.65,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#EAE1DC',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  durationBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(26, 21, 18, 0.78)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  durationText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(26, 21, 18, 0.72)',
    paddingHorizontal: 7,
    paddingVertical: 6,
  },
  draftTitle: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  draftTime: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 1,
  },
});
