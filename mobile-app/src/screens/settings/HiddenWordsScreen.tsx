import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast, X } from 'lucide-react-native';
import { colors } from '../../theme';

const SENSITIVITY_OPTIONS = ['Less', 'Standard', 'More'] as const;

interface HiddenWordsScreenProps {
  onBack?: () => void;
}

export default function HiddenWordsScreen({ onBack }: HiddenWordsScreenProps) {
  const [sensitivity, setSensitivity] = useState<(typeof SENSITIVITY_OPTIONS)[number]>('Standard');
  const [hideComments, setHideComments] = useState(true);
  const [hideRequests, setHideRequests] = useState(true);
  const [wordInput, setWordInput] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [mutedWords, setMutedWords] = useState([
    'spoilers',
    'giveaway',
    'crypto_promo',
  ]);

  const handleAddWord = () => {
    const trimmed = wordInput.trim();
    if (!trimmed) return;
    if (!mutedWords.includes(trimmed)) {
      setMutedWords((prev) => [...prev, trimmed]);
    }
    setWordInput('');
  };

  const handleRemoveWord = (word: string) => {
    setMutedWords((prev) => prev.filter((item) => item !== word));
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
          <Text style={styles.headerTitle}>Hidden Words & Content</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        {/* SENSITIVE CONTENT IN EXPLORE */}
        <Text style={styles.sectionLabel}>SENSITIVE CONTENT IN EXPLORE</Text>
        <View style={styles.optionsRow}>
          {SENSITIVITY_OPTIONS.map((option) => {
            const isActive = sensitivity === option;
            return (
              <TouchableOpacity
                key={option}
                style={[styles.optionPill, isActive && styles.optionPillActive]}
                onPress={() => setSensitivity(option)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.optionText,
                    isActive && styles.optionTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* COMMENT & MESSAGE FILTERS */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          COMMENT & MESSAGE FILTERS
        </Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setHideComments((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Hide Offensive Comments</Text>
              <Text style={styles.rowSubtitle}>
                Automatically filter spam & abuse
              </Text>
            </View>
            <View
              style={[styles.checkbox, hideComments && styles.checkboxSelected]}
            >
              {hideComments && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setHideRequests((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Hide Message Requests</Text>
              <Text style={styles.rowSubtitle}>
                Move filtered DMs to Hidden folder
              </Text>
            </View>
            <View
              style={[styles.checkbox, hideRequests && styles.checkboxSelected]}
            >
              {hideRequests && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* CUSTOM MUTED WORDS */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          CUSTOM MUTED WORDS
        </Text>
        <View style={styles.inputRow}>
          <View
            style={[
              styles.inputBox,
              isInputFocused && styles.inputBoxFocused,
            ]}
          >
            <TextInput
              style={styles.input}
              placeholder="Add word or phrase..."
              placeholderTextColor="#8F7872"
              value={wordInput}
              onChangeText={setWordInput}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              onSubmitEditing={handleAddWord}
            />
          </View>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={handleAddWord}
            activeOpacity={0.85}
          >
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chipsWrap}>
          {mutedWords.map((word) => (
            <View key={word} style={styles.chip}>
              <Text style={styles.chipText}>{word}</Text>
              <TouchableOpacity
                onPress={() => handleRemoveWord(word)}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                activeOpacity={0.7}
              >
                <X color={colors.textPrimary} size={13} strokeWidth={2.2} />
              </TouchableOpacity>
            </View>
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
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 10,
  },
  sectionGap: {
    marginTop: 22,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  optionPill: {
    flex: 1,
    height: 40,
    borderRadius: 999,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionPillActive: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#F7E7E0',
  },
  optionText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  optionTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowInfo: {
    flex: 1,
    marginRight: 12,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  inputBox: {
    flex: 1,
    height: 44,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  addBtn: {
    height: 44,
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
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
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
