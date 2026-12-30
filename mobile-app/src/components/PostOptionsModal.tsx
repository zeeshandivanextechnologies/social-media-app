import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  Archive,
  MessageSquareOff,
  Pencil,
  Pin,
  Trash2,
} from 'lucide-react-native';
import { colors, radius } from '../theme';

interface PostOptionsModalProps {
  visible: boolean;
  onClose: () => void;
  onEditPost?: () => void;
  onPinToProfile?: () => void;
  onArchive?: () => void;
  onToggleComments?: () => void;
  onDelete?: () => void;
}

export default function PostOptionsModal({
  visible,
  onClose,
  onEditPost,
  onPinToProfile,
  onArchive,
  onToggleComments,
  onDelete,
}: PostOptionsModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.card}>
              <View style={styles.handle} />
              <TouchableOpacity
                style={styles.row}
                activeOpacity={0.75}
                onPress={() => {
                  onClose();
                  onEditPost?.();
                }}
              >
                <Pencil color={colors.textPrimary} size={18} strokeWidth={1.9} />
                <Text style={styles.rowText}>Edit Post</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.row}
                activeOpacity={0.75}
                onPress={() => {
                  onClose();
                  onPinToProfile?.();
                }}
              >
                <Pin color={colors.textPrimary} size={18} strokeWidth={1.9} />
                <Text style={styles.rowText}>Pin to Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.row}
                activeOpacity={0.75}
                onPress={() => {
                  onClose();
                  onArchive?.();
                }}
              >
                <Archive
                  color={colors.textPrimary}
                  size={18}
                  strokeWidth={1.9}
                />
                <Text style={styles.rowText}>Archive</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.row}
                activeOpacity={0.75}
                onPress={() => {
                  onClose();
                  onToggleComments?.();
                }}
              >
                <MessageSquareOff
                  color={colors.textPrimary}
                  size={18}
                  strokeWidth={1.9}
                />
                <Text style={styles.rowText}>Turn off commenting</Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.row}
                activeOpacity={0.75}
                onPress={() => {
                  onClose();
                  onDelete?.();
                }}
              >
                <Trash2 color="#B91C1C" size={18} strokeWidth={1.9} />
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 23, 0.35)',
    justifyContent: 'flex-end',
  },
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingTop: 10,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D8C7C0',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  rowText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 2,
  },
  deleteText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#B91C1C',
  },
});
