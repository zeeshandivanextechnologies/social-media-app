import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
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
import { ArrowLeft, Check, Contrast, ImagePlus, X } from 'lucide-react-native';
import { colors } from '../../theme';

interface Member {
  id: string;
  name: string;
  handle: string;
  avatar: ImageSourcePropType;
}

const INITIAL_MEMBERS: Member[] = [
  {
    id: '1',
    name: 'Sophia Wilson',
    handle: '@sophia.studio',
    avatar: require('../../../assets/user_04.jpg'),
  },
  {
    id: '2',
    name: 'Daniel Smith',
    handle: '@daniel.roast',
    avatar: require('../../../assets/user_03.jpg'),
  },
  {
    id: '3',
    name: 'Olivia Martin',
    handle: '@olivia.m',
    avatar: require('../../../assets/user_02.jpg'),
  },
];

interface CreateGroupScreenProps {
  onBack?: () => void;
  onAddMore?: () => void;
  onCreateGroup?: () => void;
  onToggleTheme?: () => void;
}

export default function CreateGroupScreen({
  onBack,
  onAddMore,
  onCreateGroup,
  onToggleTheme,
}: CreateGroupScreenProps) {
  const [groupName, setGroupName] = useState('Kyoto Trip Crew');
  const [description, setDescription] = useState(
    'Autumn itinerary, train passes, and coffee stops.'
  );
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [adminApproval, setAdminApproval] = useState(true);

  const handleRemoveMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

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
              onPress={onBack}
              activeOpacity={0.7}
              accessibilityLabel="Back"
            >
              <ArrowLeft color={colors.textPrimary} size={20} strokeWidth={1.85} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>New Group</Text>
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
          {/* Group Avatar & Name Card */}
          <View style={styles.heroCard}>
            <TouchableOpacity style={styles.avatarPicker} activeOpacity={0.8}>
              <ImagePlus color={colors.textPrimary} size={24} strokeWidth={1.8} />
            </TouchableOpacity>

            <View style={styles.nameColumn}>
              <Text style={styles.inputLabel}>Group Name</Text>
              <TextInput
                style={styles.nameInput}
                value={groupName}
                onChangeText={setGroupName}
                placeholder="Enter group name"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>

          {/* Description */}
          <Text style={styles.fieldLabel}>Description (Optional)</Text>
          <View style={styles.descBox}>
            <TextInput
              style={styles.descInput}
              value={description}
              onChangeText={setDescription}
              placeholder="Add a short description..."
              placeholderTextColor={colors.textSecondary}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Members */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>
              MEMBERS ({members.length} SELECTED)
            </Text>
            <TouchableOpacity onPress={onAddMore} activeOpacity={0.7}>
              <Text style={styles.addMoreText}>Add more</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            {members.map((member, index) => (
              <View
                key={member.id}
                style={[styles.memberRow, index > 0 && styles.rowDivider]}
              >
                <Image
                  source={member.avatar}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View style={styles.memberInfo}>
                  <Text style={styles.memberName}>{member.name}</Text>
                  <Text style={styles.memberHandle}>{member.handle}</Text>
                </View>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => handleRemoveMember(member.id)}
                  activeOpacity={0.7}
                  accessibilityLabel={`Remove ${member.name}`}
                >
                  <X color={colors.textSecondary} size={18} strokeWidth={1.8} />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Admin Approval */}
          <TouchableOpacity
            style={styles.approvalCard}
            onPress={() => setAdminApproval((prev) => !prev)}
            activeOpacity={0.75}
          >
            <View style={styles.approvalText}>
              <Text style={styles.approvalTitle}>Admin Approval to Join</Text>
              <Text style={styles.approvalSubtitle}>
                Review invite link requests first
              </Text>
            </View>
            <View
              style={[
                styles.checkbox,
                adminApproval && styles.checkboxChecked,
              ]}
            >
              {adminApproval && (
                <Check color="#FFFFFF" size={13} strokeWidth={3} />
              )}
            </View>
          </TouchableOpacity>
        </ScrollView>

        {/* Bottom Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.createButton}
            onPress={onCreateGroup ?? onBack}
            activeOpacity={0.85}
          >
            <Text style={styles.createButtonText}>Create Group</Text>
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
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 20,
  },
  avatarPicker: {
    width: 58,
    height: 58,
    borderRadius: 999,
    backgroundColor: '#9BF0E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameColumn: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 4,
  },
  nameInput: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
  },
  descBox: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 54,
    marginBottom: 22,
  },
  descInput: {
    fontSize: 13,
    color: colors.textPrimary,
    lineHeight: 18,
    padding: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: colors.textSecondary,
  },
  addMoreText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 18,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  memberHandle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 1,
  },
  removeBtn: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  approvalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  approvalText: {
    flex: 1,
  },
  approvalTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  approvalSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  createButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
