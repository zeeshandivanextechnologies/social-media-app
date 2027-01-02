import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Contrast,
  Info,
  XCircle,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession, setAuthSession } from '../../services/authSession';
import AppToast from '../../components/AppToast';

interface ChangeUsernameScreenProps {
  onBack?: () => void;
  onSave?: (newUsername: string) => void;
}

export default function ChangeUsernameScreen({
  onBack,
  onSave,
}: ChangeUsernameScreenProps) {
  const session = getAuthSession();
  const email = session.email || session.user?.email || '';
  const currentUsername = session.user?.username || '';

  const [username, setUsername] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [availability, setAvailability] = useState<
    'idle' | 'checking' | 'available' | 'taken'
  >('idle');
  const [saving, setSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const trimmed = username.trim().replace(/^@/, '').toLowerCase();

  useEffect(() => {
    if (!email) return;
    apiRequest<{ suggestions: string[] }>(
      `/api/auth/username-suggestions?email=${encodeURIComponent(email.trim().toLowerCase())}`
    )
      .then((res) => {
        if (res.data?.suggestions) setSuggestions(res.data.suggestions);
      })
      .catch(() => {});
  }, [email]);

  useEffect(() => {
    if (trimmed.length < 3 || trimmed === currentUsername) {
      setAvailability('idle');
      return;
    }

    setAvailability('checking');
    const timer = setTimeout(() => {
      apiRequest<{ available: boolean }>(
        `/api/auth/check-username?username=${encodeURIComponent(trimmed)}`
      )
        .then((res) => {
          setAvailability(res.data?.available ? 'available' : 'taken');
        })
        .catch(() => setAvailability('idle'));
    }, 350);

    return () => clearTimeout(timer);
  }, [trimmed, currentUsername]);

  const isAvailable = availability === 'available';
  const isTaken = availability === 'taken';

  const handleSave = async () => {
    if (!isAvailable || !email) return;
    setSaving(true);
    try {
      await apiRequest('/api/auth/claim-username', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          username: trimmed,
        }),
      });
      if (session.user) {
        setAuthSession({
          user: { ...session.user, username: trimmed },
        });
      }
      onSave?.(trimmed);
    } catch (err) {
      setToastMsg(
        err instanceof Error ? err.message : 'Could not update username.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppToast
        visible={Boolean(toastMsg)}
        message={toastMsg}
        onDismiss={() => setToastMsg('')}
      />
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
          <Text style={styles.headerTitle}>Change Username</Text>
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
        {/* Current Username Card */}
        <View style={styles.currentCard}>
          <View>
            <Text style={styles.currentLabel}>CURRENT USERNAME</Text>
            <Text style={styles.currentHandle}>
              {currentUsername ? `@${currentUsername}` : 'Not set'}
            </Text>
          </View>
          <View style={styles.activePill}>
            <Text style={styles.activeText}>Active</Text>
          </View>
        </View>

        {/* New Username Input */}
        <Text style={styles.fieldLabel}>New Username</Text>
        <View
          style={[
            styles.inputBox,
            isAvailable && styles.inputBoxAvailable,
            isTaken && { borderColor: colors.error, borderWidth: 1.5 },
          ]}
        >
          <Text style={styles.atPrefix}>@</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={(val) =>
              setUsername(val.replace(/\s+/g, '').toLowerCase())
            }
            placeholder="new.username"
            placeholderTextColor="#8F7872"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {availability === 'checking' && (
            <ActivityIndicator color={colors.textSecondary} size="small" />
          )}
          {isAvailable && (
            <CheckCircle2 color="#1E7F34" size={20} strokeWidth={2.2} />
          )}
          {isTaken && (
            <XCircle color={colors.error} size={20} strokeWidth={2.2} />
          )}
        </View>

        {isAvailable && (
          <View style={styles.availRow}>
            <BadgeCheck color="#1E7F34" size={16} strokeWidth={2.2} />
            <Text style={styles.availText}>{trimmed} is available</Text>
          </View>
        )}
        {isTaken && (
          <Text style={{ fontSize: 12, color: colors.error, marginTop: 6 }}>
            @{trimmed} is already taken.
          </Text>
        )}

        {/* Suggested Handles */}
        {suggestions.length > 0 && (
        <>
        <Text style={styles.sectionLabel}>SUGGESTED HANDLES</Text>
        <View style={styles.chipsWrap}>
          {suggestions.map((handle) => (
            <TouchableOpacity
              key={handle}
              style={styles.chip}
              onPress={() => setUsername(handle)}
              activeOpacity={0.8}
            >
              <Text style={styles.chipText}>@{handle}</Text>
            </TouchableOpacity>
          ))}
        </View>
        </>
        )}

        {/* 14-Day Cooldown Policy */}
        <View style={styles.policyCard}>
          <Info
            color="#B45309"
            size={18}
            strokeWidth={2}
            style={styles.policyIcon}
          />
          <View style={styles.policyBody}>
            <Text style={styles.policyTitle}>14-Day Cooldown Policy</Text>
            <Text style={styles.policyText}>
              Once changed, your previous handle{' '}
              {currentUsername ? `@${currentUsername}` : ''} will be held for 14
              days before anyone else can claim it. Profile links will update
              automatically.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.saveBtn,
            (!isAvailable || saving) && styles.saveBtnDisabled,
          ]}
          onPress={handleSave}
          disabled={!isAvailable || saving}
          activeOpacity={0.85}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.saveBtnText}>Save Username</Text>
          )}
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
    fontSize: 18.5,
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
    paddingBottom: 24,
  },
  currentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 20,
  },
  currentLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  currentHandle: {
    marginTop: 3,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  activePill: {
    backgroundColor: '#EFE4DE',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  activeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  inputBox: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 16,
    gap: 8,
  },
  inputBoxAvailable: {
    borderColor: '#1E7F34',
    borderWidth: 1.5,
  },
  atPrefix: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  availRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  availText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1E7F34',
  },
  sectionLabel: {
    marginTop: 22,
    marginBottom: 10,
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 22,
  },
  chip: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  policyCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#FBF4DE',
    borderWidth: 1,
    borderColor: '#E8D8A6',
    borderRadius: 14,
    padding: 14,
  },
  policyIcon: {
    marginTop: 1,
  },
  policyBody: {
    flex: 1,
  },
  policyTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 3,
  },
  policyText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  saveBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  saveBtnDisabled: {
    opacity: 0.45,
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
