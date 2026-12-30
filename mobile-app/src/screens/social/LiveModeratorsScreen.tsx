import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast, ShieldCheck } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface LiveModeratorsScreenProps {
  onBack?: () => void;
}

const INITIAL_MODS = [
  {
    id: 'sophia',
    name: 'Sophia Lin',
    meta: '@sophia.lin \u00B7 12 actions today',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: 'daniel',
    name: 'Daniel Cho',
    meta: '@danielcho \u00B7 4 actions today',
    avatar: require('../../../assets/user_03.jpg'),
  },
];

const RECENT_ACTIONS = [
  { id: 'a1', text: 'Sophia pinned a comment', time: '2m ago' },
  { id: 'a2', text: 'Daniel muted @spam_bot99', time: '7m ago' },
];

export default function LiveModeratorsScreen({
  onBack,
}: LiveModeratorsScreenProps) {
  const [query, setQuery] = useState('');
  const [mods, setMods] = useState(INITIAL_MODS);

  const handleRemove = (id: string) => {
    setMods((prev) => prev.filter((m) => m.id !== id));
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
          <Text style={styles.headerTitle}>Live Moderators</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.infoBanner}>
          <ShieldCheck color="#1D4E89" size={18} />
          <Text style={styles.infoText}>
            Moderators can pin comments, mute disruptive viewers, and manage
            guest requests during your stream.
          </Text>
        </View>

        <View style={styles.addRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search followers to add as mod..."
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
          <TouchableOpacity style={styles.addBtn} activeOpacity={0.85}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Moderators</Text>
            <Text style={styles.countText}>{mods.length} / 5</Text>
          </View>

          <View style={styles.list}>
            {mods.map((mod) => (
              <View key={mod.id} style={styles.modCard}>
                <Image source={mod.avatar} style={styles.avatar} />
                <View style={styles.modInfo}>
                  <Text style={styles.modName}>{mod.name}</Text>
                  <Text style={styles.modMeta}>{mod.meta}</Text>
                </View>

                <TouchableOpacity
                  style={styles.removeBtn}
                  activeOpacity={0.75}
                  onPress={() => handleRemove(mod.id)}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.recentCard}>
          <Text style={styles.recentTitle}>Recent Mod Actions</Text>
          <View style={styles.recentList}>
            {RECENT_ACTIONS.map((item) => (
              <View key={item.id} style={styles.recentRow}>
                <Text style={styles.recentText}>{item.text}</Text>
                <Text style={styles.recentTime}>{item.time}</Text>
              </View>
            ))}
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
    gap: 16,
    paddingBottom: 32,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#E1F0FF',
    borderRadius: radius.lg,
    padding: 14,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: '#1D4E89',
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    fontSize: 14,
    color: colors.textPrimary,
  },
  addBtn: {
    height: 44,
    paddingHorizontal: 20,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  countText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  list: {
    gap: 10,
  },
  modCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  modInfo: {
    flex: 1,
    gap: 2,
  },
  modName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  modMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  removeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#FDE2E1',
  },
  removeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  recentCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  recentTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  recentList: {
    gap: 8,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  recentText: {
    flex: 1,
    fontSize: 13,
    color: colors.textSecondary,
  },
  recentTime: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
});
