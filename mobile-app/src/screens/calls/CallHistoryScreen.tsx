import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Contrast,
  Phone,
  PhoneMissed,
  PhoneOutgoing,
  Settings,
  Video,
} from 'lucide-react-native';
import { colors } from '../../theme';

interface CallLogItem {
  id: string;
  name: string;
  subtitle: string;
  time: string;
  status: 'incoming' | 'missed' | 'outgoing';
  type: 'audio' | 'video';
  avatar?: any;
  initials?: string;
}

const CALL_LOGS: CallLogItem[] = [
  {
    id: '1',
    name: 'Sophia Wilson',
    subtitle: 'Incoming · 14m 20s',
    time: '10:30 AM',
    status: 'incoming',
    type: 'video',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: '2',
    name: 'Daniel Smith',
    subtitle: 'Missed audio call',
    time: 'Yesterday',
    status: 'missed',
    type: 'audio',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: '3',
    name: 'Kyoto Trip Crew',
    subtitle: 'Outgoing · 22m 05s',
    time: 'Dec 23',
    status: 'outgoing',
    type: 'video',
    initials: 'KC',
  },
];

interface CallHistoryScreenProps {
  onBack?: () => void;
  onStartCall?: (item: CallLogItem) => void;
  onNewCall?: () => void;
  onOpenSettings?: () => void;
}

export default function CallHistoryScreen({
  onBack,
  onStartCall,
  onNewCall,
  onOpenSettings,
}: CallHistoryScreenProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'missed'>('all');

  const filteredCalls = useMemo(() => {
    if (activeTab === 'missed') {
      return CALL_LOGS.filter((item) => item.status === 'missed');
    }
    return CALL_LOGS;
  }, [activeTab]);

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
          <Text style={styles.headerTitle}>Calls</Text>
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
            style={styles.iconButton}
            onPress={onOpenSettings}
            activeOpacity={0.7}
            accessibilityLabel="Call settings"
          >
            <Settings color={colors.textPrimary} size={19} strokeWidth={1.85} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onNewCall}
            activeOpacity={0.7}
            accessibilityLabel="New call"
          >
            <PhoneOutgoing color={colors.primary} size={20} strokeWidth={1.9} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Segmented Tabs */}
        <View style={styles.segmentContainer}>
          <TouchableOpacity
            style={[
              styles.segmentTab,
              activeTab === 'all' && styles.segmentTabActive,
            ]}
            onPress={() => setActiveTab('all')}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === 'all' && styles.segmentTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentTab,
              activeTab === 'missed' && styles.segmentTabActive,
            ]}
            onPress={() => setActiveTab('missed')}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.segmentText,
                styles.missedTabText,
                activeTab === 'missed' && styles.segmentTextActive,
              ]}
            >
              Missed (2)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Calls Card */}
        <View style={styles.card}>
          {filteredCalls.map((item, index) => {
            const isLast = index === filteredCalls.length - 1;
            const isMissed = item.status === 'missed';
            const isIncoming = item.status === 'incoming';
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.row, !isLast && styles.rowBorder]}
                onPress={() => onStartCall?.(item)}
                activeOpacity={0.75}
              >
                {item.avatar ? (
                  <Image source={item.avatar} style={styles.avatar} />
                ) : (
                  <View style={styles.initialsAvatar}>
                    <Text style={styles.initialsText}>{item.initials}</Text>
                  </View>
                )}

                <View style={styles.info}>
                  <Text
                    style={[styles.name, isMissed && styles.nameMissed]}
                    numberOfLines={1}
                  >
                    {item.name}
                  </Text>
                  <View style={styles.subtitleRow}>
                    {isIncoming && (
                      <ArrowDownLeft color="#1D7A46" size={14} strokeWidth={2.2} />
                    )}
                    {isMissed && (
                      <PhoneMissed
                        color={colors.primary}
                        size={13}
                        strokeWidth={2.2}
                      />
                    )}
                    {item.status === 'outgoing' && (
                      <ArrowUpRight
                        color={colors.textSecondary}
                        size={14}
                        strokeWidth={2.2}
                      />
                    )}
                    <Text
                      style={[
                        styles.subtitle,
                        isIncoming && styles.subtitleIncoming,
                        isMissed && styles.subtitleMissed,
                      ]}
                      numberOfLines={1}
                    >
                      {item.subtitle}
                    </Text>
                  </View>
                </View>

                <Text style={styles.time}>{item.time}</Text>

                <TouchableOpacity
                  style={styles.callIconCircle}
                  onPress={() => onStartCall?.(item)}
                  activeOpacity={0.75}
                  accessibilityLabel={`Call ${item.name}`}
                >
                  {item.type === 'video' ? (
                    <Video
                      color={colors.textPrimary}
                      size={17}
                      strokeWidth={1.9}
                    />
                  ) : (
                    <Phone
                      color={colors.textPrimary}
                      size={17}
                      strokeWidth={1.9}
                    />
                  )}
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
    gap: 4,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
  },
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3EAE5',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    padding: 3,
    marginBottom: 16,
  },
  segmentTab: {
    flex: 1,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentTabActive: {
    backgroundColor: '#FFFFFF',
  },
  segmentText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  missedTabText: {
    color: colors.primary,
  },
  segmentTextActive: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  initialsAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#9BF3E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  initialsText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0E4E47',
  },
  info: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  nameMissed: {
    color: colors.primary,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  subtitle: {
    fontSize: 12.5,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  subtitleIncoming: {
    color: '#1D7A46',
  },
  subtitleMissed: {
    color: colors.primary,
  },
  time: {
    fontSize: 12,
    color: colors.textSecondary,
    marginRight: 10,
    fontWeight: '500',
  },
  callIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F3EAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
