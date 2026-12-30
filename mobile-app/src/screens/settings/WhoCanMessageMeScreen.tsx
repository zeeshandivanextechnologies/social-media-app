import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Contrast } from 'lucide-react-native';
import { colors, radius } from '../../theme';

interface WhoCanMessageMeScreenProps {
  onBack?: () => void;
}

export default function WhoCanMessageMeScreen({
  onBack,
}: WhoCanMessageMeScreenProps) {
  const [others, setOthers] = useState<'requests' | 'none'>('requests');
  const [groups, setGroups] = useState<'everyone' | 'following'>('following');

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
          <Text style={styles.headerTitle}>Who Can Message Me</Text>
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
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Others on Kanso</Text>

          <View style={styles.card}>
            <TouchableOpacity
              style={styles.row}
              activeOpacity={0.75}
              onPress={() => setOthers('requests')}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Message Requests</Text>
                <Text style={styles.rowSubtitle}>
                  Deliver messages from non-followers to Requests
                </Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  others === 'requests' && styles.radioOuterSelected,
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={() => setOthers('none')}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Don&apos;t Receive Requests</Text>
                <Text style={styles.rowSubtitle}>
                  Only people you follow can message you
                </Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  others === 'none' && styles.radioOuterSelected,
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Group Chats</Text>

          <View style={styles.card}>
            <TouchableOpacity
              style={styles.row}
              activeOpacity={0.75}
              onPress={() => setGroups('everyone')}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Everyone on Kanso</Text>
                <Text style={styles.rowSubtitle}>
                  Anyone can add you to group conversations
                </Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  groups === 'everyone' && styles.radioOuterSelected,
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, styles.rowDivider]}
              activeOpacity={0.75}
              onPress={() => setGroups('following')}
            >
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>Only People You Follow</Text>
                <Text style={styles.rowSubtitle}>
                  Restrict group invites to people you follow
                </Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  groups === 'following' && styles.radioOuterSelected,
                ]}
              />
            </TouchableOpacity>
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
    gap: 20,
    paddingBottom: 32,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  rowInfo: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    borderWidth: 5,
    backgroundColor: '#FFFFFF',
  },
});
