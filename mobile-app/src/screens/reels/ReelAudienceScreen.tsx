import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Check,
  Contrast,
  Globe,
  Star,
  Users,
} from 'lucide-react-native';
import { colors } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast, { ToastType } from '../../components/AppToast';

interface ReelAudienceSettings {
  audience: 'everyone' | 'followers' | 'close';
  allowRemix: boolean;
  allowAudioReuse: boolean;
  allowDownloads: boolean;
}

interface ReelAudienceScreenProps {
  initialSettings?: Partial<ReelAudienceSettings>;
  onBack?: () => void;
  onSave?: (settings: ReelAudienceSettings) => void;
}

export default function ReelAudienceScreen({
  initialSettings,
  onBack,
  onSave,
}: ReelAudienceScreenProps) {
  const [audience, setAudience] = useState<'everyone' | 'followers' | 'close'>(
    initialSettings?.audience || 'everyone'
  );
  const [allowRemix, setAllowRemix] = useState(
    initialSettings?.allowRemix ?? true
  );
  const [allowAudioReuse, setAllowAudioReuse] = useState(
    initialSettings?.allowAudioReuse ?? true
  );
  const [allowDownloads, setAllowDownloads] = useState(
    initialSettings?.allowDownloads ?? false
  );
  const [followersCount, setFollowersCount] = useState<number | null>(null);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: ToastType;
  }>({ visible: false, message: '', type: 'info' });

  useEffect(() => {
    const session = getAuthSession();
    const headers: Record<string, string> = {};
    if (session.accessToken) {
      headers.Authorization = `Bearer ${session.accessToken}`;
    }
    const q =
      !session.accessToken && session.email
        ? `?email=${encodeURIComponent(session.email)}`
        : '';
    if (!session.accessToken && !session.email) return;

    apiRequest<{ user: { followersCount?: number } }>(`/api/auth/me${q}`, {
      headers,
    })
      .then((res) => {
        if (typeof res.data?.user?.followersCount === 'number') {
          setFollowersCount(res.data.user.followersCount);
        }
      })
      .catch(() => {});
  }, []);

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
          <Text style={styles.headerTitle}>Reel Audience</Text>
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
      >
        <Text style={styles.subtitle}>
          Choose who can watch, remix, and discover this Reel.
        </Text>

        {/* Audience Radio Card */}
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setAudience('everyone')}
            activeOpacity={0.75}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#9BF3E8' }]}>
              <Globe color="#0E4E47" size={19} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Everyone</Text>
              <Text style={styles.rowSubtitle}>
                Eligible for Reels tab & Explore
              </Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                audience === 'everyone' && styles.radioOuterSelected,
              ]}
            >
              {audience === 'everyone' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setAudience('followers')}
            activeOpacity={0.75}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#F3EAE5' }]}>
              <Users color={colors.textSecondary} size={19} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Followers Only</Text>
              <Text style={styles.rowSubtitle}>
                {followersCount !== null
                  ? `Visible to your ${followersCount} followers`
                  : 'Only visible to your followers'}
              </Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                audience === 'followers' && styles.radioOuterSelected,
              ]}
            >
              {audience === 'followers' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setAudience('close')}
            activeOpacity={0.75}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#DCFCE7' }]}>
              <Star color="#14532D" size={19} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Close Friends</Text>
              <Text style={styles.rowSubtitle}>
                Only visible to your close friends list
              </Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                audience === 'close' && styles.radioOuterSelected,
              ]}
            >
              {audience === 'close' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* REEL PERMISSIONS */}
        <Text style={styles.sectionLabel}>REEL PERMISSIONS</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setAllowRemix((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Allow Remixing</Text>
              <Text style={styles.rowSubtitle}>
                Let others create a side-by-side remix
              </Text>
            </View>
            <View
              style={[styles.checkbox, allowRemix && styles.checkboxSelected]}
            >
              {allowRemix && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setAllowAudioReuse((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Allow Audio Reuse</Text>
              <Text style={styles.rowSubtitle}>
                Others can use your original audio
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                allowAudioReuse && styles.checkboxSelected,
              ]}
            >
              {allowAudioReuse && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setAllowDownloads((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Allow Downloads</Text>
              <Text style={styles.rowSubtitle}>
                Save reel with watermark to device
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                allowDownloads && styles.checkboxSelected,
              ]}
            >
              {allowDownloads && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() => {
            setToast({
              visible: true,
              message: 'Reel audience settings saved!',
              type: 'success',
            });
            setTimeout(() => {
              onSave?.({
                audience,
                allowRemix,
                allowAudioReuse,
                allowDownloads,
              });
            }, 450);
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.saveText}>Save Audience</Text>
        </TouchableOpacity>
      </ScrollView>

      <AppToast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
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
    paddingTop: 14,
    paddingBottom: 28,
  },
  subtitle: {
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  sectionLabel: {
    marginTop: 20,
    marginBottom: 8,
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderWidth: 6,
    borderColor: colors.primary,
  },
  radioInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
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
  saveBtn: {
    marginTop: 22,
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
