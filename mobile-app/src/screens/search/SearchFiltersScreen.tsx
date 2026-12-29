import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Contrast, X } from 'lucide-react-native';
import { colors, shadows } from '../../theme';

const CONTENT_TYPES = ['All Formats', 'Photos', 'Reels', 'Threads'];
const DATE_OPTIONS = ['Any time', 'Past 7 days', 'Past 30 days', 'Past year'];
const RADIUS_OPTIONS = [10, 25, 50, 100];

interface SearchFiltersScreenProps {
  onClose?: () => void;
  onApply?: () => void;
}

export default function SearchFiltersScreen({
  onClose,
  onApply,
}: SearchFiltersScreenProps) {
  const [contentType, setContentType] = useState('All Formats');
  const [datePosted, setDatePosted] = useState('Past 7 days');
  const [radiusIndex, setRadiusIndex] = useState(1); // 25 km
  const [safeSearch, setSafeSearch] = useState(true);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [followingOnly, setFollowingOnly] = useState(false);

  const handleReset = () => {
    setContentType('All Formats');
    setDatePosted('Any time');
    setRadiusIndex(1);
    setSafeSearch(true);
    setVerifiedOnly(false);
    setFollowingOnly(false);
  };

  const currentRadius = RADIUS_OPTIONS[radiusIndex];
  const progressPercent = `${Math.round(((radiusIndex + 1) / RADIUS_OPTIONS.length) * 80)}%` as const;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Close filters"
          >
            <X color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Search Filters</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity onPress={handleReset} activeOpacity={0.7}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Content Type */}
        <Text style={styles.sectionTitle}>Content Type</Text>
        <View style={styles.chipRow}>
          {CONTENT_TYPES.map((type) => {
            const isActive = contentType === type;
            return (
              <TouchableOpacity
                key={type}
                style={[styles.typeChip, isActive && styles.typeChipActive]}
                onPress={() => setContentType(type)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.typeChipText,
                    isActive && styles.typeChipTextActive,
                  ]}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Date Posted */}
        <Text style={[styles.sectionTitle, styles.sectionGap]}>Date Posted</Text>
        <View style={styles.dateGrid}>
          {DATE_OPTIONS.map((option) => {
            const isActive = datePosted === option;
            return (
              <TouchableOpacity
                key={option}
                style={[styles.datePill, isActive && styles.datePillActive]}
                onPress={() => setDatePosted(option)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.datePillText,
                    isActive && styles.datePillTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Location Radius */}
        <View style={[styles.sectionHeaderRow, styles.sectionGap]}>
          <Text style={styles.sectionTitle}>Location Radius</Text>
          <Text style={styles.radiusValue}>Within {currentRadius} km</Text>
        </View>
        <TouchableOpacity
          style={styles.radiusCard}
          onPress={() => setRadiusIndex((prev) => (prev + 1) % RADIUS_OPTIONS.length)}
          activeOpacity={0.85}
        >
          <View style={styles.radiusTopRow}>
            <Text style={styles.radiusLocation}>Current: Kyoto, Japan</Text>
            <Text style={styles.changeText}>Change</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.trackFill, { width: progressPercent }]} />
          </View>
        </TouchableOpacity>

        {/* Safety & Quality */}
        <Text style={[styles.sectionTitle, styles.sectionGap]}>
          Safety & Quality
        </Text>
        <View style={styles.safetyCard}>
          <TouchableOpacity
            style={[styles.safetyRow, styles.safetyRowBorder]}
            onPress={() => setSafeSearch((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.safetyInfo}>
              <Text style={styles.safetyTitle}>SafeSearch Filter</Text>
              <Text style={styles.safetySubtitle}>
                Hide sensitive or mature content
              </Text>
            </View>
            <View
              style={[styles.checkbox, safeSearch && styles.checkboxSelected]}
            >
              {safeSearch && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.safetyRow, styles.safetyRowBorder]}
            onPress={() => setVerifiedOnly((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.safetyInfo}>
              <Text style={styles.safetyTitle}>Verified Accounts Only</Text>
              <Text style={styles.safetySubtitle}>
                Prioritize verified creators
              </Text>
            </View>
            <View
              style={[styles.checkbox, verifiedOnly && styles.checkboxSelected]}
            >
              {verifiedOnly && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.safetyRow}
            onPress={() => setFollowingOnly((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.safetyInfo}>
              <Text style={styles.safetyTitle}>From People You Follow</Text>
              <Text style={styles.safetySubtitle}>
                Limit results to your network
              </Text>
            </View>
            <View
              style={[styles.checkbox, followingOnly && styles.checkboxSelected]}
            >
              {followingOnly && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.applyBtn}
          onPress={onApply}
          activeOpacity={0.85}
        >
          <Text style={styles.applyBtnText}>Show 1,240 Results</Text>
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
  headerRight: {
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
  resetText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.primary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  sectionGap: {
    marginTop: 22,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  radiusValue: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  typeChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  typeChipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  typeChipTextActive: {
    color: '#FFFFFF',
  },
  dateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  datePill: {
    width: '48.5%',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 999,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  datePillActive: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: '#F7E7E0',
  },
  datePillText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  datePillTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  radiusCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
  },
  radiusTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  radiusLocation: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  changeText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E9DBD4',
    overflow: 'hidden',
  },
  trackFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  safetyCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  safetyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  safetyRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  safetyInfo: {
    flex: 1,
    marginRight: 12,
  },
  safetyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  safetySubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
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
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  applyBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  applyBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
