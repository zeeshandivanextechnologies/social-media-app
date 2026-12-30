import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Check, ChevronDown, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface GoLiveSettingsScreenProps {
  onBack?: () => void;
  onSave?: () => void;
}

const AUDIENCES = ['Public', 'Followers', 'Practice'] as const;

export default function GoLiveSettingsScreen({
  onBack,
  onSave,
}: GoLiveSettingsScreenProps) {
  const [title, setTitle] = useState('Morning Pour-Over & Q&A');
  const [audience, setAudience] =
    useState<(typeof AUDIENCES)[number]>('Public');
  const [guestRequests, setGuestRequests] = useState(true);
  const [liveGifts, setLiveGifts] = useState(true);
  const [saveReplay, setSaveReplay] = useState(true);
  const [lowLatency, setLowLatency] = useState(false);

  const controls = [
    {
      id: 'guests',
      title: 'Allow Guest Requests',
      subtitle: 'Viewers can request to join video',
      checked: guestRequests,
      toggle: () => setGuestRequests((p) => !p),
    },
    {
      id: 'gifts',
      title: 'Enable Live Gifts',
      subtitle: 'Receive creator badges and tips',
      checked: liveGifts,
      toggle: () => setLiveGifts((p) => !p),
    },
    {
      id: 'replay',
      title: 'Save Replay Automatically',
      subtitle: 'Publish archive after stream ends',
      checked: saveReplay,
      toggle: () => setSaveReplay((p) => !p),
    },
    {
      id: 'latency',
      title: 'Ultra-Low Latency',
      subtitle: 'Faster chat sync, uses more data',
      checked: lowLatency,
      toggle: () => setLowLatency((p) => !p),
    },
  ];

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
          <Text style={styles.headerTitle}>Go Live Settings</Text>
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
        {/* Stream Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Stream Details</Text>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Broadcast Title</Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={setTitle}
              placeholder="Enter stream title"
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Topic Category</Text>
            <TouchableOpacity style={styles.dropdown} activeOpacity={0.75}>
              <Text style={styles.dropdownText}>Coffee &amp; Lifestyle</Text>
              <ChevronDown color={colors.textSecondary} size={18} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Audience & Access */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Audience &amp; Access</Text>

          <View style={styles.segmentedRow}>
            {AUDIENCES.map((item) => {
              const active = audience === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.segmentBtn,
                    active && styles.segmentBtnActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setAudience(item)}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      active && styles.segmentTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.helperText}>
            Practice mode lets you test audio and lighting privately before
            notifying followers.
          </Text>
        </View>

        {/* Interactive Controls */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Interactive Controls</Text>

          <View style={styles.controlsList}>
            {controls.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.controlRow}
                activeOpacity={0.75}
                onPress={item.toggle}
              >
                <View style={styles.controlInfo}>
                  <Text style={styles.controlTitle}>{item.title}</Text>
                  <Text style={styles.controlSubtitle}>{item.subtitle}</Text>
                </View>

                <View
                  style={[
                    styles.checkbox,
                    item.checked && styles.checkboxChecked,
                  ]}
                >
                  {item.checked && (
                    <Check color="#FFFFFF" size={14} strokeWidth={3} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveBtn}
          activeOpacity={0.85}
          onPress={onSave ?? onBack}
        >
          <Text style={styles.saveBtnText}>Save Settings</Text>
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
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 28,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  field: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  input: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    fontSize: 14,
    color: colors.textPrimary,
  },
  dropdown: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  segmentedRow: {
    flexDirection: 'row',
    gap: 8,
  },
  segmentBtn: {
    flex: 1,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#98F5E1',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  segmentTextActive: {
    color: '#0D5C54',
    fontWeight: '700',
  },
  helperText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  controlsList: {
    gap: 14,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  controlInfo: {
    flex: 1,
    gap: 2,
  },
  controlTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  controlSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  saveBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
