import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Contrast,
  Gavel,
  GripVertical,
  Plus,
} from 'lucide-react-native';
import { colors } from '../../theme';

const RULES = [
  {
    num: 'RULE 01',
    title: 'Keep critiques constructive',
    body: 'Focus feedback on lighting, proportion, and materials. Personal remarks are removed immediately.',
  },
  {
    num: 'RULE 02',
    title: 'Credit the original architect',
    body: 'Include studio name, city, and photographer whenever sharing non-original spaces.',
  },
  {
    num: 'RULE 03',
    title: 'No unsolicited promotions',
    body: 'Self-promotion and affiliate links are only permitted in the monthly showcase thread.',
  },
  {
    num: 'RULE 04',
    title: 'Use accurate topic tags',
    body: 'Tag posts with #Timber, #Concrete, or #Daylight so members can filter easily.',
  },
];

interface CommunityRulesScreenProps {
  onBack?: () => void;
  onAddRule?: () => void;
  onToggleTheme?: () => void;
}

export default function CommunityRulesScreen({
  onBack,
  onAddRule,
  onToggleTheme,
}: CommunityRulesScreenProps) {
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
          <Text style={styles.headerTitle}>Community Rules</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.plusBtn}
            onPress={onAddRule}
            activeOpacity={0.85}
            accessibilityLabel="Add rule"
          >
            <Plus color="#FFFFFF" size={18} strokeWidth={2.4} />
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
        showsVerticalScrollIndicator={false}
      >
        {/* Notice Banner */}
        <View style={styles.noticeBanner}>
          <Gavel color={colors.textPrimary} size={17} strokeWidth={1.9} />
          <Text style={styles.noticeText}>
            Members must agree to these guidelines before posting in Minimal
            Architecture.
          </Text>
        </View>

        {/* Rules List */}
        <View style={styles.list}>
          {RULES.map((rule) => (
            <View key={rule.num} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.ruleLabel}>{rule.num}</Text>
                <GripVertical
                  color={colors.textSecondary}
                  size={16}
                  strokeWidth={2}
                />
              </View>
              <Text style={styles.ruleTitle}>{rule.title}</Text>
              <Text style={styles.ruleBody}>{rule.body}</Text>
            </View>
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
  plusBtn: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: colors.primary,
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
    paddingTop: 16,
    paddingBottom: 32,
  },
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#E6F2FF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    color: colors.textPrimary,
    lineHeight: 17,
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  ruleLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.primary,
  },
  ruleTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  ruleBody: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 17,
  },
});
