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
import { ArrowLeft, Check, Contrast, Trash2 } from 'lucide-react-native';
import { colors } from '../../theme';

interface DeletedItem {
  id: string;
  label: string;
  image: any;
}

const INITIAL_ITEMS: DeletedItem[] = [
  { id: '1', label: '28d left', image: require('../../../assets/feed_01.png') },
  { id: '2', label: '14d left', image: require('../../../assets/feed_02.png') },
  { id: '3', label: '5d left', image: require('../../../assets/onboarding_03.png') },
];

interface RecentlyDeletedScreenProps {
  onBack?: () => void;
}

export default function RecentlyDeletedScreen({
  onBack,
}: RecentlyDeletedScreenProps) {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selectedIds, setSelectedIds] = useState<string[]>(['1']);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAction = () => {
    if (selectedIds.length === 0) return;
    setItems((prev) => prev.filter((item) => !selectedIds.includes(item.id)));
    setSelectedIds([]);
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
          <Text style={styles.headerTitle}>Recently Deleted</Text>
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
        {/* Amber Info Banner */}
        <View style={styles.infoBanner}>
          <Trash2
            color="#6D350A"
            size={18}
            strokeWidth={2}
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>
            Deleted posts stay here for 30 days before they are permanently
            removed. Select a post to restore or delete it now.
          </Text>
        </View>

        {/* 3-Column Selectable Grid */}
        <View style={styles.grid}>
          {items.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.gridItem, isSelected && styles.gridItemSelected]}
                onPress={() => toggleSelect(item.id)}
                activeOpacity={0.85}
              >
                <Image
                  source={item.image}
                  style={styles.gridImage}
                  resizeMode="cover"
                />
                {isSelected && (
                  <View style={styles.checkBadge}>
                    <Check color="#FFFFFF" size={13} strokeWidth={2.75} />
                  </View>
                )}
                <View style={styles.daysBadge}>
                  <Text style={styles.daysText}>{item.label}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.deleteBtn,
            selectedIds.length === 0 && styles.disabledBtn,
          ]}
          onPress={handleAction}
          disabled={selectedIds.length === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.deleteText}>Delete Now</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.restoreBtn,
            selectedIds.length === 0 && styles.disabledBtn,
          ]}
          onPress={handleAction}
          disabled={selectedIds.length === 0}
          activeOpacity={0.85}
        >
          <Text style={styles.restoreText}>
            Restore ({selectedIds.length})
          </Text>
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
    paddingTop: 14,
    paddingBottom: 24,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#FBF4C8',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 16,
  },
  infoIcon: {
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: '#6D350A',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  gridItem: {
    width: '32.3%',
    aspectRatio: 1,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#EAE1DC',
  },
  gridItemSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daysBadge: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  daysText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  deleteBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#FBE2DE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#B91C1C',
  },
  restoreBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restoreText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  disabledBtn: {
    opacity: 0.45,
  },
});
