import React, { useState } from 'react';
import {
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
  ArrowUpLeft,
  CheckCircle2,
  Contrast,
  Link2,
} from 'lucide-react-native';
import { colors } from '../../theme';

const RECENT_LINKS = [
  {
    id: 'l1',
    title: 'Portfolio & Prints',
    url: 'https://sophia.studio/prints',
    displayUrl: 'sophia.studio/prints',
  },
  {
    id: 'l2',
    title: 'Autumn Playlist',
    url: 'https://kanso.social/mix/autumn',
    displayUrl: 'kanso.social/mix/autumn',
  },
];

interface StoryLinkSettingsScreenProps {
  onBack?: () => void;
  onDone?: (url: string, label: string) => void;
}

export default function StoryLinkSettingsScreen({
  onBack,
  onDone,
}: StoryLinkSettingsScreenProps) {
  const [url, setUrl] = useState('https://kanso.social/journal/kyoto-light');
  const [label, setLabel] = useState('Read the Kyoto Journal');
  const [stickerStyle, setStickerStyle] = useState<'paper' | 'espresso' | 'terracotta'>('paper');
  const [urlFocused, setUrlFocused] = useState(false);
  const [labelFocused, setLabelFocused] = useState(false);

  const previewBg =
    stickerStyle === 'espresso'
      ? '#1F1916'
      : stickerStyle === 'terracotta'
        ? colors.primary
        : '#FFFFFF';
  const previewText =
    stickerStyle === 'paper' ? colors.primary : '#FFFFFF';
  const previewBorder =
    stickerStyle === 'paper' ? colors.border : 'transparent';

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
          <Text style={styles.headerTitle}>Link Sticker</Text>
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
            onPress={() => onDone?.(url, label)}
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
        {/* Sticker Preview Card */}
        <View style={styles.previewCard}>
          <Text style={styles.previewLabel}>STICKER PREVIEW</Text>
          <View
            style={[
              styles.previewPill,
              { backgroundColor: previewBg, borderColor: previewBorder },
            ]}
          >
            <Link2 color={previewText} size={15} strokeWidth={2.2} />
            <Text style={[styles.previewText, { color: previewText }]}>
              {label.trim() || 'Add link text'}
            </Text>
          </View>
        </View>

        {/* Destination URL */}
        <Text style={styles.fieldLabel}>Destination URL</Text>
        <View
          style={[styles.inputBox, urlFocused && styles.inputBoxFocused]}
        >
          <TextInput
            style={styles.input}
            value={url}
            onChangeText={setUrl}
            placeholder="https://"
            placeholderTextColor="#8F7872"
            autoCapitalize="none"
            keyboardType="url"
            onFocus={() => setUrlFocused(true)}
            onBlur={() => setUrlFocused(false)}
          />
          {url.startsWith('http') && (
            <CheckCircle2 color="#1E7F34" size={18} strokeWidth={2.2} />
          )}
        </View>
        <Text style={styles.helperText}>
          Safe link verified · Opens in in-app browser
        </Text>

        {/* Custom Sticker Text */}
        <Text style={[styles.fieldLabel, styles.fieldGap]}>
          Custom Sticker Text (optional)
        </Text>
        <View
          style={[styles.inputBox, labelFocused && styles.inputBoxFocused]}
        >
          <TextInput
            style={styles.input}
            value={label}
            onChangeText={setLabel}
            placeholder="Write sticker label..."
            placeholderTextColor="#8F7872"
            onFocus={() => setLabelFocused(true)}
            onBlur={() => setLabelFocused(false)}
          />
        </View>

        {/* Sticker Style */}
        <Text style={[styles.sectionLabel, styles.fieldGap]}>
          STICKER STYLE
        </Text>
        <View style={styles.stylesRow}>
          <TouchableOpacity
            style={[
              styles.styleBtn,
              styles.stylePaper,
              stickerStyle === 'paper' && styles.styleBtnSelected,
            ]}
            onPress={() => setStickerStyle('paper')}
            activeOpacity={0.85}
          >
            <Text style={styles.stylePaperText}>Warm Paper</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.styleBtn,
              styles.styleEspresso,
              stickerStyle === 'espresso' && styles.styleBtnDarkSelected,
            ]}
            onPress={() => setStickerStyle('espresso')}
            activeOpacity={0.85}
          >
            <Text style={styles.styleDarkText}>Espresso</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.styleBtn,
              styles.styleTerracotta,
              stickerStyle === 'terracotta' && styles.styleBtnDarkSelected,
            ]}
            onPress={() => setStickerStyle('terracotta')}
            activeOpacity={0.85}
          >
            <Text style={styles.styleDarkText}>Terracotta</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Links */}
        <Text style={[styles.sectionLabel, styles.fieldGap]}>RECENT LINKS</Text>
        <View style={styles.groupCard}>
          {RECENT_LINKS.map((item, idx) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.recentRow,
                idx !== RECENT_LINKS.length - 1 && styles.rowBorder,
              ]}
              onPress={() => {
                setUrl(item.url);
                setLabel(item.title);
              }}
              activeOpacity={0.75}
            >
              <View style={styles.recentInfo}>
                <Text style={styles.recentTitle}>{item.title}</Text>
                <Text style={styles.recentUrl}>{item.displayUrl}</Text>
              </View>
              <ArrowUpLeft
                color={colors.textSecondary}
                size={17}
                strokeWidth={2}
              />
            </TouchableOpacity>
          ))}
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
    paddingTop: 16,
    paddingBottom: 28,
  },
  previewCard: {
    backgroundColor: '#F2EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  previewLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  previewPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  previewText: {
    fontSize: 14,
    fontWeight: '700',
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  fieldGap: {
    marginTop: 18,
  },
  inputBox: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    gap: 8,
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    fontSize: 13.5,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  helperText: {
    marginTop: 6,
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 10,
  },
  stylesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  styleBtn: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stylePaper: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  styleBtnSelected: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  styleBtnDarkSelected: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  styleEspresso: {
    backgroundColor: '#1F1916',
  },
  styleTerracotta: {
    backgroundColor: colors.primary,
  },
  stylePaperText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  styleDarkText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  groupCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  recentRow: {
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
  recentInfo: {
    flex: 1,
    marginRight: 10,
  },
  recentTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  recentUrl: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
