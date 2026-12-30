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
import {
  ArrowLeft,
  Contrast,
  Laptop,
  Smartphone,
  Tablet,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface DeviceManagementScreenProps {
  onBack?: () => void;
}

const INITIAL_TRUSTED = [
  {
    id: 'macbook',
    name: 'MacBook Air M3',
    meta: 'Safari \u00B7 Last used yesterday',
    Icon: Laptop,
  },
  {
    id: 'ipad',
    name: 'iPad Air (5th Gen)',
    meta: 'Kanso App \u00B7 Dec 24',
    Icon: Tablet,
  },
];

export default function DeviceManagementScreen({
  onBack,
}: DeviceManagementScreenProps) {
  const [devices, setDevices] = useState(INITIAL_TRUSTED);

  const handleRemove = (id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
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
          <Text style={styles.headerTitle}>Device Management</Text>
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
        <View style={styles.thisDeviceCard}>
          <View style={styles.thisDeviceTop}>
            <Text style={styles.thisDeviceLabel}>This Device</Text>
            <View style={styles.trustedBadge}>
              <Text style={styles.trustedText}>Trusted</Text>
            </View>
          </View>

          <View style={styles.thisDeviceRow}>
            <Smartphone color={colors.primary} size={24} />
            <View style={styles.deviceInfo}>
              <Text style={styles.deviceName}>iPhone 15 Pro (iOS 19.2)</Text>
              <Text style={styles.deviceMeta}>
                Added Oct 12, 2026 {'\u00B7'} Biometrics On
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Trusted Devices ({devices.length})
          </Text>

          <View style={styles.list}>
            {devices.map((device) => {
              const Icon = device.Icon;
              return (
                <View key={device.id} style={styles.deviceCard}>
                  <Icon color={colors.textPrimary} size={22} />
                  <View style={styles.deviceInfo}>
                    <Text style={styles.deviceName}>{device.name}</Text>
                    <Text style={styles.deviceMeta}>{device.meta}</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.removeBtn}
                    activeOpacity={0.75}
                    onPress={() => handleRemove(device.id)}
                  >
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.signOutAllBtn}
          activeOpacity={0.8}
          onPress={() => setDevices([])}
        >
          <Text style={styles.signOutAllText}>Sign Out All Other Devices</Text>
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
    gap: 20,
    paddingBottom: 24,
  },
  thisDeviceCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  thisDeviceTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  thisDeviceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  trustedBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  trustedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
  },
  thisDeviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deviceInfo: {
    flex: 1,
    gap: 2,
  },
  deviceName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  deviceMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  list: {
    gap: 10,
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  removeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#FDE2E1',
  },
  removeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
  },
  signOutAllBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FDE2E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutAllText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});
