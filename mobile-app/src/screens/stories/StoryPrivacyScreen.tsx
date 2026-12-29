import React, { useState } from 'react';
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
  ChevronRight,
  Contrast,
  EyeOff,
  Globe,
  Star,
  Users,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface StoryPrivacyScreenProps {
  onBack?: () => void;
  onOpenHideFrom?: () => void;
}

export default function StoryPrivacyScreen({
  onBack,
  onOpenHideFrom,
}: StoryPrivacyScreenProps) {
  const [viewer, setViewer] = useState<'everyone' | 'followers' | 'close'>('followers');
  const [allowReplies, setAllowReplies] = useState(true);
  const [allowReactions, setAllowReactions] = useState(true);
  const [allowReshare, setAllowReshare] = useState(true);
  const [saveArchive, setSaveArchive] = useState(true);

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
          <Text style={styles.headerTitle}>Story Privacy</Text>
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
        {/* WHO CAN VIEW YOUR STORY */}
        <Text style={styles.sectionLabel}>WHO CAN VIEW YOUR STORY</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setViewer('everyone')}
            activeOpacity={0.75}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#9BF3E8' }]}>
              <Globe color="#0E4E47" size={19} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Everyone</Text>
              <Text style={styles.rowSubtitle}>Anyone on Kanso</Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                viewer === 'everyone' && styles.radioOuterSelected,
              ]}
            >
              {viewer === 'everyone' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setViewer('followers')}
            activeOpacity={0.75}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#F3EAE5' }]}>
              <Users color={colors.textSecondary} size={19} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Followers Only</Text>
              <Text style={styles.rowSubtitle}>People who follow you</Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                viewer === 'followers' && styles.radioOuterSelected,
              ]}
            >
              {viewer === 'followers' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setViewer('close')}
            activeOpacity={0.75}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#DCFCE7' }]}>
              <Star color="#14532D" size={19} strokeWidth={2} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Close Friends</Text>
              <Text style={styles.rowSubtitle}>14 people · Edit list</Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                viewer === 'close' && styles.radioOuterSelected,
              ]}
            >
              {viewer === 'close' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* EXCLUSIONS */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>EXCLUSIONS</Text>
        <TouchableOpacity
          style={styles.singleCard}
          onPress={onOpenHideFrom}
          activeOpacity={0.75}
        >
          <View style={[styles.iconCircle, { backgroundColor: '#F7D4CE' }]}>
            <EyeOff color="#B91C1C" size={19} strokeWidth={2} />
          </View>
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>Hide story from</Text>
            <Text style={styles.rowSubtitle}>3 accounts hidden</Text>
          </View>
          <ChevronRight
            color={colors.textSecondary}
            size={18}
            strokeWidth={2}
          />
        </TouchableOpacity>

        {/* REPLIES & REACTIONS */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          REPLIES & REACTIONS
        </Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setAllowReplies((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Allow message replies</Text>
              <Text style={styles.rowSubtitle}>
                Viewers can reply to your story via DM
              </Text>
            </View>
            <View
              style={[styles.checkbox, allowReplies && styles.checkboxSelected]}
            >
              {allowReplies && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setAllowReactions((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Allow quick emoji reactions</Text>
              <Text style={styles.rowSubtitle}>
                Show reaction bar at the bottom of stories
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                allowReactions && styles.checkboxSelected,
              ]}
            >
              {allowReactions && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* SHARING & ARCHIVE */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          SHARING & ARCHIVE
        </Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setAllowReshare((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Allow resharing to stories</Text>
              <Text style={styles.rowSubtitle}>
                Mentioned people can add your story to theirs
              </Text>
            </View>
            <View
              style={[styles.checkbox, allowReshare && styles.checkboxSelected]}
            >
              {allowReshare && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setSaveArchive((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Save story to archive</Text>
              <Text style={styles.rowSubtitle}>
                Automatically keep stories after 24 hours
              </Text>
            </View>
            <View
              style={[styles.checkbox, saveArchive && styles.checkboxSelected]}
            >
              {saveArchive && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>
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
    paddingBottom: 28,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  sectionGap: {
    marginTop: 20,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  singleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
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
});
