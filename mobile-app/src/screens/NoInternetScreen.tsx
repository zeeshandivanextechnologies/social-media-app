import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RefreshCw, Settings, WifiOff } from 'lucide-react-native';
import { colors } from '../theme';

interface NoInternetScreenProps {
  onRetry?: () => void;
  onOpenNetwork?: () => void;
}

export default function NoInternetScreen({
  onRetry,
  onOpenNetwork,
}: NoInternetScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.topBar}>
        <View style={styles.offlineBadge}>
          <Text style={styles.offlineText}>OFFLINE</Text>
        </View>

        <TouchableOpacity
          style={styles.networkBtn}
          activeOpacity={0.7}
          onPress={onOpenNetwork}
        >
          <Settings color={colors.textPrimary} size={15} />
          <Text style={styles.networkText}>Network</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.center}>
        <View style={styles.iconCircle}>
          <WifiOff color={colors.primary} size={30} />
        </View>

        <Text style={styles.title}>No internet connection</Text>
        <Text style={styles.subtitle}>
          Check your Wi-Fi or mobile data. Any drafts you wrote are safely
          stored on this device.
        </Text>

        <TouchableOpacity
          style={styles.retryBtn}
          activeOpacity={0.85}
          onPress={onRetry}
        >
          <RefreshCw color="#FFFFFF" size={16} />
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  offlineBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  offlineText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
    letterSpacing: 0.6,
  },
  networkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
  },
  networkText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
    gap: 10,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#F4EBE7',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
    textAlign: 'center',
    maxWidth: 290,
    marginBottom: 14,
  },
  retryBtn: {
    width: '100%',
    maxWidth: 260,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
