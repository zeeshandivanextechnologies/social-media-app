import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast, Paperclip, Send } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface SupportTicketDetailScreenProps {
  onBack?: () => void;
}

export default function SupportTicketDetailScreen({
  onBack,
}: SupportTicketDetailScreenProps) {
  const [reply, setReply] = useState('');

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
          <Text style={styles.headerTitle}>Ticket #KNS-4821</Text>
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
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>In Progress</Text>
            </View>
            <Text style={styles.categoryText}>Payments &amp; Payouts</Text>
          </View>
          <Text style={styles.summaryTitle}>
            Payout verification pending for December
          </Text>
          <Text style={styles.summaryMeta}>
            Opened Dec 27, 2026 {'\u00B7'} Assigned to Maya (Support)
          </Text>
        </View>

        {/* User Bubble */}
        <View style={styles.userBubble}>
          <Text style={styles.userText}>
            Hi team, my December creator payout has been stuck in &quot;Pending
            Verification&quot; for 3 days even though my bank details are
            verified.
          </Text>
          <Text style={styles.userTime}>
            You {'\u00B7'} Dec 27, 10:15 AM
          </Text>
        </View>

        {/* Support Bubble */}
        <View style={styles.supportBubble}>
          <View style={styles.supportHeader}>
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.avatar}
            />
            <Text style={styles.supportName}>
              Maya {'\u00B7'} Kanso Support
            </Text>
          </View>
          <Text style={styles.supportText}>
            Thanks for reaching out! We spotted a tax-form sync delay on your
            payout batch and have refreshed it. Your transfer is now queued for
            today&apos;s settlement window.
          </Text>
          <Text style={styles.supportTime}>2 hours ago</Text>
        </View>
      </ScrollView>

      <View style={styles.composer}>
        <TouchableOpacity style={styles.attachBtn} activeOpacity={0.7}>
          <Paperclip color={colors.textPrimary} size={19} />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          value={reply}
          onChangeText={setReply}
          placeholder="Write a reply..."
          placeholderTextColor={colors.textSecondary}
        />
        <TouchableOpacity
          style={styles.sendBtn}
          activeOpacity={0.85}
          onPress={() => setReply('')}
          accessibilityLabel="Send reply"
        >
          <Send color="#FFFFFF" size={17} />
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
    fontVariant: ['tabular-nums'],
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 24,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 6,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  statusBadge: {
    backgroundColor: '#E1F0FF',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4E89',
  },
  categoryText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  summaryMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  userBubble: {
    alignSelf: 'flex-end',
    maxWidth: '84%',
    backgroundColor: '#98F5E1',
    borderRadius: 16,
    padding: 14,
    gap: 6,
  },
  userText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#0D5C54',
  },
  userTime: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0D5C54',
  },
  supportBubble: {
    alignSelf: 'flex-start',
    maxWidth: '86%',
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 8,
  },
  supportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  supportName: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  supportText: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textPrimary,
  },
  supportTime: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  attachBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    fontSize: 14,
    color: colors.textPrimary,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
