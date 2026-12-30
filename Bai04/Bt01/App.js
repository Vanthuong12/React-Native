import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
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
  small: { title: 20, body: 13.5, label: 12.5 },
  medium: { title: 22, body: 15, label: 13.5 },
  large: { title: 25, body: 17, label: 15 },
};

const COPY = {
  vi: {
    title: 'Cài đặt cá nhân',
    subtitle: 'AsyncStorage · Tự động đồng bộ',
    profile: 'Thông tin cá nhân',
    fullName: 'Họ và tên',
    fullNamePlaceholder: 'Nhập họ tên',
    email: 'Email',
    emailPlaceholder: 'Nhập email',
    appearance: 'Giao diện & hiển thị',
    darkMode: 'Chế độ tối (Dark Mode)',
    darkModeHint: 'Tắt để chuyển sang Light Mode',
    language: 'Ngôn ngữ',
    fontSize: 'Cỡ chữ',
    fontSmall: 'Nhỏ',
    fontMedium: 'Vừa',
    fontLarge: 'Lớn',
    notifications: 'Thông báo',
    notificationsHint: 'Nhận nhắc nhở và cập nhật',
    saveBtn: 'Lưu cấu hình',
    resetBtn: 'Khôi phục mặc định',
    savedMsg: 'Đã lưu cấu hình vào AsyncStorage.',
    resetDoneMsg: 'Đã khôi phục cài đặt mặc định.',
    modalTitle: 'Khôi phục mặc định?',
    modalBody: 'Toàn bộ thông tin và tùy chỉnh hiện tại sẽ về trạng thái ban đầu.',
    cancel: 'Hủy',
    confirm: 'Xác nhận',
  },
  en: {
    title: 'Personal Settings',
    subtitle: 'AsyncStorage · Auto synced',
    profile: 'Profile',
    fullName: 'Full name',
    fullNamePlaceholder: 'Enter full name',
    email: 'Email',
    emailPlaceholder: 'Enter email',
    appearance: 'Appearance',
    darkMode: 'Dark Mode',
    darkModeHint: 'Turn off for Light Mode',
    language: 'Language',
    fontSize: 'Font size',
    fontSmall: 'Small',
    fontMedium: 'Medium',
    fontLarge: 'Large',
    notifications: 'Notifications',
    notificationsHint: 'Receive reminders and updates',
    saveBtn: 'Save settings',
    resetBtn: 'Reset to default',
    savedMsg: 'Settings saved to AsyncStorage.',
    resetDoneMsg: 'Restored default settings.',
    modalTitle: 'Reset to default?',
    modalBody: 'All current profile fields and preferences will be reset.',
    cancel: 'Cancel',
    confirm: 'Confirm',
  },
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState('');
  const [resetModalVisible, setResetModalVisible] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setSettings({ ...DEFAULT_SETTINGS, ...parsed });
        }
      } catch (err) {
        console.warn('Load settings error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  const persistSettings = async (nextSettings, msgKey) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextSettings));
      setSettings(nextSettings);
      const t = COPY[nextSettings.language] || COPY.vi;
      if (msgKey && t[msgKey]) setStatusMsg(t[msgKey]);
    } catch (err) {
      console.warn('Save settings error:', err);
    }
  };

  const handleConfirmReset = async () => {
    setResetModalVisible(false);
    await persistSettings(DEFAULT_SETTINGS, 'resetDoneMsg');
  };

  const t = COPY[settings.language] || COPY.vi;
  const scale = FONT_SCALE[settings.fontSize] || FONT_SCALE.medium;

  const palette = useMemo(
    () =>
      settings.darkMode
        ? {
            outer: '#060913',
            frame: '#0b1120',
            card: '#111827',
            input: '#0f172a',
            border: 'rgba(148, 163, 184, 0.22)',
            text: '#f8fafc',
            muted: '#94a3b8',
            accent: '#38bdf8',
            accentText: '#060913',
          }
        : {
            outer: '#e2e8f0',
            frame: '#f8fafc',
            card: '#ffffff',
            input: '#f1f5f9',
            border: 'rgba(15, 23, 42, 0.14)',
            text: '#0f172a',
            muted: '#475569',
            accent: '#0284c7',
            accentText: '#ffffff',
          },
    [settings.darkMode]
  );

  if (loading) {
    return (
      <SafeAreaView style={[styles.centered, { backgroundColor: palette.outer }]}>
        <ActivityIndicator size="large" color={palette.accent} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.outer }]}>
      <StatusBar barStyle={settings.darkMode ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={[
          styles.frame,
          { backgroundColor: palette.frame, borderColor: palette.border },
          Platform.OS === 'web' && styles.webFrame,
        ]}
      >
        <View>
          <Text style={[styles.title, { color: palette.text, fontSize: scale.title }]}>
            {t.title}
          </Text>
          <Text style={[styles.subtitle, { color: palette.muted, fontSize: scale.label }]}>
            {t.subtitle}
          </Text>
        </View>

        {statusMsg ? (
          <View style={[styles.banner, { borderColor: palette.accent }]}>
            <Text style={[styles.bannerText, { color: palette.accent, fontSize: scale.label }]}>
              {statusMsg}
            </Text>
          </View>
        ) : null}

        <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <Text style={[styles.sectionTitle, { color: palette.text, fontSize: scale.body }]}>
            {t.profile}
          </Text>
          <Text style={[styles.label, { color: palette.muted, fontSize: scale.label }]}>
            {t.fullName}
          </Text>
          <TextInput
            value={settings.fullName}
            onChangeText={(v) => setSettings((s) => ({ ...s, fullName: v }))}
            placeholder={t.fullNamePlaceholder}
            placeholderTextColor={palette.muted}
            style={[
              styles.input,
              {
                backgroundColor: palette.input,
                borderColor: palette.border,
                color: palette.text,
                fontSize: scale.body,
              },
            ]}
          />
          <Text style={[styles.label, { color: palette.muted, fontSize: scale.label }]}>
            {t.email}
          </Text>
          <TextInput
            value={settings.email}
            onChangeText={(v) => setSettings((s) => ({ ...s, email: v }))}
            placeholder={t.emailPlaceholder}
            placeholderTextColor={palette.muted}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[
              styles.input,
              {
                backgroundColor: palette.input,
                borderColor: palette.border,
                color: palette.text,
                fontSize: scale.body,
              },
            ]}
          />
        </View>

        <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <Text style={[styles.sectionTitle, { color: palette.text, fontSize: scale.body }]}>
            {t.appearance}
          </Text>

          <View style={styles.rowBetween}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowTitle, { color: palette.text, fontSize: scale.body }]}>
                {t.darkMode}
              </Text>
              <Text style={[styles.rowHint, { color: palette.muted, fontSize: scale.label }]}>
                {t.darkModeHint}
              </Text>
            </View>
            <Switch
              value={settings.darkMode}
              onValueChange={(v) =>
                persistSettings({ ...settings, darkMode: v }, 'savedMsg')
              }
            />
          </View>

          <Text style={[styles.label, { color: palette.muted, fontSize: scale.label }]}>
            {t.language}
          </Text>
          <View style={styles.chipRow}>
            {[
              { id: 'vi', label: 'Tiếng Việt' },
              { id: 'en', label: 'English' },
            ].map((opt) => {
              const active = settings.language === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  onPress={() =>
                    persistSettings({ ...settings, language: opt.id }, 'savedMsg')
                  }
                  style={[
                    styles.chip,
                    { borderColor: palette.border },
                    active && { backgroundColor: palette.accent, borderColor: palette.accent },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: active ? palette.accentText : palette.text, fontSize: scale.label },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.label, { color: palette.muted, fontSize: scale.label }]}>
            {t.fontSize}
          </Text>
          <View style={styles.chipRow}>
            {[
              { id: 'small', label: t.fontSmall },
              { id: 'medium', label: t.fontMedium },
              { id: 'large', label: t.fontLarge },
            ].map((opt) => {
              const active = settings.fontSize === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  onPress={() =>
                    persistSettings({ ...settings, fontSize: opt.id }, 'savedMsg')
                  }
                  style={[
                    styles.chip,
                    { borderColor: palette.border },
                    active && { backgroundColor: palette.accent, borderColor: palette.accent },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: active ? palette.accentText : palette.text, fontSize: scale.label },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.rowBetween}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowTitle, { color: palette.text, fontSize: scale.body }]}>
                {t.notifications}
              </Text>
              <Text style={[styles.rowHint, { color: palette.muted, fontSize: scale.label }]}>
                {t.notificationsHint}
              </Text>
            </View>
            <Switch
              value={settings.notifications}
              onValueChange={(v) =>
                persistSettings({ ...settings, notifications: v }, 'savedMsg')
              }
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: palette.accent }]}
          onPress={() => persistSettings(settings, 'savedMsg')}
        >
          <Text style={[styles.primaryBtnText, { color: palette.accentText, fontSize: scale.body }]}>
            {t.saveBtn}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryBtn, { borderColor: palette.border }]}
          onPress={() => setResetModalVisible(true)}
        >
          <Text style={[styles.secondaryBtnText, { color: palette.text, fontSize: scale.body }]}>
            {t.resetBtn}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        transparent
        animationType="fade"
        visible={resetModalVisible}
        onRequestClose={() => setResetModalVisible(false)}
      >
        <View style={styles.backdrop}>
          <View style={[styles.modalCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
            <Text style={[styles.modalTitle, { color: palette.text }]}>{t.modalTitle}</Text>
            <Text style={[styles.modalBody, { color: palette.muted }]}>{t.modalBody}</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: palette.input }]}
                onPress={() => setResetModalVisible(false)}
              >
                <Text style={{ color: palette.text, fontWeight: '600' }}>{t.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: '#ef4444' }]}
                onPress={handleConfirmReset}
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
  frame: { flexGrow: 1, width: '100%', alignSelf: 'center', padding: 16, gap: 12 },
  webFrame: { maxWidth: 440, marginVertical: 14, borderRadius: 26, borderWidth: 1 },
  title: { fontWeight: '800' },
  subtitle: { marginTop: 2 },
  banner: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
  },
  bannerText: { fontWeight: '600' },
  card: { borderWidth: 1, borderRadius: 16, padding: 14, gap: 10 },
  sectionTitle: { fontWeight: '800' },
  label: { fontWeight: '600', marginTop: 2 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  rowTitle: { fontWeight: '700' },
  rowHint: { marginTop: 2 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  chipText: { fontWeight: '700' },
  primaryBtn: { borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  primaryBtnText: { fontWeight: '800' },
  secondaryBtn: { borderWidth: 1, borderRadius: 14, paddingVertical: 12, alignItems: 'center' },
  secondaryBtnText: { fontWeight: '700' },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  modalCard: { width: '100%', maxWidth: 360, borderWidth: 1, borderRadius: 20, padding: 18, gap: 10 },
  modalTitle: { fontSize: 17, fontWeight: '800' },
  modalBody: { fontSize: 13.5, lineHeight: 20 },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  modalBtn: { flex: 1, borderRadius: 12, paddingVertical: 11, alignItems: 'center' },
});