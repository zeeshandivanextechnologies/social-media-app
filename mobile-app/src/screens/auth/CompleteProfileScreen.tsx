import React, { useState } from 'react';
import {
  Image,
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
import { ArrowLeft, Camera } from 'lucide-react-native';
import { colors, radius, shadows, spacing, typography } from '../../theme';

interface CompleteProfileScreenProps {
  onBack?: () => void;
  onSkip?: () => void;
  onSave?: (data: { bio: string; website: string }) => void;
  onPickPhoto?: () => void;
}

export default function CompleteProfileScreen({
  onBack,
  onSkip,
  onSave,
  onPickPhoto,
}: CompleteProfileScreenProps) {
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [focusedField, setFocusedField] = useState<'bio' | 'website' | null>(
    null
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header: Back + Step 2 of 5 + Skip */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>

          <Text style={styles.stepText}>Step 2 of 5</Text>

          <TouchableOpacity
            style={styles.skipButton}
            onPress={onSkip ?? (() => onSave?.({ bio, website }))}
            activeOpacity={0.7}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Heading */}
          <View style={styles.headingGroup}>
            <Text style={styles.title}>Complete your profile</Text>
            <Text style={styles.subtitle}>
              Add a photo and short bio so people recognize you.
            </Text>
          </View>

          {/* Editable Avatar Row */}
          <View style={styles.avatarRow}>
            <TouchableOpacity
              style={styles.avatarWrapper}
              onPress={onPickPhoto}
              activeOpacity={0.8}
              accessibilityLabel="Upload profile picture"
            >
              <View style={styles.avatarCircle}>
                <Image
                  source={require('../../../assets/user_01.jpg')}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              </View>
              <View style={styles.cameraBadge}>
                <Camera color={colors.buttonText} size={14} strokeWidth={2} />
              </View>
            </TouchableOpacity>

            <View style={styles.avatarMeta}>
              <Text style={styles.avatarTitle}>Profile photo</Text>
              <Text style={styles.avatarHint}>JPG or PNG, up to 10 MB</Text>
            </View>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Bio</Text>
              <View
                style={[
                  styles.inputBox,
                  styles.textAreaBox,
                  focusedField === 'bio' && styles.inputBoxFocused,
                ]}
              >
                <TextInput
                  style={styles.textArea}
                  placeholder={
                    'Architect & ceramicist in Copenhagen.\nExploring light, stone, and slow mornings.'
                  }
                  placeholderTextColor="#6B7280"
                  value={bio}
                  onChangeText={setBio}
                  multiline
                  textAlignVertical="top"
                  onFocus={() => setFocusedField('bio')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Website</Text>
              <View
                style={[
                  styles.inputBox,
                  focusedField === 'website' && styles.inputBoxFocused,
                ]}
              >
                <TextInput
                  style={styles.inputInner}
                  placeholder="https://sophiastudio.dk"
                  placeholderTextColor="#6B7280"
                  value={website}
                  onChangeText={setWebsite}
                  autoCapitalize="none"
                  keyboardType="url"
                  onFocus={() => setFocusedField('website')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Footer Button */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => onSave?.({ bio, website })}
          activeOpacity={0.85}
        >
          <Text style={styles.saveText}>Save &amp; continue</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  skipButton: {
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs,
  },
  skipText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.md,
  },
  headingGroup: {
    gap: spacing.xs,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatarWrapper: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    position: 'relative',
  },
  avatarCircle: {
    flex: 1,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 28,
    height: 28,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarMeta: {
    gap: 2,
  },
  avatarTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  avatarHint: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  form: {
    gap: spacing.md,
  },
  fieldGroup: {
    gap: spacing.xs,
  },
  label: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  inputBox: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    ...shadows.input,
  },
  textAreaBox: {
    minHeight: 88,
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  textArea: {
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    minHeight: 88,
    ...typography.body,
    color: colors.textPrimary,
  },
  inputInner: {
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    ...typography.body,
    color: colors.textPrimary,
  },
  saveButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  saveText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
