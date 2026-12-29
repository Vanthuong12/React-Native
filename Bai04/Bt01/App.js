import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@settings_app_config_v1';

const DEFAULT_SETTINGS = {
  fullName: '',
  email: '',
  language: 'vi',
  fontSize: 'medium',
  darkMode: true,
  notifications: true,
};

const FONT_SCALE = {
  small: 13.5,
  medium: 15.5,
  large: 18.5,
};

const I18N = {
  vi: {
    title: 'Cài đặt cá nhân',
    subtitle: 'Đồng bộ cục bộ · AsyncStorage',
    unnamed: 'Chưa đặt tên',
    noEmail: 'Chưa cập nhật email',
    notifOn: 'Thông báo: Bật',
    notifOff: 'Thông báo: Tắt',
    personalInfo: 'Thông tin cá nhân',
    fullName: 'Họ và tên',
    email: 'Email',
    language: 'Ngôn ngữ',
    fontSize: 'Cỡ chữ',
    appearance: 'Giao diện & Thông báo',
    darkMode: 'Chế độ tối (Dark Mode)',
    darkModeSub: 'Giảm chói mắt khi dùng ban đêm',
    notifications: 'Thông báo đẩy',
    notificationsSub: 'Nhận cảnh báo & cập nhật quan trọng',
    save: 'Lưu cấu hình',
    saving: 'Đang lưu...',
    savedBadge: 'Đã đồng bộ',
    dirtyBadge: 'Chưa lưu',
    reset: 'Khôi phục mặc định',
    savedMsg: 'Đã lưu cấu hình vào AsyncStorage.',
    resetDoneMsg: 'Đã khôi phục cài đặt mặc định.',
    resetTitle: 'Khôi phục cài đặt mặc định?',
    resetMsg: 'Họ tên, email, ngôn ngữ, cỡ chữ và các tùy chọn sẽ quay về trạng thái ban đầu.',
    cancel: 'Hủy',
    confirm: 'Đặt lại ngay',
    small: 'Nhỏ',
    medium: 'Vừa',
    large: 'Lớn',
    viLabel: 'Tiếng Việt',
    enLabel: 'English',
  },
  en: {
    title: 'My Settings',
    subtitle: 'Local persistence · AsyncStorage',
    unnamed: 'Unnamed user',
    noEmail: 'No email set',
    notifOn: 'Alerts: On',
    notifOff: 'Alerts: Off',
    personalInfo: 'Personal Information',
    fullName: 'Full Name',
    email: 'Email',
    language: 'Language',
    fontSize: 'Font Size',
    appearance: 'Appearance & Alerts',
    darkMode: 'Dark Mode',
    darkModeSub: 'Easier on the eyes in low light',
    notifications: 'Push Notifications',
    notificationsSub: 'Receive alerts and important updates',
    save: 'Save Settings',
    saving: 'Saving...',
    savedBadge: 'Synced',
    dirtyBadge: 'Unsaved',
    reset: 'Reset to Default',
    savedMsg: 'Settings saved to AsyncStorage.',
    resetDoneMsg: 'Default settings restored.',
    resetTitle: 'Reset to default settings?',
    resetMsg: 'Name, email, language, font size, and toggles will return to initial values.',
    cancel: 'Cancel',
    confirm: 'Reset now',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    viLabel: 'Tiếng Việt',
    enLabel: 'English',
  },
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [lastSaved, setLastSaved] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [resetModalVisible, setResetModalVisible] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const toastOpacity = useRef(new Animated.Value(0)).current;

  const showToast = (msg) => {
    setToast(msg);
    Animated.sequence([
      Animated.timing(toastOpacity, { toValue: 1, duration: 180, useNativeDriver: true }),
      Animated.delay(2200),
      Animated.timing(toastOpacity, { toValue: 0, duration: 260, useNativeDriver: true }),
    ]).start(({ finished }) => {
      if (finished) setToast('');
    });
  };

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const merged = { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
          setSettings(merged);
          setLastSaved(merged);
        }
      } catch (err) {
        console.error('Load settings error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  const isDirty = useMemo(
    () => JSON.stringify(settings) !== JSON.stringify(lastSaved),
    [settings, lastSaved]
  );

  const persistSettings = async (nextSettings, messageKey) => {
    setSaving(true);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextSettings));
      setSettings(nextSettings);
      setLastSaved(nextSettings);
      const dict = I18N[nextSettings.language];
      if (messageKey && dict[messageKey]) {
        showToast(dict[messageKey]);
      }
    } catch (err) {
      console.error('Save settings error:', err);
      Alert.alert('Lỗi', 'Không thể lưu cấu hình vào AsyncStorage.');
    } finally {
      setSaving(false);
    }
  };

  const updateInstant = (key, value) => {
    const next = { ...settings, [key]: value };
    persistSettings(next, null);
  };

  const handleConfirmReset = async () => {
    setResetModalVisible(false);
    await persistSettings(DEFAULT_SETTINGS, 'resetDoneMsg');
  };

  const t = I18N[settings.language];
  const baseFont = FONT_SCALE[settings.fontSize] || 15.5;

  const theme = useMemo(
    () =>
      settings.darkMode
        ? {
            bg: '#060913',
            frameBg: '#0b1120',
            card: '#111827',
            cardAlt: '#172033',
            inputBg: '#0f172a',
            text: '#f8fafc',
            muted: '#94a3b8',
            border: 'rgba(148, 163, 184, 0.16)',
            accent: '#38bdf8',
            accentSoft: 'rgba(56, 189, 248, 0.14)',
            success: '#34d399',
            successSoft: 'rgba(52, 211, 153, 0.14)',
            warn: '#fbbf24',
            warnSoft: 'rgba(251, 191, 36, 0.14)',
            danger: '#f87171',
            dangerSoft: 'rgba(248, 113, 113, 0.14)',
            backdrop: 'rgba(2, 6, 23, 0.72)',
          }
        : {
            bg: '#e2e8f0',
            frameBg: '#f8fafc',
            card: '#ffffff',
            cardAlt: '#f1f5f9',
            inputBg: '#f8fafc',
            text: '#0f172a',
            muted: '#475569',
            border: 'rgba(15, 23, 42, 0.1)',
            accent: '#0284c7',
            accentSoft: 'rgba(2, 132, 199, 0.1)',
            success: '#059669',
            successSoft: 'rgba(5, 150, 105, 0.12)',
            warn: '#d97706',
            warnSoft: 'rgba(217, 119, 6, 0.12)',
            danger: '#dc2626',
            dangerSoft: 'rgba(220, 38, 38, 0.1)',
            backdrop: 'rgba(15, 23, 42, 0.45)',
          },
    [settings.darkMode]
  );

  const initials = useMemo(() => {
    const clean = settings.fullName.trim();
    if (!clean) return '•';
    const parts = clean.split(/\s+/);
    return parts.length === 1
      ? parts[0].slice(0, 2).toUpperCase()
      : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [settings.fullName]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.centered, { backgroundColor: theme.bg }]}>
        <ActivityIndicator size="large" color={theme.accent} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={settings.darkMode ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.mobileFrame,
            { backgroundColor: theme.frameBg, borderColor: theme.border },
            Platform.OS === 'web' && styles.webFrame,
          ]}
        >
          {/* Header */}
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: theme.text, fontSize: baseFont + 8 }]}>
                {t.title}
              </Text>
              <Text style={[styles.subtitle, { color: theme.muted, fontSize: baseFont - 3 }]}>
                {t.subtitle}
              </Text>
            </View>
            <View
              style={[
                styles.statusPill,
                {
                  backgroundColor: isDirty ? theme.warnSoft : theme.successSoft,
                  borderColor: isDirty ? theme.warn : theme.success,
                },
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: isDirty ? theme.warn : theme.success },
                ]}
              />
              <Text
                style={{
                  color: isDirty ? theme.warn : theme.success,
                  fontSize: 12,
                  fontWeight: '700',
                }}
              >
                {isDirty ? t.dirtyBadge : t.savedBadge}
              </Text>
            </View>
          </View>

          {/* Live profile preview */}
          <View
            style={[
              styles.profileCard,
              { backgroundColor: theme.cardAlt, borderColor: theme.border },
            ]}
          >
            <View
              style={[
                styles.avatar,
                { backgroundColor: theme.accentSoft, borderColor: theme.accent },
              ]}
            >
              <Text style={[styles.avatarText, { color: theme.accent }]}>{initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                numberOfLines={1}
                style={{
                  color: settings.fullName.trim() ? theme.text : theme.muted,
                  fontSize: baseFont + 1,
                  fontWeight: '700',
                }}
              >
                {settings.fullName.trim() || t.unnamed}
              </Text>
              <Text
                numberOfLines={1}
                style={{ color: theme.muted, fontSize: baseFont - 2.5, marginTop: 2 }}
              >
                {settings.email.trim() || t.noEmail}
              </Text>
              <View style={styles.metaRow}>
                <View style={[styles.miniTag, { backgroundColor: theme.accentSoft }]}>
                  <Text style={{ color: theme.accent, fontSize: 11, fontWeight: '600' }}>
                    {settings.language.toUpperCase()} · {t[settings.fontSize]}
                  </Text>
                </View>
                <View
                  style={[
                    styles.miniTag,
                    {
                      backgroundColor: settings.notifications
                        ? theme.successSoft
                        : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: settings.notifications ? theme.success : theme.muted,
                      fontSize: 11,
                      fontWeight: '600',
                    }}
                  >
                    {settings.notifications ? t.notifOn : t.notifOff}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Personal info */}
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.sectionLabel, { color: theme.muted }]}>
              {t.personalInfo.toUpperCase()}
            </Text>

            <Text style={[styles.fieldLabel, { color: theme.text, fontSize: baseFont - 1.5 }]}>
              {t.fullName}
            </Text>
            <TextInput
              value={settings.fullName}
              onFocus={() => setFocusedField('fullName')}
              onBlur={() => setFocusedField(null)}
              onChangeText={(text) => setSettings((prev) => ({ ...prev, fullName: text }))}
              placeholder={t.fullName}
              placeholderTextColor={theme.muted}
              style={[
                styles.input,
                {
                  backgroundColor: theme.inputBg,
                  color: theme.text,
                  fontSize: baseFont,
                  borderColor: focusedField === 'fullName' ? theme.accent : theme.border,
                },
              ]}
            />

            <Text style={[styles.fieldLabel, { color: theme.text, fontSize: baseFont - 1.5 }]}>
              {t.email}
            </Text>
            <TextInput
              value={settings.email}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              onChangeText={(text) => setSettings((prev) => ({ ...prev, email: text }))}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder={t.email}
              placeholderTextColor={theme.muted}
              style={[
                styles.input,
                {
                  backgroundColor: theme.inputBg,
                  color: theme.text,
                  fontSize: baseFont,
                  borderColor: focusedField === 'email' ? theme.accent : theme.border,
                },
              ]}
            />

            <Text style={[styles.fieldLabel, { color: theme.text, fontSize: baseFont - 1.5 }]}>
              {t.language}
            </Text>
            <View
              style={[
                styles.segmented,
                { backgroundColor: theme.inputBg, borderColor: theme.border },
              ]}
            >
              {[
                { key: 'vi', label: t.viLabel },
                { key: 'en', label: t.enLabel },
              ].map((item) => {
                const active = settings.language === item.key;
                return (
                  <TouchableOpacity
                    key={item.key}
                    activeOpacity={0.8}
                    onPress={() => updateInstant('language', item.key)}
                    style={[styles.segmentItem, active && { backgroundColor: theme.accent }]}
                  >
                    <Text
                      style={{
                        color: active ? '#ffffff' : theme.text,
                        fontWeight: '600',
                        fontSize: baseFont - 2,
                      }}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.fieldLabel, { color: theme.text, fontSize: baseFont - 1.5 }]}>
              {t.fontSize}
            </Text>
            <View
              style={[
                styles.segmented,
                { backgroundColor: theme.inputBg, borderColor: theme.border },
              ]}
            >
              {[
                { key: 'small', label: t.small },
                { key: 'medium', label: t.medium },
                { key: 'large', label: t.large },
              ].map((item) => {
                const active = settings.fontSize === item.key;
                return (
                  <TouchableOpacity
                    key={item.key}
                    activeOpacity={0.8}
                    onPress={() => updateInstant('fontSize', item.key)}
                    style={[styles.segmentItem, active && { backgroundColor: theme.accent }]}
                  >
                    <Text
                      style={{
                        color: active ? '#ffffff' : theme.text,
                        fontWeight: '600',
                        fontSize: baseFont - 2,
                      }}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Appearance & notifications */}
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.sectionLabel, { color: theme.muted }]}>
              {t.appearance.toUpperCase()}
            </Text>

            <View style={styles.rowSetting}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={{ color: theme.text, fontSize: baseFont, fontWeight: '600' }}>
                  {t.darkMode}
                </Text>
                <Text style={{ color: theme.muted, fontSize: baseFont - 3, marginTop: 2 }}>
                  {t.darkModeSub}
                </Text>
              </View>
              <Switch
                value={settings.darkMode}
                onValueChange={(val) => updateInstant('darkMode', val)}
                trackColor={{ false: '#475569', true: theme.accent }}
                thumbColor="#ffffff"
              />
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.rowSetting}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={{ color: theme.text, fontSize: baseFont, fontWeight: '600' }}>
                  {t.notifications}
                </Text>
                <Text style={{ color: theme.muted, fontSize: baseFont - 3, marginTop: 2 }}>
                  {t.notificationsSub}
                </Text>
              </View>
              <Switch
                value={settings.notifications}
                onValueChange={(val) => updateInstant('notifications', val)}
                trackColor={{ false: '#475569', true: theme.accent }}
                thumbColor="#ffffff"
              />
            </View>
          </View>

          {/* Actions */}
          <TouchableOpacity
            activeOpacity={0.85}
            disabled={saving}
            onPress={() => persistSettings(settings, 'savedMsg')}
            style={[
              styles.primaryBtn,
              {
                backgroundColor: isDirty ? theme.accent : theme.cardAlt,
                borderColor: isDirty ? theme.accent : theme.border,
                borderWidth: 1,
              },
            ]}
          >
            <Text
              style={{
                color: isDirty ? '#ffffff' : theme.text,
                fontSize: baseFont,
                fontWeight: '700',
              }}
            >
              {saving ? t.saving : t.save}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setResetModalVisible(true)}
            style={[
              styles.resetBtn,
              { backgroundColor: theme.dangerSoft, borderColor: theme.danger },
            ]}
          >
            <Text style={{ color: theme.danger, fontSize: baseFont, fontWeight: '700' }}>
              {t.reset}
            </Text>
          </TouchableOpacity>

          {toast ? (
            <Animated.View
              style={[
                styles.toast,
                {
                  opacity: toastOpacity,
                  backgroundColor: theme.card,
                  borderColor: theme.success,
                },
              ]}
            >
              <Text style={{ color: theme.success, fontSize: 13, fontWeight: '600' }}>
                ✓ {toast}
              </Text>
            </Animated.View>
          ) : null}
        </View>
      </ScrollView>

      {/* Confirmation Modal */}
      <Modal
        transparent
        animationType="fade"
        visible={resetModalVisible}
        onRequestClose={() => setResetModalVisible(false)}
      >
        <View style={[styles.backdrop, { backgroundColor: theme.backdrop }]}>
          <View
            style={[styles.modalCard, { backgroundColor: theme.card, borderColor: theme.border }]}
          >
            <Text style={[styles.modalTitle, { color: theme.text }]}>{t.resetTitle}</Text>
            <Text style={[styles.modalBody, { color: theme.muted }]}>{t.resetMsg}</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setResetModalVisible(false)}
                style={[
                  styles.modalBtn,
                  { backgroundColor: theme.cardAlt, borderColor: theme.border, borderWidth: 1 },
                ]}
              >
                <Text style={{ color: theme.text, fontWeight: '600' }}>{t.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleConfirmReset}
                style={[styles.modalBtn, { backgroundColor: theme.danger }]}
              >
                <Text style={{ color: '#ffffff', fontWeight: '700' }}>{t.confirm}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 36,
    alignItems: 'center',
  },
  mobileFrame: {
    width: '100%',
    padding: 18,
    gap: 14,
  },
  webFrame: {
    maxWidth: 430,
    borderRadius: 28,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 22 },
    shadowOpacity: 0.35,
    shadowRadius: 36,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: { fontWeight: '800', letterSpacing: -0.4 },
  subtitle: { marginTop: 2 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusDot: { width: 7, height: 7, borderRadius: 999 },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 17, fontWeight: '800' },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 7 },
  miniTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.9,
    marginBottom: 8,
  },
  fieldLabel: { fontWeight: '600', marginTop: 10, marginBottom: 6 },
  input: {
    borderWidth: 1.2,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  segmented: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 3,
    gap: 4,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowSetting: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  divider: { height: 1, marginVertical: 12 },
  primaryBtn: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetBtn: {
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toast: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    gap: 10,
  },
  modalTitle: { fontSize: 17, fontWeight: '800' },
  modalBody: { fontSize: 14, lineHeight: 20 },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
});