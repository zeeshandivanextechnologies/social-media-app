import React, { useState } from 'react';
import {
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
import {
  Calendar,
  Clock,
  Contrast,
  ImagePlus,
  X,
} from 'lucide-react-native';
import { colors } from '../../theme';

type EventType = 'in-person' | 'online';

interface CreateEventScreenProps {
  onClose?: () => void;
  onPublish?: () => void;
  onToggleTheme?: () => void;
}

export default function CreateEventScreen({
  onClose,
  onPublish,
  onToggleTheme,
}: CreateEventScreenProps) {
  const [title, setTitle] = useState('');
  const [titleFocused, setTitleFocused] = useState(false);
  const [eventType, setEventType] = useState<EventType>('in-person');
  const [location, setLocation] = useState('');
  const [locFocused, setLocFocused] = useState(false);
  const [details, setDetails] = useState('');
  const [detailsFocused, setDetailsFocused] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onClose}
              activeOpacity={0.7}
              accessibilityLabel="Close"
            >
              <X color={colors.textPrimary} size={20} strokeWidth={2} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Create Event</Text>
          </View>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleTheme}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Add Event Cover */}
          <TouchableOpacity style={styles.uploadBox} activeOpacity={0.8}>
            <ImagePlus color={colors.primary} size={26} strokeWidth={1.8} />
            <Text style={styles.uploadTitle}>Add Event Cover</Text>
          </TouchableOpacity>

          {/* Event Title */}
          <Text style={styles.label}>Event Title</Text>
          <TextInput
            style={[styles.input, titleFocused && styles.inputFocused]}
            value={title}
            onChangeText={setTitle}
            placeholder="e.g., Sunday Ceramic Studio Open House"
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setTitleFocused(true)}
            onBlur={() => setTitleFocused(false)}
          />

          {/* Date & Start Time */}
          <View style={styles.twoCol}>
            <View style={styles.col}>
              <Text style={styles.label}>Date</Text>
              <View style={styles.pickerBox}>
                <Text style={styles.pickerText}>14-11-2026</Text>
                <Calendar color={colors.textSecondary} size={16} />
              </View>
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>Start Time</Text>
              <View style={styles.pickerBox}>
                <Text style={styles.pickerText}>06:30 AM</Text>
                <Clock color={colors.textSecondary} size={16} />
              </View>
            </View>
          </View>

          {/* Event Type */}
          <Text style={styles.label}>Event Type</Text>
          <View style={styles.typeRow}>
            <TouchableOpacity
              style={[
                styles.typePill,
                eventType === 'in-person' && styles.typePillActive,
              ]}
              onPress={() => setEventType('in-person')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.typeText,
                  eventType === 'in-person' && styles.typeTextActive,
                ]}
              >
                In-Person
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typePill,
                eventType === 'online' && styles.typePillActive,
              ]}
              onPress={() => setEventType('online')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.typeText,
                  eventType === 'online' && styles.typeTextActive,
                ]}
              >
                Online Live
              </Text>
            </TouchableOpacity>
          </View>

          {/* Location or Link */}
          <Text style={styles.label}>Location or Link</Text>
          <TextInput
            style={[styles.input, locFocused && styles.inputFocused]}
            value={location}
            onChangeText={setLocation}
            placeholder="Search address or paste meeting URL"
            placeholderTextColor={colors.textSecondary}
            onFocus={() => setLocFocused(true)}
            onBlur={() => setLocFocused(false)}
          />

          {/* Details */}
          <Text style={styles.label}>Details</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              detailsFocused && styles.inputFocused,
            ]}
            value={details}
            onChangeText={setDetails}
            placeholder="Share schedule, what to bring, or host notes..."
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
            onFocus={() => setDetailsFocused(true)}
            onBlur={() => setDetailsFocused(false)}
          />
        </ScrollView>

        {/* Bottom Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.publishBtn}
            onPress={onPublish ?? onClose}
            activeOpacity={0.85}
          >
            <Text style={styles.publishBtnText}>Publish Event</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 24,
  },
  uploadBox: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    paddingVertical: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 20,
  },
  uploadTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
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
    paddingVertical: 11,
    fontSize: 13.5,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  textArea: {
    minHeight: 84,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  col: {
    flex: 1,
  },
  pickerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  pickerText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  typePill: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 999,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typePillActive: {
    backgroundColor: '#9BF0E1',
  },
  typeText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  typeTextActive: {
    color: '#0F5C52',
    fontWeight: '700',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  publishBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
