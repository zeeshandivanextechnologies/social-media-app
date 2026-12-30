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
import {
  ArrowLeft,
  Award,
  Coffee,
  Contrast,
  Flower2,
  Heart,
  Lamp,
  Mic,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface LiveGiftsScreenProps {
  onBack?: () => void;
  onSendGift?: (giftId: string) => void;
}

const GIFTS = [
  { id: 'espresso', name: 'Espresso Cup', coins: 25, Icon: Coffee },
  { id: 'applause', name: 'Warm Applause', coins: 50, Icon: Heart },
  { id: 'lotus', name: 'Origami Lotus', coins: 100, Icon: Flower2 },
  { id: 'lantern', name: 'Kyoto Lantern', coins: 250, Icon: Lamp },
  { id: 'mic', name: 'Studio Mic', coins: 500, Icon: Mic },
  { id: 'crown', name: 'Creator Crown', coins: 1200, Icon: Award },
];

export default function LiveGiftsScreen({
  onBack,
  onSendGift,
}: LiveGiftsScreenProps) {
  const [selectedId, setSelectedId] = useState('espresso');
  const [note, setNote] = useState('');

  const selected = GIFTS.find((g) => g.id === selectedId) ?? GIFTS[0];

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
          <Text style={styles.headerTitle}>Send a Gift</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.balanceCard}>
          <View style={styles.balanceInfo}>
            <Text style={styles.balanceLabel}>Your Coin Balance</Text>
            <Text style={styles.balanceValue}>1,450 Coins</Text>
          </View>

          <TouchableOpacity style={styles.topUpBtn} activeOpacity={0.8}>
            <Text style={styles.topUpText}>Top Up</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {GIFTS.map((gift) => {
            const isSelected = gift.id === selectedId;
            const Icon = gift.Icon;
            return (
              <TouchableOpacity
                key={gift.id}
                style={[
                  styles.giftCard,
                  isSelected && styles.giftCardSelected,
                ]}
                activeOpacity={0.8}
                onPress={() => setSelectedId(gift.id)}
              >
                <View
                  style={[
                    styles.iconCircle,
                    isSelected && styles.iconCircleSelected,
                  ]}
                >
                  <Icon
                    color={isSelected ? '#0D5C54' : colors.textPrimary}
                    size={22}
                  />
                </View>

                <Text style={styles.giftName}>{gift.name}</Text>
                <Text
                  style={[
                    styles.giftCoins,
                    isSelected && styles.giftCoinsSelected,
                  ]}
                >
                  {gift.coins.toLocaleString()} Coins
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TextInput
          style={styles.noteInput}
          placeholder="Add a short note with your gift (optional)..."
          placeholderTextColor={colors.textSecondary}
          value={note}
          onChangeText={setNote}
        />

        <TouchableOpacity
          style={styles.sendBtn}
          activeOpacity={0.85}
          onPress={() => (onSendGift ? onSendGift(selected.id) : onBack?.())}
        >
          <Text style={styles.sendBtnText}>
            Send {selected.name} ({selected.coins.toLocaleString()} Coins)
          </Text>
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
    paddingBottom: 24,
  },
  balanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  balanceInfo: {
    gap: 2,
  },
  balanceLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  balanceValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  topUpBtn: {
    backgroundColor: '#98F5E1',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  topUpText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0D5C54',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  giftCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 6,
  },
  giftCardSelected: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  iconCircleSelected: {
    backgroundColor: '#98F5E1',
  },
  giftName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  giftCoins: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  giftCoinsSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#EBDAD4',
    backgroundColor: colors.background,
  },
  noteInput: {
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    fontSize: 13,
    color: colors.textPrimary,
  },
  sendBtn: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
