import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast, Search } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface AppLanguageScreenProps {
  onBack?: () => void;
  onSave?: (code: string) => void;
}

const SUGGESTED = [
  { code: 'en', title: 'English (United States)', subtitle: 'Device Default' },
  { code: 'hi', title: '\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)', subtitle: 'Hindi' },
];

const ALL_LANGUAGES = [
  { code: 'ja', title: '\u65E5\u672C\u8A9E (Japanese)', subtitle: 'Japanese' },
  { code: 'es', title: 'Espa\u00F1ol (Spanish)', subtitle: 'Spanish' },
  { code: 'fr', title: 'Fran\u00E7ais (French)', subtitle: 'French' },
  { code: 'de', title: 'Deutsch (German)', subtitle: 'German' },
];

export default function AppLanguageScreen({
  onBack,
  onSave,
}: AppLanguageScreenProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('en');

  const filterList = (list: typeof SUGGESTED) => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q),
    );
  };

  const suggestedFiltered = useMemo(() => filterList(SUGGESTED), [query]);
  const allFiltered = useMemo(() => filterList(ALL_LANGUAGES), [query]);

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
          <Text style={styles.headerTitle}>App Language</Text>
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
        <View style={styles.searchBox}>
          <Search color={colors.textSecondary} size={18} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search languages..."
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        {suggestedFiltered.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Suggested</Text>
            <View style={styles.groupCard}>
              {suggestedFiltered.map((lang, idx) => {
                const isSelected = selected === lang.code;
                return (
                  <TouchableOpacity
                    key={lang.code}
                    style={[styles.row, idx > 0 && styles.rowDivider]}
                    activeOpacity={0.75}
                    onPress={() => setSelected(lang.code)}
                  >
                    <View style={styles.rowInfo}>
                      <Text style={styles.rowTitle}>{lang.title}</Text>
                      <Text style={styles.rowSubtitle}>{lang.subtitle}</Text>
                    </View>
                    <View
                      style={[
                        styles.radioOuter,
                        isSelected && styles.radioOuterSelected,
                      ]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {allFiltered.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Languages</Text>
            <View style={styles.groupCard}>
              {allFiltered.map((lang, idx) => {
                const isSelected = selected === lang.code;
                return (
                  <TouchableOpacity
                    key={lang.code}
                    style={[styles.row, idx > 0 && styles.rowDivider]}
                    activeOpacity={0.75}
                    onPress={() => setSelected(lang.code)}
                  >
                    <View style={styles.rowInfo}>
                      <Text style={styles.rowTitle}>{lang.title}</Text>
                      <Text style={styles.rowSubtitle}>{lang.subtitle}</Text>
                    </View>
                    <View
                      style={[
                        styles.radioOuter,
                        isSelected && styles.radioOuterSelected,
                      ]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveBtn}
          activeOpacity={0.85}
          onPress={() => (onSave ? onSave(selected) : onBack?.())}
        >
          <Text style={styles.saveText}>Save Language</Text>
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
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
    paddingVertical: 14,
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
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    borderWidth: 5,
    backgroundColor: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  saveBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
