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
import { ArrowLeft, Cake, Contrast } from 'lucide-react-native';
import { colors } from '../../theme';

interface BirthdaysScreenProps {
  onBack?: () => void;
  onOpenProfile?: () => void;
  onToggleTheme?: () => void;
}

export default function BirthdaysScreen({
  onBack,
  onOpenProfile,
  onToggleTheme,
}: BirthdaysScreenProps) {
  const [note, setNote] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [wishSent, setWishSent] = useState(false);
  const [remindedIds, setRemindedIds] = useState<string[]>([]);

  const toggleRemind = (id: string) => {
    setRemindedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSendWish = () => {
    setWishSent(true);
    setNote('');
  };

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
          <Text style={styles.headerTitle}>Birthdays</Text>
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
        {/* Today */}
        <Text style={styles.sectionLabel}>TODAY · DEC 29</Text>
        <View style={styles.todayCard}>
          <TouchableOpacity
            style={styles.personRow}
            onPress={onOpenProfile}
            activeOpacity={0.75}
          >
            <View style={styles.avatarWrap}>
              <Image
                source={require('../../../assets/user_04.jpg')}
                style={styles.avatarLg}
                resizeMode="cover"
              />
              <View style={styles.cakeBadge}>
                <Cake color="#9C5A00" size={12} strokeWidth={2.2} />
              </View>
            </View>
            <View style={styles.personInfo}>
              <Text style={styles.personName}>Sophia Wilson</Text>
              <Text style={styles.personSubtitle}>
                @sophia.studio · Turns 27 today
              </Text>
            </View>
          </TouchableOpacity>

          <View style={styles.wishRow}>
            <TextInput
              style={[
                styles.noteInput,
                isFocused && styles.noteInputFocused,
              ]}
              value={note}
              onChangeText={(text) => {
                setNote(text);
                if (wishSent) setWishSent(false);
              }}
              placeholder="Write a birthday note..."
              placeholderTextColor={colors.textSecondary}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
            <TouchableOpacity
              style={[styles.sendBtn, wishSent && styles.sendBtnSent]}
              onPress={handleSendWish}
              activeOpacity={0.85}
            >
              <Text style={styles.sendBtnText}>
                {wishSent ? 'Sent!' : 'Send Wish'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Upcoming This Week */}
        <Text style={[styles.sectionLabel, styles.sectionSpacing]}>
          UPCOMING THIS WEEK
        </Text>
        <View style={styles.card}>
          {[
            {
              id: 'daniel',
              name: 'Daniel Smith',
              meta: 'Jan 2 · In 4 days',
              avatar: require('../../../assets/user_03.jpg'),
            },
            {
              id: 'olivia',
              name: 'Olivia Martin',
              meta: 'Jan 5 · In 7 days',
              avatar: require('../../../assets/user_02.jpg'),
            },
          ].map((item, index) => {
            const isReminded = remindedIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, index > 0 && styles.rowDivider]}
                onPress={onOpenProfile}
                activeOpacity={0.75}
              >
                <Image
                  source={item.avatar}
                  style={styles.avatarSm}
                  resizeMode="cover"
                />
                <View style={styles.personInfo}>
                  <Text style={styles.rowTitle}>{item.name}</Text>
                  <Text style={styles.rowSubtitle}>{item.meta}</Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.remindBtn,
                    isReminded && styles.remindBtnActive,
                  ]}
                  onPress={() => toggleRemind(item.id)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.remindBtnText,
                      isReminded && styles.remindBtnTextActive,
                    ]}
                  >
                    {isReminded ? 'Reminded' : 'Remind Me'}
                  </Text>
                </TouchableOpacity>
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
    paddingBottom: 32,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sectionSpacing: {
    marginTop: 24,
  },
  todayCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatarLg: {
    width: 46,
    height: 46,
    borderRadius: 999,
  },
  cakeBadge: {
    position: 'absolute',
    right: -3,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 999,
    backgroundColor: '#FFF0C2',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  personInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 1,
  },
  personSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  wishRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noteInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12.5,
    color: colors.textPrimary,
  },
  noteInputFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  sendBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnSent: {
    backgroundColor: '#1E8449',
  },
  sendBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatarSm: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 1,
  },
  rowSubtitle: {
    fontSize: 11.5,
    color: colors.textSecondary,
  },
  remindBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#F7EFEA',
    borderWidth: 1,
    borderColor: colors.border,
  },
  remindBtnActive: {
    backgroundColor: '#9BF0E1',
    borderColor: '#9BF0E1',
  },
  remindBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  remindBtnTextActive: {
    color: colors.textPrimary,
  },
});
