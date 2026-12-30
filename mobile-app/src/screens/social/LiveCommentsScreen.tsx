import React, { useState } from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Eye, Gift, Pin, Shield, X } from 'lucide-react-native';
import { colors } from '../../theme';

interface LiveCommentsScreenProps {
  onClose?: () => void;
  onOpenAudience?: () => void;
  onOpenModerators?: () => void;
  onOpenGifts?: () => void;
}

const INITIAL_COMMENTS = [
  {
    id: 'c1',
    handle: '@sophia.lin',
    role: 'Mod',
    text: 'Welcome everyone! Drop your grind size questions below.',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: 'c2',
    handle: '@danielcho',
    text: 'That bloom looks super even! What kettle are you using?',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: 'c3',
    handle: '@oliviabrooks',
    text: 'Greetings from Kyoto! Loving the morning light.',
    avatar: require('../../../assets/user_02.jpg'),
  },
];

export default function LiveCommentsScreen({
  onClose,
  onOpenAudience,
  onOpenModerators,
  onOpenGifts,
}: LiveCommentsScreenProps) {
  const [message, setMessage] = useState('');

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <Image
        source={require('../../../assets/feed_01.png')}
        style={styles.bgImage}
        resizeMode="cover"
      />
      <View style={styles.overlay} />

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <View style={styles.hostPill}>
              <Image
                source={require('../../../assets/user_01.jpg')}
                style={styles.hostAvatar}
              />
              <Text style={styles.hostName}>Alex Rivera</Text>
              <View style={styles.liveBadge}>
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            </View>

            <View style={styles.topRight}>
              <TouchableOpacity
                style={styles.viewerPill}
                onPress={onOpenAudience}
                activeOpacity={0.75}
                accessibilityLabel="Open live audience"
              >
                <Eye color="#FFFFFF" size={14} />
                <Text style={styles.viewerText}>348</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={onClose}
                activeOpacity={0.75}
                accessibilityLabel="Close live"
              >
                <X color="#FFFFFF" size={18} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom Comments Stack */}
          <View style={styles.bottomSection}>
            <View style={styles.pinnedCard}>
              <View style={styles.pinnedHeader}>
                <Pin color="#E88B72" size={13} />
                <Text style={styles.pinnedLabel}>Pinned by Host</Text>
              </View>
              <Text style={styles.pinnedText}>
                Today&apos;s recipe: 18g Ethiopian beans, 300ml water at 93°C.
              </Text>
            </View>

            <View style={styles.commentsList}>
              {INITIAL_COMMENTS.map((c) => (
                <View key={c.id} style={styles.commentCard}>
                  <Image source={c.avatar} style={styles.commentAvatar} />
                  <View style={styles.commentBody}>
                    <Text style={styles.commentHandle}>
                      <Text style={c.role ? styles.modHandle : undefined}>
                        {c.handle}
                      </Text>
                      {c.role ? (
                        <Text style={styles.roleTag}>
                          {' \u00B7 '}
                          {c.role}
                        </Text>
                      ) : null}
                    </Text>
                    <Text style={styles.commentText}>{c.text}</Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Input Bar */}
            <View style={styles.composerRow}>
              <TextInput
                style={styles.input}
                value={message}
                onChangeText={setMessage}
                placeholder="Say something..."
                placeholderTextColor="rgba(255,255,255,0.6)"
              />

              <TouchableOpacity
                style={styles.actionCircle}
                onPress={onOpenGifts}
                activeOpacity={0.75}
                accessibilityLabel="Send gift"
              >
                <Gift color="#E88B72" size={18} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionCircle}
                onPress={onOpenModerators}
                activeOpacity={0.75}
                accessibilityLabel="Moderation"
              >
                <Shield color="#FFFFFF" size={18} />
              </TouchableOpacity>
            </View>
          </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#120C08',
    overflow: 'hidden',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(18, 12, 8, 0.36)',
    zIndex: 1,
  },
  safeArea: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
  },
  hostPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 5,
    paddingRight: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(20, 14, 10, 0.72)',
  },
  hostAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  hostName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  liveBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  viewerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(20, 14, 10, 0.72)',
  },
  viewerText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(20, 14, 10, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    gap: 8,
  },
  pinnedCard: {
    backgroundColor: 'rgba(20, 14, 10, 0.78)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(232, 139, 114, 0.55)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 3,
  },
  pinnedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pinnedLabel: {
    color: '#E88B72',
    fontSize: 11,
    fontWeight: '700',
  },
  pinnedText: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 17,
  },
  commentsList: {
    gap: 7,
  },
  commentCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: 'rgba(20, 14, 10, 0.68)',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  commentAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginTop: 1,
  },
  commentBody: {
    flex: 1,
    gap: 1,
  },
  commentHandle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  modHandle: {
    color: '#5EEAD4',
  },
  roleTag: {
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '500',
  },
  commentText: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 12,
    lineHeight: 16,
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  input: {
    flex: 1,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    backgroundColor: 'rgba(20, 14, 10, 0.72)',
    paddingHorizontal: 16,
    color: '#FFFFFF',
    fontSize: 13,
  },
  actionCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(20, 14, 10, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
