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
  History,
  RotateCw,
  SearchX,
  WifiOff,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface SearchStatesScreenProps {
  onBack?: () => void;
  onResetFilters?: () => void;
  onExploreTrending?: () => void;
  onRetry?: () => void;
}

export default function SearchStatesScreen({
  onBack,
  onResetFilters,
  onExploreTrending,
  onRetry,
}: SearchStatesScreenProps) {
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
          <Text style={styles.headerTitle}>Search States</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.85} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. No Results Card */}
        <View style={styles.noResultsCard}>
          <View style={styles.neutralCircle}>
            <SearchX color={colors.textSecondary} size={24} strokeWidth={2} />
          </View>
          <Text style={styles.cardTitle}>No results for "kytoo"</Text>
          <Text style={styles.cardSubtitle}>
            Did you mean{' '}
            <Text style={styles.suggestionLink}>kyoto</Text>? Try checking your
            spelling or clearing active filters.
          </Text>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={onResetFilters}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryBtnText}>Reset Filters</Text>
          </TouchableOpacity>
        </View>

        {/* 2. Recent Cleared Card */}
        <View style={styles.emptyCard}>
          <View style={styles.tealCircle}>
            <History color="#0E4E47" size={24} strokeWidth={2} />
          </View>
          <Text style={styles.cardTitle}>Recent searches cleared</Text>
          <Text style={styles.cardSubtitle}>
            Your search history is empty. Discover trending topics or browse
            curated collections.
          </Text>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={onExploreTrending}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Explore Trending</Text>
          </TouchableOpacity>
        </View>

        {/* 3. Error Card */}
        <View style={styles.errorCard}>
          <View style={styles.errorCircle}>
            <WifiOff color="#B91C1C" size={24} strokeWidth={2} />
          </View>
          <Text style={styles.cardTitle}>Unable to load search</Text>
          <Text style={styles.cardSubtitle}>
            Check your internet connection and try searching again.
          </Text>
          <TouchableOpacity
            style={styles.errorBtn}
            onPress={onRetry}
            activeOpacity={0.85}
          >
            <RotateCw color="#FFFFFF" size={15} strokeWidth={2.2} />
            <Text style={styles.errorBtnText}>Retry Search</Text>
          </TouchableOpacity>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 16,
  },
  noResultsCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 22,
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 22,
    paddingVertical: 24,
    alignItems: 'center',
  },
  errorCard: {
    backgroundColor: '#FCECE8',
    borderWidth: 1,
    borderColor: '#E5BEB6',
    borderRadius: 16,
    paddingHorizontal: 22,
    paddingVertical: 24,
    alignItems: 'center',
  },
  neutralCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  tealCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#9BF3E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  errorCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F7D4CE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  suggestionLink: {
    color: colors.primary,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  secondaryBtn: {
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 9,
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 10,
  },
  primaryBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  errorBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#B91C1C',
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 10,
  },
  errorBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
