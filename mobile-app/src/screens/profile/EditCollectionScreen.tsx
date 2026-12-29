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
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Contrast,
  Pencil,
  Trash2,
} from 'lucide-react-native';
import { colors } from '../../theme';

const VISIBILITY_OPTIONS = [
  'Private (Only Me)',
  'Shared (Collaborators)',
  'Public',
] as const;

interface EditCollectionScreenProps {
  onBack?: () => void;
  onSave?: () => void;
  onDelete?: () => void;
  onToggleTheme?: () => void;
}

export default function EditCollectionScreen({
  onBack,
  onSave,
  onDelete,
  onToggleTheme,
}: EditCollectionScreenProps) {
  const [name, setName] = useState('Kyoto Trip');
  const [isFocused, setIsFocused] = useState(false);
  const [visIndex, setVisIndex] = useState(0);
  const [visOpen, setVisOpen] = useState(false);
  const [hasCollaborator, setHasCollaborator] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Collection</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.savePill}
            onPress={onSave ?? onBack}
            activeOpacity={0.85}
          >
            <Text style={styles.savePillText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Cover Photo */}
        <View style={styles.coverSection}>
          <TouchableOpacity style={styles.coverWrap} activeOpacity={0.85}>
            <Image
              source={require('../../../assets/feed_01.png')}
              style={styles.coverImage}
              resizeMode="cover"
            />
            <View style={styles.editBadge}>
              <Pencil color="#FFFFFF" size={13} strokeWidth={2.2} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.changeCoverText}>Change Cover Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Collection Name */}
        <Text style={styles.label}>Collection Name</Text>
        <TextInput
          style={[styles.input, isFocused && styles.inputFocused]}
          value={name}
          onChangeText={setName}
          placeholder="Collection name"
          placeholderTextColor={colors.textSecondary}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {/* Visibility */}
        <Text style={styles.label}>Visibility</Text>
        <View style={styles.selectWrap}>
          <TouchableOpacity
            style={[styles.dropdown, visOpen && styles.dropdownOpen]}
            onPress={() => setVisOpen((prev) => !prev)}
            activeOpacity={0.75}
          >
            <Text style={styles.dropdownText}>
              {VISIBILITY_OPTIONS[visIndex]}
            </Text>
            {visOpen ? (
              <ChevronUp color={colors.primary} size={18} />
            ) : (
              <ChevronDown color={colors.textSecondary} size={18} />
            )}
          </TouchableOpacity>

          {visOpen && (
            <View style={styles.dropdownMenu}>
              {VISIBILITY_OPTIONS.map((option, idx) => {
                const isSelected = visIndex === idx;
                return (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.dropdownOption,
                      idx > 0 && styles.dropdownOptionDivider,
                      isSelected && styles.dropdownOptionSelected,
                    ]}
                    onPress={() => {
                      setVisIndex(idx);
                      setVisOpen(false);
                    }}
                    activeOpacity={0.75}
                  >
                    <Text
                      style={[
                        styles.dropdownOptionText,
                        isSelected && styles.dropdownOptionTextSelected,
                      ]}
                    >
                      {option}
                    </Text>
                    {isSelected && (
                      <Check
                        color={colors.primary}
                        size={16}
                        strokeWidth={2.5}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        {/* Collaborator Card */}
        {hasCollaborator && (
          <View style={styles.collabCard}>
            <Image
              source={require('../../../assets/user_04.jpg')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.collabInfo}>
              <Text style={styles.collabName}>Sophia Wilson</Text>
              <Text style={styles.collabMeta}>
                Collaborator · Can add &amp; remove
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setHasCollaborator(false)}
              activeOpacity={0.7}
            >
              <Text style={styles.removeText}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Divider */}
        <View style={styles.divider} />

        {/* Delete Collection */}
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={onDelete ?? onBack}
          activeOpacity={0.8}
        >
          <Trash2 color="#A61B0F" size={17} strokeWidth={2} />
          <Text style={styles.deleteText}>Delete Collection</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  savePill: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  savePillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 32,
  },
  coverSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  coverWrap: {
    position: 'relative',
    marginBottom: 10,
  },
  coverImage: {
    width: 88,
    height: 98,
    borderRadius: 16,
  },
  editBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 28,
    height: 28,
    borderRadius: 999,
    backgroundColor: 'rgba(20, 16, 14, 0.85)',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeCoverText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  selectWrap: {
    marginBottom: 16,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  dropdownOpen: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  dropdownMenu: {
    marginTop: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  dropdownOptionDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  dropdownOptionSelected: {
    backgroundColor: '#FCEEE8',
  },
  dropdownOptionText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  dropdownOptionTextSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
  dropdownText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  collabCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  collabInfo: {
    flex: 1,
  },
  collabName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  collabMeta: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  removeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#A61B0F',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 20,
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FCE8E6',
    borderRadius: 12,
    paddingVertical: 13,
  },
  deleteText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#A61B0F',
  },
});
