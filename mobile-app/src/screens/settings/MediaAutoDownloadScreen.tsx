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
import { ArrowLeft, Check, ChevronRight, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface MediaAutoDownloadScreenProps {
  onBack?: () => void;
}

const ITEMS = [
  { id: 'photos', label: 'Photos' },
  { id: 'audio', label: 'Audio & Voice Notes' },
  { id: 'videos', label: 'Videos' },
  { id: 'docs', label: 'Documents' },
] as const;

type MediaKey = (typeof ITEMS)[number]['id'];

export default function MediaAutoDownloadScreen({
  onBack,
}: MediaAutoDownloadScreenProps) {
  const [mobile, setMobile] = useState<Record<MediaKey, boolean>>({
    photos: true,
    audio: true,
    videos: false,
    docs: false,
  });

  const [wifi, setWifi] = useState<Record<MediaKey, boolean>>({
    photos: true,
    audio: true,
    videos: true,
    docs: true,
  });

  const toggleMobile = (key: MediaKey) => {
    setMobile((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleWifi = (key: MediaKey) => {
    setWifi((prev) => ({ ...prev, [key]: !prev[key] }));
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
          <Text style={styles.headerTitle}>Media Auto-Download</Text>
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
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>When Using Mobile Data</Text>
          <View style={styles.groupCard}>
            {ITEMS.map((item, idx) => {
              const checked = mobile[item.id];
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.row, idx > 0 && styles.rowDivider]}
                  activeOpacity={0.75}
                  onPress={() => toggleMobile(item.id)}
                >
                  <Text style={styles.rowTitle}>{item.label}</Text>
                  <View
                    style={[
                      styles.checkbox,
                      checked && styles.checkboxChecked,
                    ]}
                  >
                    {checked && (
                      <Check color="#FFFFFF" size={14} strokeWidth={3} />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>When Connected on Wi-Fi</Text>
          <View style={styles.groupCard}>
            {ITEMS.map((item, idx) => {
              const checked = wifi[item.id];
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.row, idx > 0 && styles.rowDivider]}
                  activeOpacity={0.75}
                  onPress={() => toggleWifi(item.id)}
                >
                  <Text style={styles.rowTitle}>{item.label}</Text>
                  <View
                    style={[
                      styles.checkbox,
                      checked && styles.checkboxChecked,
                    ]}
                  >
                    {checked && (
                      <Check color="#FFFFFF" size={14} strokeWidth={3} />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <TouchableOpacity style={styles.roamingCard} activeOpacity={0.75}>
          <View style={styles.roamingInfo}>
            <Text style={styles.roamingTitle}>When Roaming</Text>
            <Text style={styles.roamingSubtitle}>
              No media auto-downloaded
            </Text>
          </View>
          <ChevronRight color={colors.textSecondary} size={18} />
        </TouchableOpacity>
      </ScrollView>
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
    paddingBottom: 32,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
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
  roamingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
  },
  roamingInfo: {
    flex: 1,
    gap: 2,
  },
  roamingTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  roamingSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
