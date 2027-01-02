import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  ChevronDown,
  Contrast,
  MessageSquareText,
  Phone,
  Search,
  X,
} from 'lucide-react-native';
import { colors, shadows } from '../../theme';
import { apiRequest } from '../../services/api';
import { getAuthSession, setAuthSession } from '../../services/authSession';
import AppToast from '../../components/AppToast';

interface ChangeMobileScreenProps {
  onBack?: () => void;
  onSendOtp?: () => void;
}

interface CountryItem {
  name: string;
  flag: string;
  dialCode: string;
}

export default function ChangeMobileScreen({
  onBack,
  onSendOtp,
}: ChangeMobileScreenProps) {
  const sessionUser = getAuthSession().user;
  const [phone, setPhone] = useState('');
  const [countries, setCountries] = useState<CountryItem[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<CountryItem>({
    name: 'India',
    flag: 'IN',
    dialCode: '+91',
  });
  const [countryModalOpen, setCountryModalOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [method, setMethod] = useState<'sms' | 'voice'>('sms');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoadingCountries(true);

    const loadCountries = async () => {
      try {
        const res = await fetch(
          'https://countriesnow.space/api/v0.1/countries/codes'
        );
        const json = (await res.json()) as {
          data?: Array<{ name?: string; dial_code?: string; code?: string }>;
        };
        if (active && Array.isArray(json.data) && json.data.length > 0) {
          const list: CountryItem[] = json.data
            .filter((item) => item.name && item.dial_code)
            .map((item) => ({
              name: item.name!,
              dialCode: item.dial_code!,
              flag: item.code || '',
            }))
            .sort((a, b) => a.name.localeCompare(b.name));
          setCountries(list);
          return;
        }
      } catch {
        // Fallback to restcountries
      }

      try {
        const res = await fetch(
          'https://restcountries.com/v3.1/all?fields=name,idd,cca2'
        );
        const data = (await res.json()) as Array<{
          name?: { common?: string };
          idd?: { root?: string; suffixes?: string[] };
          cca2?: string;
        }>;
        if (active && Array.isArray(data)) {
          const list: CountryItem[] = [];
          for (const item of data) {
            const root = item.idd?.root || '';
            const suffix = item.idd?.suffixes?.[0] || '';
            const dialCode = `${root}${suffix}`;
            const name = item.name?.common;
            if (name && dialCode) {
              list.push({ name, flag: item.cca2 || '', dialCode });
            }
          }
          list.sort((a, b) => a.name.localeCompare(b.name));
          setCountries(list);
        }
      } catch {
        // Ignore
      }
    };

    loadCountries().finally(() => {
      if (active) setLoadingCountries(false);
    });

    return () => {
      active = false;
    };
  }, []);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q)
    );
  }, [countries, countrySearch]);

  const handleSendOtp = async () => {
    const cleanPhone = phone.trim();
    if (cleanPhone.length < 7) {
      setError('Please enter a valid mobile number.');
      return;
    }

    const email = getAuthSession().email || sessionUser?.email;
    if (!email) {
      setError('Please sign in first.');
      return;
    }

    setError('');
    setSaving(true);
    try {
      const fullPhone = `${selectedCountry.dialCode} ${cleanPhone}`;
      await apiRequest('/api/auth/update-phone', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          phone: fullPhone,
        }),
      });
      if (sessionUser) {
        setAuthSession({
          user: { ...sessionUser, phone: fullPhone },
        });
      }
      onSendOtp?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not update mobile number.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppToast
        visible={Boolean(error)}
        message={error}
        onDismiss={() => setError('')}
      />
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
          <Text style={styles.headerTitle}>Change Mobile Number</Text>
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
        keyboardShouldPersistTaps="handled"
      >
        {/* Current Number Card */}
        <View style={styles.currentCard}>
          <View>
            <Text style={styles.currentLabel}>CURRENT NUMBER</Text>
            <Text style={styles.currentNumber}>
              {sessionUser?.phone || 'Not added yet'}
            </Text>
          </View>
          <View style={styles.primaryPill}>
            <Text style={styles.primaryText}>Primary</Text>
          </View>
        </View>

        {/* New Mobile Number */}
        <Text style={styles.fieldLabel}>New Mobile Number</Text>
        <View style={styles.phoneRow}>
          <TouchableOpacity
            style={styles.countryPill}
            onPress={() => setCountryModalOpen(true)}
            activeOpacity={0.8}
          >
            {selectedCountry.flag ? (
              <Image
                source={{
                  uri: `https://flagcdn.com/w40/${selectedCountry.flag.toLowerCase()}.png`,
                }}
                style={{ width: 20, height: 14, borderRadius: 2 }}
                resizeMode="cover"
              />
            ) : null}
            <Text style={styles.countryText}>{selectedCountry.dialCode}</Text>
            <ChevronDown
              color={colors.textPrimary}
              size={15}
              strokeWidth={2.2}
            />
          </TouchableOpacity>

          <View
            style={[
              styles.inputBox,
              isFocused && styles.inputBoxFocused,
            ]}
          >
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="(000) 000-0000"
              placeholderTextColor="#8F7872"
              keyboardType="phone-pad"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
          </View>
        </View>

        <Text style={styles.helperText}>
          Used for login alerts, two-factor recovery, and friend discovery if
          enabled.
        </Text>

        {/* VERIFICATION METHOD */}
        <Text style={styles.sectionLabel}>VERIFICATION METHOD</Text>
        <View style={styles.groupCard}>
          <TouchableOpacity
            style={[styles.methodRow, styles.rowBorder]}
            onPress={() => setMethod('sms')}
            activeOpacity={0.75}
          >
            <MessageSquareText
              color={method === 'sms' ? colors.primary : colors.textSecondary}
              size={20}
              strokeWidth={1.9}
            />
            <View style={styles.methodInfo}>
              <Text style={styles.methodTitle}>Text Message (SMS)</Text>
              <Text style={styles.methodSub}>
                Standard carrier rates may apply
              </Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                method === 'sms' && styles.radioOuterSelected,
              ]}
            >
              {method === 'sms' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.methodRow}
            onPress={() => setMethod('voice')}
            activeOpacity={0.75}
          >
            <Phone
              color={method === 'voice' ? colors.primary : colors.textSecondary}
              size={19}
              strokeWidth={1.9}
            />
            <View style={styles.methodInfo}>
              <Text style={styles.methodTitle}>Automated Voice Call</Text>
              <Text style={styles.methodSub}>
                Receive a spoken 6-digit code
              </Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                method === 'voice' && styles.radioOuterSelected,
              ]}
            >
              {method === 'voice' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.sendBtn, saving && { opacity: 0.7 }]}
          onPress={handleSendOtp}
          disabled={saving}
          activeOpacity={0.85}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.sendBtnText}>Send OTP</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Country Code Picker Modal */}
      <Modal
        visible={countryModalOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setCountryModalOpen(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }}>
          <View
            style={{
              backgroundColor: colors.surface,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              maxHeight: '75%',
              paddingHorizontal: 16,
              paddingTop: 14,
              paddingBottom: 24,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: colors.textPrimary }}>
                Select Country Code
              </Text>
              <TouchableOpacity onPress={() => setCountryModalOpen(false)}>
                <X color={colors.textPrimary} size={20} />
              </TouchableOpacity>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                backgroundColor: colors.background,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: 10,
                paddingHorizontal: 12,
                height: 42,
                marginBottom: 10,
              }}
            >
              <Search color={colors.textSecondary} size={16} />
              <TextInput
                value={countrySearch}
                onChangeText={setCountrySearch}
                placeholder="Search country or code..."
                placeholderTextColor="#8F7872"
                style={{ flex: 1, color: colors.textPrimary, fontSize: 14 }}
              />
            </View>

            {loadingCountries ? (
              <ActivityIndicator color={colors.primary} style={{ marginVertical: 24 }} />
            ) : (
              <FlatList
                data={filteredCountries}
                keyExtractor={(item, idx) => `${item.name}-${idx}`}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedCountry(item);
                      setCountryModalOpen(false);
                      setCountrySearch('');
                    }}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingVertical: 12,
                      borderBottomWidth: 1,
                      borderBottomColor: colors.border,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                      {item.flag ? (
                        <Image
                          source={{
                            uri: `https://flagcdn.com/w40/${item.flag.toLowerCase()}.png`,
                          }}
                          style={{ width: 24, height: 16, borderRadius: 2 }}
                          resizeMode="cover"
                        />
                      ) : null}
                      <Text style={{ fontSize: 14, color: colors.textPrimary, flex: 1 }}>
                        {item.name}
                      </Text>
                    </View>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: colors.primary }}>
                      {item.dialCode}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        </View>
      </Modal>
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
    fontSize: 18,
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
    paddingBottom: 24,
  },
  currentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 20,
  },
  currentLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
  },
  currentNumber: {
    marginTop: 3,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  primaryPill: {
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  primaryText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#14532D',
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  countryPill: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FCF2EB',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
  },
  countryText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  inputBox: {
    flex: 1,
    height: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  inputBoxFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  input: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  helperText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
    marginBottom: 22,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.7,
    marginBottom: 10,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 15,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  methodSub: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#C9ADA6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderWidth: 6,
    borderColor: colors.primary,
  },
  radioInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sendBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  sendBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
