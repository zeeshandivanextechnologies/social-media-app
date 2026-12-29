import React, { useState } from 'react';
import {
  Image,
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
  ChevronDown,
  Contrast,
  PauseCircle,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface DeactivateAccountScreenProps {
  onBack?: () => void;
  onDeactivate?: () => void;
}

export default function DeactivateAccountScreen({
  onBack,
  onDeactivate,
}: DeactivateAccountScreenProps) {
  const [password, setPassword] = useState('');
  const [isFocused, setIsFocused] = useState(false);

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
          <Text style={styles.headerTitle}>Deactivate Account</Text>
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
        {/* Account Card */}
        <View style={styles.accountCard}>
          <Image
            source={require('../../../assets/user_01.jpg')}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.accountName}>Alex Morgan</Text>
            <Text style={styles.accountMeta}>
              @alex.morgan · Temporary Pause
            </Text>
          </View>
        </View>

        {/* Taking a break? Amber Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <PauseCircle color="#B45309" size={18} strokeWidth={2} />
            <Text style={styles.infoTitle}>Taking a break?</Text>
          </View>
          <Text style={styles.bullet}>
            • Your profile, posts, comments, and likes will be hidden until you
            log back in.
          </Text>
          <Text style={styles.bullet}>
            • Your username and data remain safely saved.
          </Text>
          <Text style={styles.bullet}>
            • Reactivate anytime simply by signing in again.
          </Text>
        </View>

        {/* Reason */}
        <Text style={styles.fieldLabel}>Why are you deactivating?</Text>
        <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
          <Text style={styles.selectText}>
            Just need a break from social media
          </Text>
          <ChevronDown
            color={colors.textSecondary}
            size={18}
            strokeWidth={2}
          />
        </TouchableOpacity>

        {/* Auto-reactivate */}
        <Text style={[styles.fieldLabel, styles.fieldGap]}>
          Automatically reactivate
        </Text>
        <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
          <Text style={styles.selectText}>Don't automatically reactivate</Text>
          <ChevronDown
            color={colors.textSecondary}
            size={18}
            strokeWidth={2}
          />
        </TouchableOpacity>

        {/* Password */}
        <Text style={[styles.fieldLabel, styles.fieldGap]}>
          Confirm with Password
        </Text>
        <View
          style={[styles.inputBox, isFocused && styles.inputBoxFocused]}
        >
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#8F7872"
            secureTextEntry
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.deactivateBtn}
          onPress={onDeactivate}
          activeOpacity={0.85}
        >
          <Text style={styles.deactivateBtnText}>Temporarily Deactivate</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={onBack}
          activeOpacity={0.7}
        >
          <Text style={styles.cancelText}>Cancel</Text>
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
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 16,
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  accountName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  accountMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  infoCard: {
    backgroundColor: '#FBF4DE',
    borderWidth: 1,
    borderColor: '#E8D8A6',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    gap: 6,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#B45309',
  },
  bullet: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  fieldGap: {
    marginTop: 16,
  },
  selectBox: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 16,
  },
  selectText: {
    fontSize: 13.5,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  inputBox: {
    height: 46,
    backgroundColor: '#FFFFFF',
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
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 10,
  },
  deactivateBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#B91C1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deactivateBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cancelBtn: {
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
