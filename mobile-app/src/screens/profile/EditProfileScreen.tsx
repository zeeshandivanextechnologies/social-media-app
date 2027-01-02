import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Camera, Contrast, User, X } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import {
  getAuthSession,
  SessionUser,
  setAuthSession,
} from '../../services/authSession';
import AppToast from '../../components/AppToast';

interface EditProfileScreenProps {
  onClose?: () => void;
  onSave?: () => void;
  onToggleTheme?: () => void;
}

export default function EditProfileScreen({
  onClose,
  onSave,
  onToggleTheme,
}: EditProfileScreenProps) {
  const sessionUser = getAuthSession().user;
  const [name, setName] = useState(sessionUser?.fullName || '');
  const [username, setUsername] = useState(sessionUser?.username || '');
  const [bio, setBio] = useState(sessionUser?.bio || '');
  const [website, setWebsite] = useState(sessionUser?.website || '');
  const [avatarUri, setAvatarUri] = useState<string | null>(
    sessionUser?.avatarUrl || null
  );
  const [showCategory, setShowCategory] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState<
    'name' | 'username' | 'bio' | 'website' | null
  >(null);

  const handlePickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setError('Gallery permission is required to change your photo.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      const permanentUri = asset.base64
        ? `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
        : asset.uri;
      setAvatarUri(permanentUri);
    }
  };

  const handleSave = async () => {
    const email = getAuthSession().email || sessionUser?.email;
    if (!email) {
      setError('Please sign in to update your profile.');
      return;
    }
    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    setError('');
    setSaving(true);
    try {
      const res = await apiRequest<{ user: SessionUser }>(
        '/api/auth/complete-profile',
        {
          method: 'POST',
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            fullName: name.trim(),
            ...(username.trim()
              ? { username: username.trim().replace(/^@/, '').toLowerCase() }
              : {}),
            bio: bio.trim(),
            website: website.trim(),
            ...(avatarUri ? { avatarUrl: avatarUri } : {}),
          }),
        }
      );
      if (res.data?.user) {
        setAuthSession({
          user: { ...sessionUser, ...res.data.user },
        });
      }
      onSave?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not update profile.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppToast
        visible={Boolean(error)}
        message={error}
        onDismiss={() => setError('')}
      />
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
              <X color={colors.textPrimary} size={22} strokeWidth={1.75} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Edit Profile</Text>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onToggleTheme}
              activeOpacity={0.7}
              accessibilityLabel="Toggle theme"
            >
              <Contrast
                color={colors.textPrimary}
                size={20}
                strokeWidth={1.75}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSave}
              disabled={saving}
              activeOpacity={0.7}
            >
              {saving ? (
                <ActivityIndicator color={colors.primary} size="small" />
              ) : (
                <Text style={styles.headerSaveText}>Save</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <TouchableOpacity
              style={styles.avatarWrapper}
              onPress={handlePickAvatar}
              activeOpacity={0.85}
              accessibilityLabel="Change profile photo"
            >
              {avatarUri && !avatarUri.startsWith('blob:') ? (
                <Image
                  source={{ uri: avatarUri }}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={[styles.avatarImage, { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card }]}>
                  <User color={colors.textSecondary} size={34} strokeWidth={1.75} />
                </View>
              )}
              <View style={styles.cameraBadge}>
                <Camera color={colors.buttonText} size={15} strokeWidth={2} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={handlePickAvatar} activeOpacity={0.7}>
              <Text style={styles.changePhotoText}>Change profile photo</Text>
            </TouchableOpacity>
          </View>

          {/* Form Fields */}
          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Name</Text>
              <View
                style={[
                  styles.inputBox,
                  focusedField === 'name' && styles.inputBoxFocused,
                ]}
              >
                <TextInput
                  style={styles.inputInner}
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  placeholderTextColor="#6B7280"
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Username</Text>
              <View
                style={[
                  styles.inputBox,
                  focusedField === 'username' && styles.inputBoxFocused,
                ]}
              >
                <TextInput
                  style={[styles.inputInner, styles.monoInput]}
                  value={username}
                  onChangeText={(val) =>
                    setUsername(val.replace(/\s+/g, '').toLowerCase())
                  }
                  placeholder="username"
                  placeholderTextColor="#6B7280"
                  autoCapitalize="none"
                  onFocus={() => setFocusedField('username')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Bio</Text>
                <Text style={styles.counterText}>{bio.length}/150</Text>
              </View>
              <View
                style={[
                  styles.inputBox,
                  styles.textAreaBox,
                  focusedField === 'bio' && styles.inputBoxFocused,
                ]}
              >
                <TextInput
                  style={[styles.inputInner, styles.textArea]}
                  value={bio}
                  onChangeText={(val) => setBio(val.slice(0, 150))}
                  placeholder="Write a short bio..."
                  placeholderTextColor="#6B7280"
                  multiline
                  textAlignVertical="top"
                  onFocus={() => setFocusedField('bio')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Website Link</Text>
              <View
                style={[
                  styles.inputBox,
                  focusedField === 'website' && styles.inputBoxFocused,
                ]}
              >
                <TextInput
                  style={styles.inputInner}
                  value={website}
                  onChangeText={setWebsite}
                  placeholder="https://example.com"
                  placeholderTextColor="#6B7280"
                  autoCapitalize="none"
                  keyboardType="url"
                  onFocus={() => setFocusedField('website')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            {/* Category Toggle Card */}
            <View style={styles.toggleCard}>
              <View style={styles.toggleTextGroup}>
                <Text style={styles.toggleTitle}>Display Category Label</Text>
                <Text style={styles.toggleSubtitle}>Product Designer</Text>
              </View>
              <Switch
                value={showCategory}
                onValueChange={setShowCategory}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </ScrollView>

        {/* Footer Save Changes Button */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.saveButton, saving && { opacity: 0.7 }]}
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.85}
          >
            {saving ? (
              <ActivityIndicator color={colors.buttonText} size="small" />
            ) : (
              <Text style={styles.saveButtonText}>Save Changes</Text>
            )}
          </TouchableOpacity>
        </View>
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
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  headerSaveText: {
    ...typography.button,
    color: colors.primary,
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  avatarSection: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  avatarWrapper: {
    width: 88,
    height: 88,
    borderRadius: radius.full,
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 30,
    height: 30,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changePhotoText: {
    ...typography.caption,
    fontSize: 13,
    color: colors.primary,
  },
  form: {
    gap: spacing.md,
  },
  fieldGroup: {
    gap: 6,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  counterText: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  inputBox: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  inputInner: {
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    ...typography.body,
    color: colors.textPrimary,
  },
  monoInput: {
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  textAreaBox: {
    minHeight: 84,
  },
  textArea: {
    minHeight: 84,
  },
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    marginTop: spacing.xs,
  },
  toggleTextGroup: {
    gap: 2,
  },
  toggleTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  toggleSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  saveButton: {
    backgroundColor: colors.primary,
    minHeight: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
