import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import {
  Contrast,
  Download,
  Link,
  ScanLine,
  Share2,
  User,
  X,
} from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession } from '../../services/authSession';
import AppToast from '../../components/AppToast';

interface ShareQrProfileScreenProps {
  onClose?: () => void;
  onScanQr?: () => void;
  onToggleTheme?: () => void;
}

const THEMES = [
  { name: 'Warm Stone', accent: '#A6331B', cardBg: '#FCF2EB' },
  { name: 'Deep Moss', accent: '#006A61', cardBg: '#ECFDF5' },
  { name: 'Charcoal', accent: '#1F1B17', cardBg: '#F3F4F6' },
];

export default function ShareQrProfileScreen({
  onClose,
  onScanQr,
  onToggleTheme,
}: ShareQrProfileScreenProps) {
  const [themeIndex, setThemeIndex] = useState(0);
  const currentTheme = THEMES[themeIndex];
  const session = getAuthSession();
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [handle, setHandle] = useState(session.user?.username || '');
  const [profileUrl, setProfileUrl] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    session.user?.avatarUrl || null
  );
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const handleOpenScanner = async () => {
    if (Platform.OS === 'web') {
      setToastMsg('QR scanner works on Expo Go mobile app.');
      return;
    }

    if (!permission?.granted) {
      const res = await requestPermission();
      if (!res.granted) {
        setToastMsg('Camera permission is required to scan QR codes.');
        return;
      }
    }

    setScanned(false);
    setScannerOpen(true);
    onScanQr?.();
  };

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    setScannerOpen(false);
    const cleaned = data.replace(/^https?:\/\/kanso\.app\//, '@');
    setToastMsg(`Scanned: ${cleaned}`);
  };

  useEffect(() => {
    const email = session.email || session.user?.email;
    if (!email) {
      setLoading(false);
      return;
    }

    setLoading(true);
    apiRequest<{
      handle: string;
      profileUrl: string;
      qrCodeUrl: string;
      user: { avatarUrl?: string | null };
    }>(
      `/api/auth/profile-qr?email=${encodeURIComponent(email)}&color=${encodeURIComponent(currentTheme.accent)}`
    )
      .then((res) => {
        if (res.data) {
          setQrCodeUrl(res.data.qrCodeUrl);
          setHandle(res.data.handle);
          setProfileUrl(res.data.profileUrl);
          if (res.data.user?.avatarUrl !== undefined) {
            setAvatarUrl(res.data.user.avatarUrl);
          }
        }
      })
      .catch(() => setToastMsg('Could not load QR code.'))
      .finally(() => setLoading(false));
  }, [currentTheme.accent, session.email, session.user?.email]);

  const cycleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % THEMES.length);
  };

  const handleShare = async () => {
    if (!profileUrl) return;
    try {
      await Share.share({
        message: `Connect with me on Kanso: ${profileUrl}`,
        url: profileUrl,
      });
    } catch {
      // cancelled
    }
  };

  const handleCopyLink = () => {
    if (!profileUrl) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(profileUrl).catch(() => {});
    }
    setToastMsg('Profile link copied!');
  };

  const handleSaveQr = async () => {
    if (!qrCodeUrl) {
      setToastMsg('QR code is still loading.');
      return;
    }

    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const link = document.createElement('a');
      link.href = qrCodeUrl;
      link.download = `kanso-qr-${handle || 'profile'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setToastMsg('QR code saved!');
      return;
    }

    try {
      await Share.share({
        message: `My Kanso QR: ${profileUrl}`,
        url: qrCodeUrl,
      });
      setToastMsg('QR code shared to save!');
    } catch {
      // cancelled
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppToast
        visible={Boolean(toastMsg)}
        message={toastMsg}
        onDismiss={() => setToastMsg('')}
      />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onClose}
          activeOpacity={0.7}
          accessibilityLabel="Close"
        >
          <X color={colors.textPrimary} size={22} strokeWidth={1.75} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.themePill}
          onPress={cycleTheme}
          activeOpacity={0.8}
        >
          <Text style={styles.themePillText}>{currentTheme.name}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      {/* Center Content */}
      <View style={styles.main}>
        {/* QR Card */}
        <View style={styles.qrCard}>
          <View
            style={[styles.avatarRing, { borderColor: currentTheme.accent, alignItems: 'center', justifyContent: 'center' }]}
          >
            {avatarUrl && !avatarUrl.startsWith('blob:') ? (
              <Image
                source={{ uri: avatarUrl }}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.avatarImage, { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card }]}>
                <User color={colors.textSecondary} size={28} strokeWidth={1.75} />
              </View>
            )}
          </View>

          <View
            style={[
              styles.qrBox,
              { backgroundColor: currentTheme.cardBg },
            ]}
          >
            {loading || !qrCodeUrl ? (
              <ActivityIndicator color={currentTheme.accent} size="large" />
            ) : (
              <Image
                source={{ uri: qrCodeUrl }}
                style={{ width: 148, height: 148 }}
                resizeMode="contain"
              />
            )}
          </View>

          <View style={styles.handleGroup}>
            <Text style={styles.handleText}>
              {handle ? `@${handle}` : 'Kanso User'}
            </Text>
            <Text style={styles.urlText}>
              {profileUrl ? profileUrl.replace(/^https?:\/\//, '') : ''}
            </Text>
          </View>
        </View>

        {/* Action Tiles */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionTile}
            onPress={handleShare}
            activeOpacity={0.8}
          >
            <Share2 color={colors.textPrimary} size={18} strokeWidth={1.75} />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionTile}
            onPress={handleCopyLink}
            activeOpacity={0.8}
          >
            <Link color={colors.textPrimary} size={18} strokeWidth={1.75} />
            <Text style={styles.actionText}>Copy Link</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionTile}
            onPress={handleSaveQr}
            activeOpacity={0.8}
          >
            <Download color={colors.textPrimary} size={18} strokeWidth={1.75} />
            <Text style={styles.actionText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.scanButton}
          onPress={handleOpenScanner}
          activeOpacity={0.85}
        >
          <ScanLine color={colors.buttonText} size={18} strokeWidth={2} />
          <Text style={styles.scanText}>Scan QR Code</Text>
        </TouchableOpacity>
      </View>

      {/* Real Camera QR Scanner Modal */}
      <Modal
        visible={scannerOpen}
        animationType="slide"
        onRequestClose={() => setScannerOpen(false)}
      >
        <View style={{ flex: 1, backgroundColor: '#000000' }}>
          <CameraView
            style={{ flex: 1 }}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
          />
          <SafeAreaView
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              paddingHorizontal: spacing.md,
              paddingTop: spacing.sm,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <TouchableOpacity
              onPress={() => setScannerOpen(false)}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: 'rgba(0,0,0,0.55)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X color="#FFFFFF" size={22} />
            </TouchableOpacity>
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>
              Scan Kanso QR
            </Text>
            <View style={{ width: 40 }} />
          </SafeAreaView>

          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                width: 240,
                height: 240,
                borderRadius: 24,
                borderWidth: 3,
                borderColor: '#FFFFFF',
                backgroundColor: 'transparent',
              }}
            />
            <Text style={{ color: '#FFFFFF', marginTop: 18, fontSize: 13, opacity: 0.9 }}>
              Align the QR code inside the frame
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'space-between',
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themePill: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  themePillText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  main: {
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  qrCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    gap: spacing.lg,
  },
  avatarRing: {
    width: 68,
    height: 68,
    borderRadius: radius.full,
    borderWidth: 2,
    padding: 2,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  qrBox: {
    width: 188,
    height: 188,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handleGroup: {
    alignItems: 'center',
    gap: 2,
  },
  handleText: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    color: colors.textPrimary,
  },
  urlText: {
    ...typography.mono,
    color: colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionTile: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  actionText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  footer: {
    padding: spacing.md,
  },
  scanButton: {
    backgroundColor: colors.primary,
    minHeight: 46,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  scanText: {
    ...typography.button,
    color: colors.buttonText,
  },
});
