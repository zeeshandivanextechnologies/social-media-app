import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface DraftPreviewScreenProps {
  onBack?: () => void;
  onEdit?: () => void;
  onDiscard?: () => void;
  onPublish?: () => void;
}

export default function DraftPreviewScreen({
  onBack,
  onEdit,
  onDiscard,
  onPublish,
}: DraftPreviewScreenProps) {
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
          <Text style={styles.headerTitle}>Draft Preview</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={onEdit}
            activeOpacity={0.8}
          >
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Row */}
        <View style={styles.statusRow}>
          <View style={styles.statusPill}>
            <Text style={styles.statusText}>Saved Draft · Not Published</Text>
          </View>
          <Text style={styles.audienceText}>Everyone</Text>
        </View>

        {/* Post Preview Card */}
        <View style={styles.postCard}>
          <View style={styles.authorRow}>
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.authorName}>Alex Morgan</Text>
              <Text style={styles.locationText}>Tokyo, Japan</Text>
            </View>
          </View>

          <Image
            source={require('../../../assets/feed_01.png')}
            style={styles.postImage}
            resizeMode="cover"
          />

          <View style={styles.captionBody}>
            <Text style={styles.captionText}>
              <Text style={styles.bold}>alex.morgan</Text> Warm oak, diffused
              afternoon light, and zero visual clutter. #interiordesign #kanso
            </Text>
            <Text style={styles.taggedText}>Tagged: @sophia.studio</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.discardBtn}
          onPress={onDiscard}
          activeOpacity={0.8}
        >
          <Text style={styles.discardText}>Discard Draft</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.publishBtn}
          onPress={onPublish}
          activeOpacity={0.85}
        >
          <Text style={styles.publishText}>Publish Now</Text>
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
    gap: 6,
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
  editBtn: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  editBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  statusPill: {
    backgroundColor: '#FBF4C8',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#6D350A',
  },
  audienceText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  postCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  locationText: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  postImage: {
    width: '100%',
    aspectRatio: 1,
  },
  captionBody: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 4,
  },
  captionText: {
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.textPrimary,
  },
  bold: {
    fontWeight: '700',
  },
  taggedText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  discardBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discardText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  publishBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
