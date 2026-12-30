import React, { useMemo, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, MapPin, Navigation, Search } from 'lucide-react-native';
import { colors } from '../theme';

interface LocationPickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (locationName: string) => void;
}

const LOCATIONS = [
  {
    id: 'kurasu',
    name: 'Kurasu Kyoto Stand',
    subtitle: 'Shimogyo Ward, Kyoto \u00B7 120 m away',
    current: true,
  },
  {
    id: 'higashiyama',
    name: 'Higashiyama District',
    subtitle: 'Kyoto Prefecture, Japan',
    current: false,
  },
  {
    id: 'kamogawa',
    name: 'Kamogawa Riverbank',
    subtitle: 'Central Kyoto, Japan',
    current: false,
  },
];

export default function LocationPickerModal({
  visible,
  onClose,
  onSelect,
}: LocationPickerModalProps) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('kurasu');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LOCATIONS;
    return LOCATIONS.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.subtitle.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.headerRow}>
            <Text style={styles.title}>Add Location</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                setSelectedId('kurasu');
                onSelect('Kurasu Kyoto Stand');
              }}
            >
              <Text style={styles.useCurrentText}>Use Current</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchBox}>
            <Search color={colors.textSecondary} size={18} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search city, cafe, or landmark"
              placeholderTextColor={colors.textSecondary}
              value={query}
              onChangeText={setQuery}
            />
          </View>

          <View style={styles.list}>
            {filtered.map((loc, idx) => {
              const selected = selectedId === loc.id;
              return (
                <TouchableOpacity
                  key={loc.id}
                  style={[styles.row, idx > 0 && styles.rowDivider]}
                  activeOpacity={0.75}
                  onPress={() => {
                    setSelectedId(loc.id);
                    onSelect(loc.name);
                  }}
                >
                  <View
                    style={[
                      styles.iconCircle,
                      loc.current && styles.mintCircle,
                    ]}
                  >
                    {loc.current ? (
                      <Navigation color="#0D5C54" size={18} />
                    ) : (
                      <MapPin color={colors.textPrimary} size={18} />
                    )}
                  </View>

                  <View style={styles.rowInfo}>
                    <Text style={styles.locName}>{loc.name}</Text>
                    <Text style={styles.locSubtitle}>{loc.subtitle}</Text>
                  </View>

                  {selected && <Check color={colors.primary} size={18} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 23, 0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
    gap: 16,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D8C7C0',
    marginBottom: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  useCurrentText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  list: {
    gap: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F0E4DF',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F4EBE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mintCircle: {
    backgroundColor: '#98F5E1',
  },
  rowInfo: {
    flex: 1,
    gap: 2,
  },
  locName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  locSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
