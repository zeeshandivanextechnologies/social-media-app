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
import { ArrowLeft, Contrast, Trash2, X } from 'lucide-react-native';
import { colors } from '../../theme';

interface StoryItem {
  id: string;
  date: string;
  image: any;
}

const INITIAL_SELECTED: StoryItem[] = [
  { id: '1', date: 'Dec 24', image: require('../../../assets/onboarding_03.png') },
  { id: '2', date: 'Dec 19', image: require('../../../assets/feed_02.png') },
  { id: '3', date: 'Dec 10', image: require('../../../assets/feed_01.png') },
  { id: '4', date: 'Dec 02', image: require('../../../assets/feed_01.png') },
];

interface EditHighlightScreenProps {
  onBack?: () => void;
  onDone?: () => void;
  onDelete?: () => void;
}

export default function EditHighlightScreen({
  onBack,
  onDone,
  onDelete,
}: EditHighlightScreenProps) {
  const [title, setTitle] = useState('Morning Rituals');
  const [isFocused, setIsFocused] = useState(false);
  const [activeTab, setActiveTab] = useState<'selected' | 'add'>('selected');
  const [selected, setSelected] = useState(INITIAL_SELECTED);

  const removeStory = (id: string) => {
    setSelected((prev) => prev.filter((item) => item.id !== id));
  };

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
          <Text style={styles.headerTitle}>Edit Highlight</Text>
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
            style={styles.doneBtn}
            onPress={onDone}
            activeOpacity={0.85}
          >
            <Text style={styles.doneText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cover & Title Card */}
        <View style={styles.coverCard}>
          <View style={styles.coverRing}>
            <Image
              source={require('../../../assets/onboarding_03.png')}
              style={styles.coverImage}
              resizeMode="cover"
            />
          </View>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.editCoverText}>Edit cover</Text>
          </TouchableOpacity>

          <View style={styles.labelRow}>
            <Text style={styles.fieldLabel}>Title</Text>
            <Text style={styles.charCount}>{title.length}/30</Text>
          </View>

          <View
            style={[styles.inputBox, isFocused && styles.inputBoxFocused]}
          >
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={(text) => setTitle(text.slice(0, 30))}
              placeholder="Highlight name..."
              placeholderTextColor="#8F7872"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
          </View>
        </View>

        {/* Segmented Tabs */}
        <View style={styles.segmentWrap}>
          <TouchableOpacity
            style={[
              styles.segmentTab,
              activeTab === 'selected' && styles.segmentTabActive,
            ]}
            onPress={() => setActiveTab('selected')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === 'selected' && styles.segmentTextActive,
              ]}
            >
              Selected ({selected.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentTab,
              activeTab === 'add' && styles.segmentTabActive,
            ]}
            onPress={() => setActiveTab('add')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === 'add' && styles.segmentTextActive,
              ]}
            >
              Add stories
            </Text>
          </TouchableOpacity>
        </View>

        {/* 3-Column Portrait Grid */}
        <View style={styles.grid}>
          {selected.map((item) => (
            <View key={item.id} style={styles.gridItem}>
              <Image
                source={item.image}
                style={styles.gridImage}
                resizeMode="cover"
              />
              <TouchableOpacity
                style={styles.removeCircle}
                onPress={() => removeStory(item.id)}
                activeOpacity={0.8}
                accessibilityLabel="Remove story"
              >
                <X color="#FFFFFF" size={12} strokeWidth={2.5} />
              </TouchableOpacity>
              <View style={styles.dateBadge}>
                <Text style={styles.dateText}>{item.date}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Delete Highlight Button */}
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={onDelete}
          activeOpacity={0.8}
        >
          <Trash2 color="#B91C1C" size={17} strokeWidth={2} />
          <Text style={styles.deleteText}>Delete Highlight</Text>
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
  doneBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  doneText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  coverCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    alignItems: 'center',
  },
  coverRing: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 1.5,
    borderColor: colors.primary,
    padding: 3,
    marginBottom: 8,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    borderRadius: 38,
  },
  editCoverText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 12,
  },
  labelRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  charCount: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  inputBox: {
    width: '100%',
    height: 44,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  segmentWrap: {
    flexDirection: 'row',
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 3,
    marginBottom: 14,
  },
  segmentTab: {
    flex: 1,
    height: 36,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentTabActive: {
    backgroundColor: '#FFFFFF',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  segmentTextActive: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 20,
  },
  gridItem: {
    width: '32%',
    aspectRatio: 0.72,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#EAE1DC',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  removeCircle: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateBadge: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  dateText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  deleteBtn: {
    height: 46,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  deleteText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#B91C1C',
  },
});
