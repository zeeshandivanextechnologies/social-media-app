import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Contrast,
  Folder,
  Library,
  Music,
  X,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface SaveAudioScreenProps {
  audioTitle?: string;
  artistName?: string;
  durationLabel?: string;
  coverUri?: string | null;
  backgroundUri?: string | null;
  onClose?: () => void;
  onDone?: () => void;
  onViewSaved?: () => void;
}

interface FolderItem {
  id: string;
  label: string;
}

export default function SaveAudioScreen({
  audioTitle = 'Original Audio',
  artistName = 'Kanso Creator',
  durationLabel = '0:30',
  coverUri = null,
  backgroundUri = null,
  onClose,
  onDone,
  onViewSaved,
}: SaveAudioScreenProps) {
  const [folderList, setFolderList] = useState<FolderItem[]>([
    { id: 'all', label: 'All Saved Sounds' },
  ]);
  const [selectedFolders, setSelectedFolders] = useState<string[]>(['all']);
  const [addingFolder, setAddingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  const toggleFolder = (id: string) => {
    setSelectedFolders((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddFolder = () => {
    const trimmed = newFolderName.trim();
    if (!trimmed) {
      setAddingFolder(false);
      return;
    }
    const id = `folder_${Date.now()}`;
    setFolderList((prev) => [...prev, { id, label: trimmed }]);
    setSelectedFolders((prev) => [...prev, id]);
    setNewFolderName('');
    setAddingFolder(false);
  };

  return (
    <View style={styles.root}>
      {/* Background Media */}
      {backgroundUri ? (
        <Image
          source={{ uri: backgroundUri }}
          style={styles.bgImage}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.bgImage, { backgroundColor: '#1F1B17' }]} />
      )}
      <View style={styles.dimLayer} />

      <SafeAreaView style={styles.overlay} edges={['bottom']}>
        <View style={styles.sheet}>
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>Save Audio</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity
                style={styles.iconBtn}
                activeOpacity={0.7}
                accessibilityLabel="Toggle theme"
              >
                <Contrast
                  color={colors.textPrimary}
                  size={20}
                  strokeWidth={1.85}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={onClose}
                activeOpacity={0.7}
                accessibilityLabel="Close"
              >
                <X color={colors.textPrimary} size={20} strokeWidth={2} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Track Mini Card */}
          <View style={styles.trackCard}>
            {coverUri ? (
              <Image
                source={{ uri: coverUri }}
                style={styles.cover}
                resizeMode="cover"
              />
            ) : (
              <View
                style={[
                  styles.cover,
                  {
                    backgroundColor: '#2A231F',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                ]}
              >
                <Music color="#FFFFFF" size={20} strokeWidth={1.8} />
              </View>
            )}
            <View style={styles.trackInfo}>
              <Text style={styles.trackTitle} numberOfLines={1}>
                {audioTitle}
              </Text>
              <Text style={styles.trackMeta} numberOfLines={1}>
                {artistName} · {durationLabel}
              </Text>
            </View>
            <Bookmark
              color={colors.primary}
              fill={colors.primary}
              size={20}
              strokeWidth={2}
            />
          </View>

          {/* Saved Banner */}
          <View style={styles.savedBanner}>
            <CheckCircle2 color="#14532D" size={16} strokeWidth={2.2} />
            <Text style={styles.savedText}>Audio saved to your library</Text>
          </View>

          {/* Add to Folder */}
          <View style={styles.folderHeader}>
            <Text style={styles.sectionLabel}>ADD TO FOLDER</Text>
            <TouchableOpacity
              onPress={() => setAddingFolder((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Text style={styles.newFolderText}>+ New folder</Text>
            </TouchableOpacity>
          </View>

          {addingFolder ? (
            <View
              style={{
                flexDirection: 'row',
                gap: 8,
                marginBottom: 10,
                alignItems: 'center',
              }}
            >
              <TextInput
                value={newFolderName}
                onChangeText={setNewFolderName}
                placeholder="Folder name..."
                placeholderTextColor="#9CA3AF"
                autoFocus
                onSubmitEditing={handleAddFolder}
                style={{
                  flex: 1,
                  height: 40,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: colors.border,
                  backgroundColor: '#FFFFFF',
                  paddingHorizontal: 12,
                  fontSize: 13.5,
                  color: colors.textPrimary,
                }}
              />
              <TouchableOpacity
                onPress={handleAddFolder}
                activeOpacity={0.85}
                style={{
                  height: 40,
                  paddingHorizontal: 14,
                  borderRadius: 10,
                  backgroundColor: colors.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>
                  Add
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}

          <View style={styles.groupCard}>
            {folderList.map((folder, index) => {
              const isSelected = selectedFolders.includes(folder.id);
              const isLast = index === folderList.length - 1;
              return (
                <TouchableOpacity
                  key={folder.id}
                  style={[styles.row, !isLast && styles.rowBorder]}
                  onPress={() => toggleFolder(folder.id)}
                  activeOpacity={0.75}
                >
                  {folder.id === 'all' ? (
                    <Library color={colors.primary} size={18} strokeWidth={2} />
                  ) : (
                    <Folder color={colors.textSecondary} size={18} strokeWidth={2} />
                  )}
                  <Text style={styles.rowTitle}>{folder.label}</Text>
                  <View
                    style={[
                      styles.checkbox,
                      isSelected && styles.checkboxSelected,
                    ]}
                  >
                    {isSelected && (
                      <Check color="#FFFFFF" size={14} strokeWidth={2.75} />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Footer Buttons */}
          <View style={styles.footerRow}>
            <TouchableOpacity
              style={styles.viewBtn}
              onPress={onViewSaved}
              activeOpacity={0.8}
            >
              <Text style={styles.viewBtnText}>View Saved</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.doneBtn}
              onPress={onDone}
              activeOpacity={0.85}
            >
              <Text style={styles.doneBtnText}>Done</Text>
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
    backgroundColor: '#1F1B17',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  dimLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(31, 27, 23, 0.45)',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFF8F5',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 20,
  },
  handle: {
    alignSelf: 'center',
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D9B8B0',
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
  },
  trackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 10,
    gap: 12,
    marginBottom: 12,
  },
  cover: {
    width: 46,
    height: 46,
    borderRadius: 8,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  trackMeta: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#DCFCE7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  savedText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#14532D',
  },
  folderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  newFolderText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 10,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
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
  footerRow: {
    flexDirection: 'row',
    gap: 10,
  },
  viewBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  doneBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
