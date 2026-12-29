import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Contrast, Moon } from 'lucide-react-native';
import { colors } from '../../theme';

interface NotificationPreferencesScreenProps {
  onBack?: () => void;
}

export default function NotificationPreferencesScreen({
  onBack,
}: NotificationPreferencesScreenProps) {
  const [quietMode, setQuietMode] = useState(false);
  const [likes, setLikes] = useState(true);
  const [comments, setComments] = useState(true);
  const [followers, setFollowers] = useState(true);
  const [messages, setMessages] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [productUpdates, setProductUpdates] = useState(false);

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
          <Text style={styles.headerTitle}>Notifications</Text>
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
        {/* Quiet Mode Card */}
        <TouchableOpacity
          style={styles.quietCard}
          onPress={() => setQuietMode((prev) => !prev)}
          activeOpacity={0.8}
        >
          <Moon color={colors.primary} size={20} strokeWidth={1.9} />
          <View style={styles.rowInfo}>
            <Text style={styles.quietTitle}>Quiet Mode (Pause All)</Text>
            <Text style={styles.rowSubtitle}>
              Silence push notifications from 10 PM to 7 AM
            </Text>
          </View>
          <View style={[styles.checkbox, quietMode && styles.checkboxSelected]}>
            {quietMode && (
              <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
            )}
          </View>
        </TouchableOpacity>

        {/* PUSH NOTIFICATIONS */}
        <Text style={styles.sectionLabel}>PUSH NOTIFICATIONS</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setLikes((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Likes & Reactions</Text>
              <Text style={styles.rowSubtitle}>From people you follow</Text>
            </View>
            <View style={[styles.checkbox, likes && styles.checkboxSelected]}>
              {likes && <Check color="#FFFFFF" size={14} strokeWidth={2.75} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setComments((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Comments & Replies</Text>
              <Text style={styles.rowSubtitle}>From everyone</Text>
            </View>
            <View style={[styles.checkbox, comments && styles.checkboxSelected]}>
              {comments && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setFollowers((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>New Followers</Text>
              <Text style={styles.rowSubtitle}>
                Follow requests & new followers
              </Text>
            </View>
            <View
              style={[styles.checkbox, followers && styles.checkboxSelected]}
            >
              {followers && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setMessages((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Direct Messages & Calls</Text>
              <Text style={styles.rowSubtitle}>
                Chats, voice notes & video calls
              </Text>
            </View>
            <View style={[styles.checkbox, messages && styles.checkboxSelected]}>
              {messages && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* EMAIL DIGESTS */}
        <Text style={[styles.sectionLabel, styles.sectionGap]}>
          EMAIL DIGESTS
        </Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={() => setWeeklySummary((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Weekly Creator Summary</Text>
              <Text style={styles.rowSubtitle}>
                Reach & top-performing posts
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                weeklySummary && styles.checkboxSelected,
              ]}
            >
              {weeklySummary && (
                <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => setProductUpdates((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Product & Feature Updates</Text>
              <Text style={styles.rowSubtitle}>New tools on Kanso</Text>
            </View>
            <View
              style={[
                styles.checkbox,
                productUpdates && styles.checkboxSelected,
              ]}
            >
              {productUpdates && (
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
  quietCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 22,
    gap: 10,
  },
  quietTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  sectionGap: {
    marginTop: 22,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowInfo: {
    flex: 1,
    marginRight: 12,
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rowSubtitle: {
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
});
