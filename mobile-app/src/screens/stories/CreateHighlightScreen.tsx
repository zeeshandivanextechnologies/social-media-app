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
import { Camera, Check, Contrast, X } from 'lucide-react-native';
import { colors } from '../../theme';

const ARCHIVE_STORIES = [
  { id: '1', date: 'Dec 24', image: require('../../../assets/feed_02.png') },
  { id: '2', date: 'Dec 18', image: require('../../../assets/onboarding_03.png') },
  { id: '3', date: 'Dec 12', image: require('../../../assets/feed_01.png') },
  { id: '4', date: 'Dec 08', image: require('../../../assets/feed_01.png') },
  { id: '5', date: 'Nov 29', image: require('../../../assets/feed_02.png') },
  { id: '6', date: 'Nov 14', image: require('../../../assets/onboarding_03.png') },
];

interface CreateHighlightScreenProps {
  onClose?: () => void;
  onCreate?: () => void;
}

export default function CreateHighlightScreen({
  onClose,
  onCreate,
}: CreateHighlightScreenProps) {
  const [title, setTitle] = useState('Kyoto Autumn');
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(['1', '2', '4']);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Close"
          >
            <X color={colors.textPrimary} size={22} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Highlight</Text>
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
            style={styles.createBtn}
            onPress={onCreate}
            activeOpacity={0.85}
          >
            <Text style={styles.createText}>Create</Text>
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
          <View style={styles.coverWrap}>
            <View style={styles.coverRing}>
              <Image
                source={require('../../../assets/feed_02.png')}
                style={styles.coverImage}
                resizeMode="cover"
              />
            </View>
            <TouchableOpacity style={styles.cameraBadge} activeOpacity={0.8}>
              <Camera color="#FFFFFF" size={14} strokeWidth={2.2} />
            </TouchableOpacity>
          </View>

          <View style={styles.labelRow}>
            <Text style={styles.fieldLabel}>Highlight Title</Text>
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

        {/* Archive Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Select from archive</Text>
          <View style={styles.selectedPill}>
            <Text style={styles.selectedText}>
              {selectedIds.length} selected
            </Text>
          </View>
        </View>

        {/* 3-Column Portrait Grid */}
        <View style={styles.grid}>
          {ARCHIVE_STORIES.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.gridItem, isSelected && styles.gridItemSelected]}
                onPress={() => toggleSelect(item.id)}
                activeOpacity={0.85}
              >
                <Image
                  source={item.image}
                  style={styles.gridImage}
                  resizeMode="cover"
                />
                <View style={styles.dateBadge}>
                  <Text style={styles.dateText}>{item.date}</Text>
                </View>
                <View
                  style={[
                    styles.checkCircle,
                    isSelected && styles.checkCircleSelected,
                  ]}
                >
                  {isSelected && (
                    <Check color="#FFFFFF" size={12} strokeWidth={2.75} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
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
  createBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  createText: {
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
    marginBottom: 18,
    alignItems: 'center',
  },
  coverWrap: {
    width: 84,
    height: 84,
    marginBottom: 14,
  },
  coverRing: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 1.5,
    borderColor: colors.primary,
    padding: 3,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    borderRadius: 38,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: '#FCF2EB',
    alignItems: 'center',
    justifyContent: 'center',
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  selectedPill: {
    backgroundColor: '#9BF3E8',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  selectedText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0E4E47',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  gridItem: {
    width: '32%',
    aspectRatio: 0.72,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#EAE1DC',
  },
  gridItemSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  dateBadge: {
    position: 'absolute',
    top: 6,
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
  checkCircle: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(31, 27, 23, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});
