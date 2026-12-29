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
import {
  Check,
  ChevronDown,
  ChevronUp,
  Contrast,
  ImagePlus,
  X,
} from 'lucide-react-native';
import { colors } from '../../theme';

const CATEGORIES = [
  'Design & Architecture',
  'Photography',
  'Coffee & Food',
  'Wellness & Running',
  'Travel & Culture',
] as const;

type PrivacyType = 'public' | 'private';

interface CreateCommunityScreenProps {
  onClose?: () => void;
  onCreate?: () => void;
  onToggleTheme?: () => void;
}

export default function CreateCommunityScreen({
  onClose,
  onCreate,
  onToggleTheme,
}: CreateCommunityScreenProps) {
  const [name, setName] = useState('');
  const [nameFocused, setNameFocused] = useState(false);
  const [catIndex, setCatIndex] = useState(0);
  const [catOpen, setCatOpen] = useState(false);
  const [desc, setDesc] = useState('');
  const [descFocused, setDescFocused] = useState(false);
  const [privacy, setPrivacy] = useState<PrivacyType>('public');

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
            <Text style={styles.headerTitle}>Create Community</Text>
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
          {/* Upload Cover Banner */}
          <TouchableOpacity style={styles.uploadBox} activeOpacity={0.8}>
            <ImagePlus color={colors.primary} size={26} strokeWidth={1.8} />
            <Text style={styles.uploadTitle}>Upload Cover Banner</Text>
            <Text style={styles.uploadMeta}>1200 × 480 recommended</Text>
          </TouchableOpacity>

          {/* Community Name */}
          <Text style={styles.label}>Community Name</Text>
          <TextInput
            style={[styles.input, nameFocused && styles.inputFocused]}
            value={name}
            onChangeText={setName}
            placeholder="e.g., Kyoto Analog Collective"
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
          />

          {/* Category Dropdown */}
          <Text style={styles.label}>Category</Text>
          <View style={styles.selectWrap}>
            <TouchableOpacity
              style={[styles.dropdown, catOpen && styles.inputFocused]}
              onPress={() => setCatOpen((prev) => !prev)}
              activeOpacity={0.75}
            >
              <Text style={styles.dropdownText}>{CATEGORIES[catIndex]}</Text>
              {catOpen ? (
                <ChevronUp color={colors.primary} size={18} />
              ) : (
                <ChevronDown color={colors.textSecondary} size={18} />
              )}
            </TouchableOpacity>

            {catOpen && (
              <View style={styles.dropdownMenu}>
                {CATEGORIES.map((option, idx) => {
                  const isSelected = catIndex === idx;
                  return (
                    <TouchableOpacity
                      key={option}
                      style={[
                        styles.dropdownOption,
                        idx > 0 && styles.dropdownOptionDivider,
                        isSelected && styles.dropdownOptionSelected,
                      ]}
                      onPress={() => {
                        setCatIndex(idx);
                        setCatOpen(false);
                      }}
                      activeOpacity={0.75}
                    >
                      <Text
                        style={[
                          styles.dropdownOptionText,
                          isSelected && styles.dropdownOptionTextSelected,
                        ]}
                      >
                        {option}
                      </Text>
                      {isSelected && (
                        <Check
                          color={colors.primary}
                          size={16}
                          strokeWidth={2.5}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>

          {/* Description */}
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              descFocused && styles.inputFocused,
            ]}
            value={desc}
            onChangeText={setDesc}
            placeholder="What is this community about?"
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
            onFocus={() => setDescFocused(true)}
            onBlur={() => setDescFocused(false)}
          />

          {/* Privacy & Membership */}
          <Text style={styles.label}>Privacy &amp; Membership</Text>
          <View style={styles.radioList}>
            <TouchableOpacity
              style={[
                styles.radioCard,
                privacy === 'public' && styles.radioCardSelected,
              ]}
              onPress={() => setPrivacy('public')}
              activeOpacity={0.75}
            >
              <View
                style={[
                  styles.radioOuter,
                  privacy === 'public' && styles.radioOuterSelected,
                ]}
              >
                {privacy === 'public' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.radioText}>
                <Text style={styles.radioTitle}>Public</Text>
                <Text style={styles.radioSubtitle}>
                  Anyone can view posts and join immediately.
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.radioCard,
                privacy === 'private' && styles.radioCardSelected,
              ]}
              onPress={() => setPrivacy('private')}
              activeOpacity={0.75}
            >
              <View
                style={[
                  styles.radioOuter,
                  privacy === 'private' && styles.radioOuterSelected,
                ]}
              >
                {privacy === 'private' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.radioText}>
                <Text style={styles.radioTitle}>
                  Private (Approval Required)
                </Text>
                <Text style={styles.radioSubtitle}>
                  Admins review join requests before members can post.
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.createBtn}
            onPress={onCreate ?? onClose}
            activeOpacity={0.85}
          >
            <Text style={styles.createBtnText}>Create Community</Text>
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
  uploadBox: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    paddingVertical: 26,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 20,
  },
  uploadTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 2,
  },
  uploadMeta: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 13.5,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  textArea: {
    minHeight: 82,
  },
  selectWrap: {
    marginBottom: 16,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  dropdownText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  dropdownMenu: {
    marginTop: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  dropdownOptionDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  dropdownOptionSelected: {
    backgroundColor: '#FCEEE8',
  },
  dropdownOptionText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  dropdownOptionTextSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
  radioList: {
    gap: 10,
  },
  radioCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  radioCardSelected: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  radioInner: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
  },
  radioText: {
    flex: 1,
  },
  radioTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  radioSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  createBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
