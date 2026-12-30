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
import { ArrowLeft, Check, Contrast, X } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface LiveModerationSettingsScreenProps {
  onBack?: () => void;
  onSave?: () => void;
}

const INTERVALS = ['Off', '5s', '15s', '30s'] as const;

export default function LiveModerationSettingsScreen({
  onBack,
  onSave,
}: LiveModerationSettingsScreenProps) {
  const [interval, setInterval] = useState<(typeof INTERVALS)[number]>('5s');
  const [autoHide, setAutoHide] = useState(true);
  const [blockLinks, setBlockLinks] = useState(true);
  const [subsOnly, setSubsOnly] = useState(false);
  const [word, setWord] = useState('');
  const [keywords, setKeywords] = useState([
    'promo',
    'crypto',
    'free followers',
  ]);

  const addKeyword = () => {
    const trimmed = word.trim();
    if (!trimmed || keywords.includes(trimmed)) return;
    setKeywords((prev) => [...prev, trimmed]);
    setWord('');
  };

  const removeKeyword = (target: string) => {
    setKeywords((prev) => prev.filter((k) => k !== target));
  };

  const rules = [
    {
      id: 'autohide',
      title: 'Auto-Hide Offensive Comments',
      subtitle: 'Hold flagged messages for mod review',
      checked: autoHide,
      toggle: () => setAutoHide((p) => !p),
    },
    {
      id: 'links',
      title: 'Block External Links',
      subtitle: 'Prevent URLs from viewers in chat',
      checked: blockLinks,
      toggle: () => setBlockLinks((p) => !p),
    },
    {
      id: 'subs',
      title: 'Subscribers-Only Chat',
      subtitle: 'Only paid subscribers can comment',
      checked: subsOnly,
      toggle: () => setSubsOnly((p) => !p),
    },
  ];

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
          <Text style={styles.headerTitle}>Moderation Settings</Text>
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
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Slow Mode Interval</Text>
          <Text style={styles.cardSubtitle}>
            Limit how often viewers can send messages in live chat.
          </Text>
          <View style={styles.segmentsRow}>
            {INTERVALS.map((item) => {
              const active = interval === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.segmentBtn,
                    active && styles.segmentBtnActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setInterval(item)}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      active && styles.segmentTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Chat Safety Rules</Text>
          <View style={styles.rulesList}>
            {rules.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.ruleRow}
                activeOpacity={0.75}
                onPress={item.toggle}
              >
                <View style={styles.ruleInfo}>
                  <Text style={styles.ruleTitle}>{item.title}</Text>
                  <Text style={styles.ruleSubtitle}>{item.subtitle}</Text>
                </View>

                <View
                  style={[
                    styles.checkbox,
                    item.checked && styles.checkboxChecked,
                  ]}
                >
                  {item.checked && (
                    <Check color="#FFFFFF" size={14} strokeWidth={3} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Blocked Keywords</Text>
          <View style={styles.addRow}>
            <TextInput
              style={styles.keywordInput}
              placeholder="Add word or phrase..."
              placeholderTextColor={colors.textSecondary}
              value={word}
              onChangeText={setWord}
              onSubmitEditing={addKeyword}
            />
            <TouchableOpacity
              style={styles.addBtn}
              activeOpacity={0.8}
              onPress={addKeyword}
            >
              <Text style={styles.addBtnText}>Add</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.chipsWrap}>
            {keywords.map((kw) => (
              <TouchableOpacity
                key={kw}
                style={styles.chip}
                activeOpacity={0.75}
                onPress={() => removeKeyword(kw)}
              >
                <Text style={styles.chipText}>{kw}</Text>
                <X color={colors.textSecondary} size={13} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveBtn}
          activeOpacity={0.85}
          onPress={onSave ?? onBack}
        >
          <Text style={styles.saveBtnText}>Save Moderation Rules</Text>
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
    gap: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: -6,
  },
  segmentsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  segmentBtn: {
    flex: 1,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#98F5E1',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  segmentTextActive: {
    color: '#0D5C54',
    fontWeight: '700',
  },
  rulesList: {
    gap: 14,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  ruleInfo: {
    flex: 1,
    gap: 2,
  },
  ruleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  ruleSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  keywordInput: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    fontSize: 13,
    color: colors.textPrimary,
  },
  addBtn: {
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#98F5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0D5C54',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F4EBE7',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  saveBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
