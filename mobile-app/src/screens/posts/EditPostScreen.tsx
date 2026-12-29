import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Accessibility,
  ChevronRight,
  Contrast,
  MapPin,
  UserPlus,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface EditPostScreenProps {
  onCancel?: () => void;
  onSave?: (caption: string) => void;
  onTagPeople?: () => void;
}

export default function EditPostScreen({
  onCancel,
  onSave,
  onTagPeople,
}: EditPostScreenProps) {
  const [caption, setCaption] = useState(
    'Early morning light along the quiet wooden lanes of Higashiyama before the city wakes up. #kyoto #minimalism',
  );
  const [isFocused, setIsFocused] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel} activeOpacity={0.7}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Edit Post</Text>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={() => onSave?.(caption)}
            activeOpacity={0.85}
          >
            <Text style={styles.saveBtnText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Caption Card */}
        <View
          style={[styles.captionCard, isFocused && styles.captionCardFocused]}
        >
          <Image
            source={require('../../../assets/feed_02.png')}
            style={styles.thumb}
            resizeMode="cover"
          />
          <TextInput
            style={styles.captionInput}
            value={caption}
            onChangeText={setCaption}
            multiline
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Write a caption..."
            placeholderTextColor="#8F7872"
          />
        </View>

        {/* Options Card */}
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onTagPeople}
            activeOpacity={0.75}
          >
            <MapPin color={colors.textSecondary} size={19} strokeWidth={1.9} />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Location</Text>
              <Text style={styles.rowSubtitle}>Higashiyama, Kyoto</Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, styles.rowBorder]}
            onPress={onTagPeople}
            activeOpacity={0.75}
          >
            <UserPlus
              color={colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Tag People</Text>
              <Text style={styles.rowSubtitle}>
                @sophia.studio, @daniel.roast
              </Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.row} activeOpacity={0.75}>
            <Accessibility
              color={colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>Alt Text</Text>
              <Text style={styles.rowSubtitle}>
                Quiet stone lane in Kyoto at dawn
              </Text>
            </View>
            <ChevronRight
              color={colors.textSecondary}
              size={18}
              strokeWidth={2}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.helperText}>
          Edited posts display an "Edited" label next to the timestamp. Media
          order cannot be changed after publishing.
        </Text>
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
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  cancelText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  saveBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  captionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 12,
    gap: 12,
    marginBottom: 16,
  },
  captionCardFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 10,
  },
  captionInput: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.textPrimary,
    padding: 0,
    minHeight: 72,
    textAlignVertical: 'top',
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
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
  helperText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
});
