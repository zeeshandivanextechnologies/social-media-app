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
import { ArrowLeft, Check, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface UploadQualityScreenProps {
  onBack?: () => void;
}

export default function UploadQualityScreen({
  onBack,
}: UploadQualityScreenProps) {
  const [photoQuality, setPhotoQuality] = useState<'standard' | 'highest'>(
    'highest',
  );
  const [videoQuality, setVideoQuality] = useState<'1080p' | '4k'>('1080p');
  const [wifiOnly, setWifiOnly] = useState(true);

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
          <Text style={styles.headerTitle}>Upload Quality</Text>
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
          <Text style={styles.sectionTitle}>Photos &amp; Stories</Text>
          <View style={styles.groupCard}>
            <TouchableOpacity
              style={styles.row}
              activeOpacity={0.75}
              onPress={() => setPhotoQuality('standard')}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Standard (Recommended)</Text>
                <Text style={styles.rowSubtitle}>
                  Fast uploads with balanced sharpness
                </Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  photoQuality === 'standard' && styles.radioOuterSelected,
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={() => setPhotoQuality('highest')}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Highest Quality</Text>
                <Text style={styles.rowSubtitle}>
                  Preserve full 4K &amp; HDR detail
                </Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  photoQuality === 'highest' && styles.radioOuterSelected,
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reels &amp; Videos</Text>
          <View style={styles.groupCard}>
            <TouchableOpacity
              style={styles.row}
              activeOpacity={0.75}
              onPress={() => setVideoQuality('1080p')}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>1080p Full HD (60 fps)</Text>
                <Text style={styles.rowSubtitle}>
                  Optimal playback across all devices
                </Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  videoQuality === '1080p' && styles.radioOuterSelected,
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={() => setVideoQuality('4k')}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>4K Ultra HD</Text>
                <Text style={styles.rowSubtitle}>
                  Requires Wi-Fi; slower processing
                </Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  videoQuality === '4k' && styles.radioOuterSelected,
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.wifiCard}
          activeOpacity={0.75}
          onPress={() => setWifiOnly((prev) => !prev)}
        >
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Upload HD only on Wi-Fi</Text>
            <Text style={styles.rowSubtitle}>
              Prevent large uploads over cellular
            </Text>
          </View>

          <View
            style={[styles.checkbox, wifiOnly && styles.checkboxChecked]}
          >
            {wifiOnly && <Check color="#FFFFFF" size={14} strokeWidth={3} />}
          </View>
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
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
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
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    borderWidth: 5,
    backgroundColor: '#FFFFFF',
  },
  wifiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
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
});
