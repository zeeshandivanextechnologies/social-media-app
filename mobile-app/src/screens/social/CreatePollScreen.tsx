import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Contrast, Plus, X } from 'lucide-react-native';
import { colors } from '../../theme';

const DURATIONS = ['1 day', '3 days', '7 days', '14 days'] as const;

interface CreatePollScreenProps {
  onClose?: () => void;
  onPost?: () => void;
  onToggleTheme?: () => void;
}

export default function CreatePollScreen({
  onClose,
  onPost,
  onToggleTheme,
}: CreatePollScreenProps) {
  const [question, setQuestion] = useState(
    "Which neighborhood should we pick for next Saturday's photowalk?"
  );
  const [qFocused, setQFocused] = useState(false);
  const [options, setOptions] = useState([
    'Higashiyama & Yasaka',
    'Arashiyama Bamboo Trail',
    'Kamogawa Riverside',
  ]);
  const [multiChoice, setMultiChoice] = useState(false);
  const [durIndex, setDurIndex] = useState(1);

  const handleOptionChange = (index: number, text: string) => {
    setOptions((prev) => prev.map((opt, i) => (i === index ? text : opt)));
  };

  const handleAddOption = () => {
    setOptions((prev) => [...prev, '']);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onClose}
              activeOpacity={0.7}
              accessibilityLabel="Close"
            >
              <X color={colors.textPrimary} size={20} strokeWidth={2} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Create Poll</Text>
          </View>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Question */}
          <Text style={styles.label}>Poll Question</Text>
          <TextInput
            style={[
              styles.textArea,
              qFocused && styles.inputFocused,
            ]}
            value={question}
            onChangeText={setQuestion}
            placeholder="Ask a question..."
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
            onFocus={() => setQFocused(true)}
            onBlur={() => setQFocused(false)}
          />

          {/* Choices */}
          <Text style={styles.label}>Choices</Text>
          <View style={styles.choicesList}>
            {options.map((opt, idx) => (
              <TextInput
                key={idx}
                style={styles.choiceInput}
                value={opt}
                onChangeText={(text) => handleOptionChange(idx, text)}
                placeholder={`Option ${idx + 1}`}
                placeholderTextColor={colors.textSecondary}
              />
            ))}

            <TouchableOpacity
              style={styles.addOptionBtn}
              onPress={handleAddOption}
              activeOpacity={0.8}
            >
              <Plus color={colors.primary} size={15} strokeWidth={2.4} />
              <Text style={styles.addOptionText}>Add Option</Text>
            </TouchableOpacity>
          </View>

          {/* Settings Card */}
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.row}
              onPress={() => setMultiChoice((p) => !p)}
              activeOpacity={0.75}
            >
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Allow Multiple Choices</Text>
                <Text style={styles.rowSubtitle}>
                  Members can pick more than one
                </Text>
              </View>
              <View
                style={[
                  styles.checkbox,
                  multiChoice && styles.checkboxChecked,
                ]}
              >
                {multiChoice && (
                  <Check color="#FFFFFF" size={13} strokeWidth={3} />
                )}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              onPress={() =>
                setDurIndex((prev) => (prev + 1) % DURATIONS.length)
              }
              activeOpacity={0.75}
            >
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Poll Duration</Text>
                <Text style={styles.rowSubtitle}>Closes automatically</Text>
              </View>
              <View style={styles.durationPill}>
                <Text style={styles.durationText}>{DURATIONS[durIndex]}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.postBtn}
            onPress={onPost ?? onClose}
            activeOpacity={0.85}
          >
            <Text style={styles.postBtnText}>Post Poll</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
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
    paddingTop: 18,
    paddingBottom: 24,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
  },
  textArea: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 13.5,
    color: colors.textPrimary,
    lineHeight: 19,
    minHeight: 74,
    marginBottom: 18,
  },
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  choicesList: {
    gap: 8,
    marginBottom: 18,
  },
  choiceInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 11,
    fontSize: 13.5,
    color: colors.textPrimary,
  },
  addOptionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 999,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    paddingVertical: 11,
    marginTop: 2,
  },
  addOptionText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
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
    borderTopColor: colors.border,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  durationPill: {
    backgroundColor: colors.card,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  durationText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  postBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
