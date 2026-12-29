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
  Contrast,
  Lock,
  MoreHorizontal,
} from 'lucide-react-native';
import { colors } from '../../theme';
import MoveToCollectionModal from '../../components/MoveToCollectionModal';
import RemoveSavedItemModal from '../../components/RemoveSavedItemModal';

type TabKey = 'all' | 'posts' | 'reels';

const GRID_IMAGES = [
  require('../../../assets/feed_01.png'),
  require('../../../assets/onboarding_03.png'),
  require('../../../assets/feed_02.png'),
  require('../../../assets/feed_01.png'),
  require('../../../assets/feed_02.png'),
  require('../../../assets/feed_01.png'),
  require('../../../assets/onboarding_03.png'),
  require('../../../assets/feed_02.png'),
  require('../../../assets/feed_01.png'),
];

interface CollectionDetailScreenProps {
  title?: string;
  onBack?: () => void;
  onEdit?: () => void;
  onAdd?: () => void;
  onOpenPost?: () => void;
  onToggleTheme?: () => void;
}

export default function CollectionDetailScreen({
  title = 'Kyoto Trip',
  onBack,
  onEdit,
  onAdd,
  onOpenPost,
  onToggleTheme,
}: CollectionDetailScreenProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [showMoveModal, setShowMoveModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);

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
          <Text style={styles.headerTitle}>{title}</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onEdit}
            activeOpacity={0.7}
            accessibilityLabel="Edit collection"
          >
            <MoreHorizontal
              color={colors.textPrimary}
              size={20}
              strokeWidth={1.9}
            />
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
        {/* Private Collection Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.lockBox}>
            <Lock color={colors.textPrimary} size={18} strokeWidth={1.9} />
          </View>
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Private Collection · 24 items</Text>
            <Text style={styles.infoSubtitle}>
              Posts, Reels &amp; Places saved
            </Text>
          </View>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => setShowMoveModal(true)}
            activeOpacity={0.85}
          >
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Filter Chips */}
        <View style={styles.chipsRow}>
          {[
            { id: 'all' as TabKey, label: 'All (24)' },
            { id: 'posts' as TabKey, label: 'Posts' },
            { id: 'reels' as TabKey, label: 'Reels' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setActiveTab(tab.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 3-Column Photo Grid */}
        <View style={styles.grid}>
          {GRID_IMAGES.map((img, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.gridItem}
              onPress={onOpenPost}
              onLongPress={() => setShowRemoveModal(true)}
              activeOpacity={0.85}
            >
              <Image
                source={img}
                style={styles.gridImage}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <MoveToCollectionModal
        visible={showMoveModal}
        onCancel={() => setShowMoveModal(false)}
        onConfirm={() => {
          setShowMoveModal(false);
          onAdd?.();
        }}
      />

      <RemoveSavedItemModal
        visible={showRemoveModal}
        collectionName={title}
        onCancel={() => setShowRemoveModal(false)}
        onConfirm={() => setShowRemoveModal(false)}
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
    gap: 6,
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
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 16,
  },
  lockBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#9BF0E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    flex: 1,
    minWidth: 0,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  infoSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  addBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  addBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: '#9BF0E1',
    borderColor: '#9BF0E1',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chipTextActive: {
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  gridItem: {
    width: '32.4%',
    aspectRatio: 1,
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
});
