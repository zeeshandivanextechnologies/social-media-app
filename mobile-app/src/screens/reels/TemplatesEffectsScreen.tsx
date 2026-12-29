import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface TemplatesEffectsScreenProps {
  onBack?: () => void;
  onUseTemplate?: () => void;
  onToggleTheme?: () => void;
}

export default function TemplatesEffectsScreen({
  onBack,
  onUseTemplate,
  onToggleTheme,
}: TemplatesEffectsScreenProps) {
  const [activeTab, setActiveTab] = useState<'templates' | 'effects'>(
    'templates'
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Back"
          >
            <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.75} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Templates &amp; Effects</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onToggleTheme}
          activeOpacity={0.7}
          accessibilityLabel="Toggle theme"
        >
          <Contrast color={colors.textPrimary} size={20} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Segmented Tabs */}
        <View style={styles.tabTrack}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'templates' && styles.tabActive]}
            onPress={() => setActiveTab('templates')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'templates' && styles.tabTextActive,
              ]}
            >
              Templates
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'effects' && styles.tabActive]}
            onPress={() => setActiveTab('effects')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'effects' && styles.tabTextActive,
              ]}
            >
              Color &amp; AR
            </Text>
          </TouchableOpacity>
        </View>

        {/* Featured Template Card */}
        <View style={styles.featuredCard}>
          <View style={styles.featuredImageBox}>
            <Image
              source={require('../../../assets/onboarding_01.png')}
              style={styles.fullImage}
              resizeMode="cover"
            />
            <View style={styles.clipBadge}>
              <Text style={styles.clipBadgeText}>4 clips · 0:15</Text>
            </View>
          </View>

          <View style={styles.featuredFooter}>
            <View style={styles.featuredMeta}>
              <Text style={styles.featuredTitle}>Slow Morning Cut</Text>
              <Text style={styles.featuredSubtitle}>
                Beat-synced 4-clip journal · 42K uses
              </Text>
            </View>

            <TouchableOpacity
              style={styles.useButton}
              onPress={onUseTemplate ?? onBack}
              activeOpacity={0.85}
            >
              <Text style={styles.useText}>Use</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 2-Column Templates Grid */}
        <View style={styles.gridRow}>
          <TouchableOpacity
            style={styles.smallCard}
            onPress={onUseTemplate ?? onBack}
            activeOpacity={0.85}
          >
            <View style={styles.smallImageBox}>
              <Image
                source={require('../../../assets/onboarding_02.png')}
                style={styles.fullImage}
                resizeMode="cover"
              />
              <View style={styles.clipBadge}>
                <Text style={styles.clipBadgeText}>6 clips</Text>
              </View>
            </View>
            <View style={styles.smallFooter}>
              <Text style={styles.smallTitle}>Studio Ritual</Text>
              <Text style={styles.smallSubtitle}>0:18 · Warm Film</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.smallCard}
            onPress={onUseTemplate ?? onBack}
            activeOpacity={0.85}
          >
            <View style={styles.smallImageBox}>
              <Image
                source={require('../../../assets/feed_02.png')}
                style={styles.fullImage}
                resizeMode="cover"
              />
              <View style={styles.clipBadge}>
                <Text style={styles.clipBadgeText}>5 clips</Text>
              </View>
            </View>
            <View style={styles.smallFooter}>
              <Text style={styles.smallTitle}>Run Recap</Text>
              <Text style={styles.smallSubtitle}>0:12 · Fast Cut</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: colors.textPrimary,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: '#F6ECE6',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  tabText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
  },
  featuredCard: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  featuredImageBox: {
    width: '100%',
    aspectRatio: 1.45,
    position: 'relative',
    backgroundColor: '#F6ECE6',
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
  clipBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(31, 27, 23, 0.78)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  clipBadgeText: {
    ...typography.mono,
    fontSize: 10,
    color: '#FFFFFF',
  },
  featuredFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.sm,
  },
  featuredMeta: {
    flex: 1,
    gap: 2,
  },
  featuredTitle: {
    ...typography.button,
    fontSize: 15,
    color: colors.textPrimary,
  },
  featuredSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  useButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  useText: {
    ...typography.caption,
    color: '#FFFFFF',
  },
  gridRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  smallCard: {
    flex: 1,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  smallImageBox: {
    width: '100%',
    aspectRatio: 0.78,
    position: 'relative',
    backgroundColor: '#F6ECE6',
  },
  smallFooter: {
    padding: spacing.sm,
    gap: 2,
  },
  smallTitle: {
    ...typography.button,
    color: colors.textPrimary,
  },
  smallSubtitle: {
    ...typography.mono,
    fontSize: 11,
    color: colors.textSecondary,
  },
});
