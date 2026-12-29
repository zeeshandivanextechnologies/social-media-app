import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast, Plus, Video } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface GroupChatScreenProps {
  onBack?: () => void;
  onOpenDetails?: () => void;
  onToggleTheme?: () => void;
}

export default function GroupChatScreen({
  onBack,
  onOpenDetails,
  onToggleTheme,
}: GroupChatScreenProps) {
  const [selectedVote, setSelectedVote] = useState<'opt1' | 'opt2'>('opt1');
  const [message, setMessage] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [sentMessages, setSentMessages] = useState<string[]>([]);

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setSentMessages((prev) => [...prev, trimmed]);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onBack}
              activeOpacity={0.7}
              accessibilityLabel="Back"
            >
              <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
              onPress={onOpenDetails}
              activeOpacity={0.75}
            >
              <View style={styles.groupBadge}>
                <Text style={styles.groupInitials}>KC</Text>
              </View>
              <View>
                <Text style={styles.groupName}>Kyoto Trip Crew</Text>
                <Text style={styles.groupMeta}>4 members · 2 online</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onToggleTheme}
              activeOpacity={0.7}
            >
              <Contrast color={colors.textPrimary} size={19} strokeWidth={1.75} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <Video color={colors.textPrimary} size={20} strokeWidth={1.75} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Message 1: Olivia */}
          <View style={styles.incomingRow}>
            <Image
              source={require('../../../assets/user_02.jpg')}
              style={styles.miniAvatar}
              resizeMode="cover"
            />
            <View style={styles.incomingBubble}>
              <Text style={styles.senderAccent}>Olivia</Text>
              <Text style={styles.incomingText}>
                Should we book the early 7 AM train to Arashiyama?
              </Text>
            </View>
          </View>

          {/* Interactive Group Poll Card */}
          <View style={styles.pollCard}>
            <View style={styles.pollHeader}>
              <Text style={styles.pollLabel}>GROUP POLL</Text>
              <Text style={styles.pollVotes}>3/4 voted</Text>
            </View>

            <Text style={styles.pollQuestion}>
              Arashiyama morning departure?
            </Text>

            <TouchableOpacity
              style={[
                styles.pollOption,
                selectedVote === 'opt1' && styles.pollOptionSelected,
              ]}
              onPress={() => setSelectedVote('opt1')}
              activeOpacity={0.85}
            >
              <Text style={styles.pollOptionText}>
                07:00 AM (Beat the crowds)
              </Text>
              <Text
                style={[
                  styles.pollCount,
                  selectedVote === 'opt1' && styles.pollCountSelected,
                ]}
              >
                {selectedVote === 'opt1' ? 2 : 1}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.pollOption,
                selectedVote === 'opt2' && styles.pollOptionSelected,
              ]}
              onPress={() => setSelectedVote('opt2')}
              activeOpacity={0.85}
            >
              <Text style={styles.pollOptionText}>08:30 AM (Coffee first)</Text>
              <Text
                style={[
                  styles.pollCount,
                  selectedVote === 'opt2' && styles.pollCountSelected,
                ]}
              >
                {selectedVote === 'opt2' ? 2 : 1}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Message 2: Daniel */}
          <View style={styles.incomingRow}>
            <Image
              source={require('../../../assets/user_03.jpg')}
              style={styles.miniAvatar}
              resizeMode="cover"
            />
            <View style={styles.incomingBubble}>
              <Text style={styles.senderTeal}>Daniel</Text>
              <Text style={styles.incomingText}>
                <Text style={styles.mentionText}>@alex.morgan </Text>
                bring your extra film roll, we can grab pour-over at 6:30!
              </Text>
            </View>
          </View>

          {/* Live Sent Messages */}
          {sentMessages.map((msg, i) => (
            <View key={i} style={styles.outgoingBlock}>
              <View style={styles.outgoingBubble}>
                <Text style={styles.outgoingText}>{msg}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Bottom Composer */}
        <View style={styles.composerBar}>
          <TouchableOpacity style={styles.plusCircle} activeOpacity={0.8}>
            <Plus color={colors.textPrimary} size={18} strokeWidth={2} />
          </TouchableOpacity>

          <View
            style={[
              styles.inputBox,
              isInputFocused && styles.inputBoxFocused,
            ]}
          >
            <TextInput
              style={styles.input}
              value={message}
              onChangeText={setMessage}
              placeholder="Message Kyoto Trip Crew..."
              placeholderTextColor="#6B7280"
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              onSubmitEditing={handleSend}
            />
          </View>

          <TouchableOpacity
            style={styles.sendPill}
            onPress={handleSend}
            activeOpacity={0.85}
          >
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  header: {
    height: 58,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
  },
  groupBadge: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: '#86F2E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupInitials: {
    fontSize: 13,
    fontWeight: '700',
    color: '#006A61',
  },
  groupName: {
    ...typography.button,
    color: colors.textPrimary,
  },
  groupMeta: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  incomingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.xs,
    maxWidth: '88%',
  },
  miniAvatar: {
    width: 26,
    height: 26,
    borderRadius: radius.full,
  },
  incomingBubble: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 2,
    flexShrink: 1,
  },
  senderAccent: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  senderTeal: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006A61',
  },
  incomingText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  mentionText: {
    fontWeight: '600',
    color: colors.primary,
  },
  pollCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: spacing.md,
    gap: spacing.sm,
  },
  pollHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pollLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: '#006A61',
  },
  pollVotes: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
  pollQuestion: {
    ...typography.button,
    fontSize: 15,
    color: colors.textPrimary,
  },
  pollOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  pollOptionSelected: {
    backgroundColor: '#F9E1DA',
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  pollOptionText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  pollCount: {
    ...typography.mono,
    fontSize: 12,
    color: colors.textSecondary,
  },
  pollCountSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
  outgoingBlock: {
    alignItems: 'flex-end',
  },
  outgoingBubble: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    borderBottomRightRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: '80%',
  },
  outgoingText: {
    ...typography.body,
    color: '#FFFFFF',
  },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  plusCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: '#F6ECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputBox: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    ...typography.body,
    color: colors.textPrimary,
    padding: 0,
  },
  sendPill: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
  },
  sendText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
});
