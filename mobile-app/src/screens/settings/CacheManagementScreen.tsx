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
  Brush,
  Check,
  ChevronDown,
  Contrast,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface CacheManagementScreenProps {
  onBack?: () => void;
}

const LIMITS = ['500 MB', '1 GB (Recommended)', '2 GB', 'Unlimited'];

const INITIAL_CACHE = [
  { id: 'feed', title: 'Feed & Explore Thumbnails', sizeMb: 284 },
  { id: 'reels', title: 'Reels Video Buffer', sizeMb: 240 },
  { id: 'stickers', title: 'Sticker & Effect Packs', sizeMb: 80 },
];

export default function CacheManagementScreen({
  onBack,
}: CacheManagementScreenProps) {
  const [items, setItems] = useState(INITIAL_CACHE);
  const [limit, setLimit] = useState(LIMITS[1]);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalMb = items.reduce((sum, item) => sum + item.sizeMb, 0);

  const clearOne = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, sizeMb: 0 } : item)),
    );
  };

  const clearAll = () => {
    setItems((prev) => prev.map((item) => ({ ...item, sizeMb: 0 })));
  };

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
          <Text style={styles.headerTitle}>Cache Management</Text>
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
        <View style={styles.totalCard}>
          <View style={styles.totalInfo}>
            <Text style={styles.totalLabel}>Total Cached Data</Text>
            <Text style={styles.totalValue}>{totalMb} MB</Text>
            <Text style={styles.totalSubtitle}>
              Clearing cache will not delete posts or chats.
            </Text>
          </View>
          <Brush color={colors.primary} size={24} />
        </View>

        <View style={styles.groupCard}>
          {items.map((item, idx) => (
            <View
              key={item.id}
              style={[styles.row, idx > 0 && styles.rowDivider]}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowSubtitle}>{item.sizeMb} MB</Text>
              </View>

              <TouchableOpacity
                style={styles.clearOneBtn}
                activeOpacity={0.75}
                onPress={() => clearOne(item.id)}
              >
                <Text style={styles.clearOneText}>
                  {item.sizeMb === 0 ? 'Cleared' : 'Clear'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Maximum Cache Limit</Text>
          <TouchableOpacity
            style={styles.dropdown}
            activeOpacity={0.75}
            onPress={() => setMenuOpen((prev) => !prev)}
          >
            <Text style={styles.dropdownText}>{limit}</Text>
            <ChevronDown color={colors.textSecondary} size={18} />
          </TouchableOpacity>

          {menuOpen && (
            <View style={styles.dropdownMenu}>
              {LIMITS.map((opt) => {
                const active = opt === limit;
                return (
                  <TouchableOpacity
                    key={opt}
                    style={styles.menuItem}
                    activeOpacity={0.75}
                    onPress={() => {
                      setLimit(opt);
                      setMenuOpen(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.menuItemText,
                        active && styles.menuItemTextActive,
                      ]}
                    >
                      {opt}
                    </Text>
                    {active && <Check color={colors.primary} size={16} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.clearAllBtn}
          activeOpacity={0.85}
          onPress={clearAll}
        >
          <Text style={styles.clearAllText}>
            {totalMb === 0
              ? 'All Cache Cleared'
              : `Clear All Cache (${totalMb} MB)`}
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
  totalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  totalInfo: {
    flex: 1,
    gap: 2,
  },
  totalLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  totalSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  rowInfo: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  clearOneBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F4EBE7',
  },
  clearOneText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  dropdown: {
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  dropdownMenu: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F4EBE7',
  },
  menuItemText: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  menuItemTextActive: {
    fontWeight: '700',
    color: colors.primary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  clearAllBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearAllText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
