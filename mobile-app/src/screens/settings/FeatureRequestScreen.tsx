import React, { useState } from 'react';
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
import { ArrowLeft, Check, ChevronDown, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface FeatureRequestScreenProps {
  onBack?: () => void;
  onSubmit?: () => void;
}

const CATEGORIES = [
  'Communities & Events',
  'Feed & Discovery',
  'Reels & Video',
  'Direct Messages & Calls',
  'Creator Tools',
];

const TOP_REQUESTS = [
  {
    id: 'carousels',
    title: 'Collaborative photo carousels',
    meta: 'Planned \u00B7 1.4k votes',
  },
  {
    id: 'folders',
    title: 'Custom chat folder tabs',
    meta: 'In Review \u00B7 980 votes',
  },
];

export default function FeatureRequestScreen({
  onBack,
  onSubmit,
}: FeatureRequestScreenProps) {
  const [idea, setIdea] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [details, setDetails] = useState('');
  const [upvoted, setUpvoted] = useState<Record<string, boolean>>({
    carousels: true,
  });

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
          <Text style={styles.headerTitle}>Feature Request</Text>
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
        <View style={styles.field}>
          <Text style={styles.label}>Feature Idea</Text>
          <TextInput
            style={styles.input}
            value={idea}
            onChangeText={setIdea}
            placeholder="e.g., Schedule posts inside community drafts"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Category</Text>
          <TouchableOpacity
            style={styles.dropdown}
            activeOpacity={0.75}
            onPress={() => setMenuOpen((prev) => !prev)}
          >
            <Text style={styles.dropdownText}>{category}</Text>
            <ChevronDown color={colors.textSecondary} size={18} />
          </TouchableOpacity>

          {menuOpen && (
            <View style={styles.dropdownMenu}>
              {CATEGORIES.map((opt) => {
                const active = opt === category;
                return (
                  <TouchableOpacity
                    key={opt}
                    style={styles.menuItem}
                    activeOpacity={0.75}
                    onPress={() => {
                      setCategory(opt);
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

        <View style={styles.field}>
          <Text style={styles.label}>How would this help you?</Text>
          <TextInput
            style={styles.textArea}
            value={details}
            onChangeText={setDetails}
            placeholder="Describe the workflow or problem it solves..."
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Requested by Community</Text>
          <View style={styles.groupCard}>
            {TOP_REQUESTS.map((req, idx) => {
              const active = !!upvoted[req.id];
              return (
                <View
                  key={req.id}
                  style={[styles.reqRow, idx > 0 && styles.rowDivider]}
                >
                  <View style={styles.reqInfo}>
                    <Text style={styles.reqTitle}>{req.title}</Text>
                    <Text style={styles.reqMeta}>{req.meta}</Text>
                  </View>

                  <TouchableOpacity
                    style={[styles.upvoteBtn, active && styles.upvoteBtnActive]}
                    activeOpacity={0.8}
                    onPress={() =>
                      setUpvoted((prev) => ({
                        ...prev,
                        [req.id]: !prev[req.id],
                      }))
                    }
                  >
                    <Text
                      style={[
                        styles.upvoteText,
                        active && styles.upvoteTextActive,
                      ]}
                    >
                      {active ? 'Upvoted' : 'Upvote'}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.submitBtn}
          activeOpacity={0.85}
          onPress={onSubmit ?? onBack}
        >
          <Text style={styles.submitText}>Submit Request</Text>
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
  field: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  input: {
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    fontSize: 14,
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
  textArea: {
    height: 100,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 14,
    fontSize: 14,
    color: colors.textPrimary,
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
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 10,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  reqInfo: {
    flex: 1,
    gap: 2,
  },
  reqTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  reqMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  upvoteBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#F4EBE7',
  },
  upvoteBtnActive: {
    backgroundColor: '#98F5E1',
  },
  upvoteText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  upvoteTextActive: {
    color: '#0D5C54',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  submitBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
