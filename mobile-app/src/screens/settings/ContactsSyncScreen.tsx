import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Check, Contrast, Lock } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface ContactsSyncScreenProps {
  onBack?: () => void;
}

export default function ContactsSyncScreen({
  onBack,
}: ContactsSyncScreenProps) {
  const [connected, setConnected] = useState(true);
  const [syncedLabel, setSyncedLabel] = useState(
    'Today, 9:40 AM \u00B7 142 contacts matched',
  );

  const handleSync = () => {
    setConnected(true);
    setSyncedLabel('Just now \u00B7 142 contacts matched');
  };

  const handleDisconnect = () => {
    setConnected(false);
    setSyncedLabel('Disconnected \u00B7 0 contacts stored');
  };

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
          <Text style={styles.headerTitle}>Contacts Sync</Text>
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
      >
        <TouchableOpacity
          style={styles.toggleCard}
          activeOpacity={0.75}
          onPress={() => setConnected((prev) => !prev)}
        >
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Connect Address Book</Text>
            <Text style={styles.rowSubtitle}>
              Find people you know already on Kanso
            </Text>
          </View>
          <View
            style={[styles.checkbox, connected && styles.checkboxChecked]}
          >
            {connected && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
          </View>
        </TouchableOpacity>

        <View style={styles.syncCard}>
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Last Synced</Text>
            <Text style={styles.rowSubtitle}>{syncedLabel}</Text>
          </View>

          <TouchableOpacity
            style={styles.syncBtn}
            activeOpacity={0.8}
            onPress={handleSync}
          >
            <Text style={styles.syncText}>Sync Now</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBanner}>
          <Lock color="#1D4E89" size={18} />
          <Text style={styles.infoText}>
            Your contacts are encrypted and only used to suggest friends. We
            never message anyone without your permission.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.disconnectBtn}
          activeOpacity={0.8}
          onPress={handleDisconnect}
        >
          <Text style={styles.disconnectText}>
            Disconnect &amp; Delete Synced Contacts
          </Text>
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
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  syncCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  rowInfo: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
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
  syncBtn: {
    backgroundColor: '#98F5E1',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  syncText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0D5C54',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#E1F0FF',
    borderRadius: radius.lg,
    padding: 14,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: '#1D4E89',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  disconnectBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FDE2E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disconnectText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
});
