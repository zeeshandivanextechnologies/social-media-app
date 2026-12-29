import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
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
  Download,
  FileText,
  Table,
  TrainFront,
} from 'lucide-react-native';
import { colors } from '../../theme';

type TabKey = 'media' | 'links' | 'docs';

interface MediaItem {
  id: string;
  image: ImageSourcePropType;
  duration?: string;
}

const DEC_MEDIA: MediaItem[] = [
  { id: 'd1', image: require('../../../assets/feed_02.png') },
  {
    id: 'd2',
    image: require('../../../assets/onboarding_03.png'),
    duration: '0:18',
  },
  { id: 'd3', image: require('../../../assets/feed_01.png') },
  { id: 'd4', image: require('../../../assets/feed_02.png') },
  { id: 'd5', image: require('../../../assets/feed_01.png') },
  {
    id: 'd6',
    image: require('../../../assets/onboarding_03.png'),
    duration: '0:42',
  },
];

const NOV_MEDIA: MediaItem[] = [
  { id: 'n1', image: require('../../../assets/onboarding_03.png') },
  { id: 'n2', image: require('../../../assets/feed_02.png') },
  { id: 'n3', image: require('../../../assets/feed_01.png') },
];

const SHARED_LINKS: {
  id: string;
  title: string;
  url: string;
  meta: string;
  image?: ImageSourcePropType;
}[] = [
  {
    id: 'l1',
    title: 'Arashiyama Bamboo Grove Early Access Guide',
    url: 'kyoto.travel/arashiyama-morning',
    meta: 'Shared by Olivia · Dec 24',
    image: require('../../../assets/feed_01.png'),
  },
  {
    id: 'l2',
    title: 'Top 10 Pour-Over Roasters in Nakagyo Ward',
    url: 'roastmap.jp/kyoto-nakagyo',
    meta: 'Shared by Daniel · Dec 21',
    image: require('../../../assets/onboarding_03.png'),
  },
  {
    id: 'l3',
    title: 'JR West Kansai Area Pass Reservation',
    url: 'westjr.co.jp/global/en/ticket',
    meta: 'Shared by You · Dec 18',
  },
];

const SHARED_DOCS = [
  {
    id: 'doc1',
    name: 'Kyoto_Itinerary_2026.pdf',
    meta: '2.4 MB · Dec 24',
    kind: 'pdf' as const,
    bg: '#FADBD8',
    fg: '#B83227',
  },
  {
    id: 'doc2',
    name: 'Ryokan_Booking_Voucher.docx',
    meta: '840 KB · Dec 20',
    kind: 'doc' as const,
    bg: '#DCECFB',
    fg: '#1D6FA5',
  },
  {
    id: 'doc3',
    name: 'Shared_Expense_Split.xlsx',
    meta: '312 KB · Dec 18',
    kind: 'sheet' as const,
    bg: '#D9F5E3',
    fg: '#1E8449',
  },
];

interface SharedMediaScreenProps {
  onBack?: () => void;
  subtitle?: string;
  onToggleTheme?: () => void;
}

export default function SharedMediaScreen({
  onBack,
  subtitle = 'Sophia Wilson · 24 items',
  onToggleTheme,
}: SharedMediaScreenProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('media');
  const [selectMode, setSelectMode] = useState(false);

  const renderGrid = (items: MediaItem[]) => (
    <View style={styles.grid}>
      {items.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.gridItem}
          activeOpacity={0.85}
        >
          <Image
            source={item.image}
            style={styles.gridImage}
            resizeMode="cover"
          />
          {item.duration && (
            <View style={styles.durationBadge}>
              <Text style={styles.durationText}>{item.duration}</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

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
          <View>
            <Text style={styles.headerTitle}>
              {activeTab === 'links'
                ? 'Shared Links'
                : activeTab === 'docs'
                  ? 'Shared Documents'
                  : 'Shared Media'}
            </Text>
            <Text style={styles.headerSubtitle}>
              {activeTab === 'links'
                ? 'Kyoto Trip Crew · 8 links'
                : activeTab === 'docs'
                  ? 'Kyoto Trip Crew · 6 files'
                  : subtitle}
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          {activeTab === 'media' && (
            <TouchableOpacity
              onPress={() => setSelectMode((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Text style={styles.selectText}>
                {selectMode ? 'Done' : 'Select'}
              </Text>
            </TouchableOpacity>
          )}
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
        {/* Segmented Tabs */}
        <View style={styles.tabBar}>
          {(['media', 'links', 'docs'] as TabKey[]).map((tab) => {
            const isActive = activeTab === tab;
            const label =
              tab === 'media' ? 'Media' : tab === 'links' ? 'Links' : 'Docs';
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabItem, isActive && styles.tabItemActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.tabText, isActive && styles.tabTextActive]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {activeTab === 'media' && (
          <>
            <Text style={styles.monthLabel}>DECEMBER 2026</Text>
            {renderGrid(DEC_MEDIA)}

            <Text style={[styles.monthLabel, styles.monthSpacing]}>
              NOVEMBER 2026
            </Text>
            {renderGrid(NOV_MEDIA)}
          </>
        )}

        {activeTab === 'links' && (
          <View style={styles.linkCardsWrap}>
            {SHARED_LINKS.map((link) => (
              <TouchableOpacity
                key={link.id}
                style={styles.linkCard}
                activeOpacity={0.75}
              >
                {link.image ? (
                  <Image
                    source={link.image}
                    style={styles.linkThumb}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.linkIconMint}>
                    <TrainFront
                      color={colors.textPrimary}
                      size={22}
                      strokeWidth={1.85}
                    />
                  </View>
                )}
                <View style={styles.listInfo}>
                  <Text style={styles.linkTitle} numberOfLines={2}>
                    {link.title}
                  </Text>
                  <Text style={styles.linkUrl} numberOfLines={1}>
                    {link.url}
                  </Text>
                  <Text style={styles.linkMeta}>{link.meta}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'docs' && (
          <View style={styles.listCard}>
            {SHARED_DOCS.map((doc, index) => (
              <TouchableOpacity
                key={doc.id}
                style={[styles.listRow, index > 0 && styles.rowDivider]}
                activeOpacity={0.75}
              >
                <View style={[styles.docIconBox, { backgroundColor: doc.bg }]}>
                  {doc.kind === 'sheet' ? (
                    <Table color={doc.fg} size={18} strokeWidth={1.9} />
                  ) : (
                    <FileText color={doc.fg} size={18} strokeWidth={1.9} />
                  )}
                </View>
                <View style={styles.listInfo}>
                  <Text style={styles.listTitle}>{doc.name}</Text>
                  <Text style={styles.listSubtitle}>{doc.meta}</Text>
                </View>
                <TouchableOpacity style={styles.downloadBtn} activeOpacity={0.7}>
                  <Download
                    color={colors.textPrimary}
                    size={16}
                    strokeWidth={1.9}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}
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
    paddingVertical: 10,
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
    gap: 10,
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
  headerSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 1,
  },
  selectText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 3,
    marginBottom: 20,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabItemActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  monthLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  monthSpacing: {
    marginTop: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridItem: {
    width: '31.5%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  durationBadge: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    backgroundColor: 'rgba(20, 16, 14, 0.78)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  durationText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  listCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  listIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FCEEE8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docIconBox: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: '#EFE5DF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listInfo: {
    flex: 1,
  },
  listTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  listSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  linkCardsWrap: {
    gap: 12,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  linkThumb: {
    width: 58,
    height: 58,
    borderRadius: 12,
  },
  linkIconMint: {
    width: 58,
    height: 58,
    borderRadius: 12,
    backgroundColor: '#9BF0E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    lineHeight: 18,
  },
  linkUrl: {
    fontSize: 11.5,
    fontWeight: '500',
    color: colors.primary,
    marginTop: 3,
  },
  linkMeta: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 3,
  },
});
