import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowLeft,
  Contrast,
  Play,
  PlayCircle,
  Share2,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface LiveReplayScreenProps {
  onBack?: () => void;
}

const HIGHLIGHTS = [
  {
    id: 'h1',
    title: '02:15 \u00B7 Grinder calibration & bean prep',
    subtitle: '18g dose & water temperature check',
  },
  {
    id: 'h2',
    title: '16:50 \u00B7 Co-host Sophia joins live',
    subtitle: 'Comparing Kyoto vs Melbourne roast styles',
  },
  {
    id: 'h3',
    title: '31:10 \u00B7 Audience Q&A rapid fire',
    subtitle: 'Top 10 viewer questions answered',
  },
];

export default function LiveReplayScreen({ onBack }: LiveReplayScreenProps) {
  const [saved, setSaved] = useState(false);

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
          <Text style={styles.headerTitle}>Live Replay</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Share replay"
          >
            <Share2 color={colors.textPrimary} size={19} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.7}
            accessibilityLabel="Toggle theme"
          >
            <Contrast color={colors.textPrimary} size={20} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Replay Video Hero */}
        <ImageBackground
          source={require('../../../assets/feed_02.png')}
          style={styles.hero}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay}>
            <View style={styles.replayBadge}>
              <Text style={styles.replayBadgeText}>
                REPLAY {'\u00B7'} 42:18
              </Text>
            </View>

            <TouchableOpacity style={styles.playBtn} activeOpacity={0.85}>
              <Play color="#FFFFFF" size={22} fill="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.progressWrap}>
              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>
              <View style={styles.timeRow}>
                <Text style={styles.timeText}>16:54</Text>
                <Text style={styles.timeText}>42:18</Text>
              </View>
            </View>
          </View>
        </ImageBackground>

        <View style={styles.body}>
          {/* Host Row */}
          <View style={styles.hostRow}>
            <Image
              source={require('../../../assets/user_01.jpg')}
              style={styles.avatar}
            />
            <View style={styles.hostInfo}>
              <Text style={styles.title}>Morning Pour-Over &amp; Q&amp;A</Text>
              <Text style={styles.meta}>
                @alex.rivera {'\u00B7'} 1.2K replay views
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.saveBtn, saved && styles.savedBtn]}
              activeOpacity={0.8}
              onPress={() => setSaved((prev) => !prev)}
            >
              <Text style={[styles.saveText, saved && styles.savedText]}>
                {saved ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Stream Highlights */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Stream Highlights</Text>

            <View style={styles.list}>
              {HIGHLIGHTS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.highlightCard}
                  activeOpacity={0.75}
                >
                  <View style={styles.highlightInfo}>
                    <Text style={styles.highlightTitle}>{item.title}</Text>
                    <Text style={styles.highlightSubtitle}>
                      {item.subtitle}
                    </Text>
                  </View>
                  <PlayCircle color={colors.primary} size={22} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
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
    paddingVertical: 14,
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
  scrollContent: {
    paddingBottom: 32,
  },
  hero: {
    width: '100%',
    height: 224,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 12, 8, 0.25)',
    justifyContent: 'space-between',
    padding: 12,
  },
  replayBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(20, 14, 10, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  replayBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  playBtn: {
    alignSelf: 'center',
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressWrap: {
    gap: 6,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.35)',
    overflow: 'hidden',
  },
  progressFill: {
    width: '40%',
    height: '100%',
    borderRadius: 2,
    backgroundColor: '#F3B4A6',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  body: {
    padding: 16,
    gap: 20,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  hostInfo: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 12,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  saveBtn: {
    backgroundColor: '#98F5E1',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  savedBtn: {
    backgroundColor: colors.primary,
  },
  saveText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0D5C54',
  },
  savedText: {
    color: '#FFFFFF',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  list: {
    gap: 10,
  },
  highlightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  highlightInfo: {
    flex: 1,
    gap: 2,
  },
  highlightTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  highlightSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
