import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@profile_app_student_v1';

const EMPTY_FORM = {
  studentId: '',
  fullName: '',
  className: '',
  email: '',
  hobbies: '',
};

const storageAdapter = {
  async getItem(key) {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value !== null) return value;
    } catch (_) {}
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
    return null;
  },
  async setItem(key, value) {
    let saved = false;
    try {
      await AsyncStorage.setItem(key, value);
      saved = true;
    } catch (_) {}
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
      saved = true;
    }
    if (!saved) throw new Error('Storage unavailable');
  },
  async removeItem(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (_) {}
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  },
};

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [savedProfile, setSavedProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState('Đang tải hồ sơ đã lưu...');
  const [isError, setIsError] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const showNotice = (message, error = false) => {
    setFeedback(message);
    setIsError(error);
  };

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const raw = await storageAdapter.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setSavedProfile(parsed);
          setForm({ ...EMPTY_FORM, ...parsed });
          showNotice('Đã tự động đọc hồ sơ đã lưu.', false);
        } else {
          showNotice('Chưa có hồ sơ nào được lưu. Vui lòng nhập thông tin.', false);
        }
      } catch (err) {
        showNotice('Không thể đọc dữ liệu lưu trữ.', true);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (isError) setIsError(false);
  };

  const validateForm = () => {
    const studentId = form.studentId.trim();
    const fullName = form.fullName.trim();
    const className = form.className.trim();
    const email = form.email.trim();
    const hobbies = form.hobbies.trim();

    if (!studentId || !fullName || !className || !email || !hobbies) {
      showNotice(
        'Vui lòng nhập đầy đủ mã sinh viên, họ tên, lớp, email và sở thích.',
        true
      );
      return null;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      showNotice('Email không hợp lệ. Vui lòng kiểm tra lại.', true);
      return null;
    }

    return {
      studentId,
      fullName,
      className,
      email,
      hobbies,
      updatedAt: new Date().toLocaleString('vi-VN'),
    };
  };

  const handleSaveOrUpdate = async () => {
    const payload = validateForm();
    if (!payload) return;

    const isUpdate = Boolean(savedProfile);

    try {
      await storageAdapter.setItem(STORAGE_KEY, JSON.stringify(payload));
      setSavedProfile(payload);
      setForm(payload);
      showNotice(
        isUpdate
          ? 'Đã cập nhật hồ sơ thành công.'
          : 'Đã lưu hồ sơ mới thành công.',
        false
      );
    } catch (err) {
      showNotice('Lưu hồ sơ thất bại. Vui lòng thử lại.', true);
    }
  };

  const performDelete = async () => {
    try {
      await storageAdapter.removeItem(STORAGE_KEY);
      setSavedProfile(null);
      setForm(EMPTY_FORM);
      setDeleteModalVisible(false);
      showNotice('Đã xóa hồ sơ thành công.', false);
    } catch (err) {
      setDeleteModalVisible(false);
      showNotice('Không thể xóa hồ sơ. Vui lòng thử lại.', true);
    }
  };

  const handleRequestDelete = () => {
    if (!savedProfile) {
      showNotice('Chưa có hồ sơ đã lưu để xóa.', true);
      return;
    }

    if (Platform.OS === 'web') {
      setDeleteModalVisible(true);
      return;
    }

    Alert.alert(
      'Xác nhận xóa hồ sơ',
      'Bạn có chắc chắn muốn xóa toàn bộ hồ sơ cá nhân đã lưu không?',
      [
        { text: 'Hủy bỏ', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: performDelete },
      ]
    );
  };

  const handleResetForm = () => {
    if (savedProfile) {
      setForm(savedProfile);
      showNotice('Đã khôi phục dữ liệu theo hồ sơ đang lưu.', false);
    } else {
      setForm(EMPTY_FORM);
      showNotice('Đã làm trống biểu mẫu.', false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.badge}>Bài 3 • AsyncStorage</Text>
            <Text style={styles.title}>Ứng dụng hồ sơ cá nhân</Text>
            <Text style={styles.subtitle}>
              Lưu, tự động khôi phục, cập nhật và xóa hồ sơ sinh viên.
            </Text>

            <View style={[styles.feedbackBox, isError && styles.feedbackError]}>
              <Text
                style={[
                  styles.feedbackText,
                  isError && styles.feedbackErrorText,
                ]}
              >
                {feedback}
              </Text>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Mã sinh viên *</Text>
              <TextInput
                style={styles.input}
                placeholder="VD: SV2026001"
                placeholderTextColor="#94A3B8"
                value={form.studentId}
                onChangeText={(v) => handleChange('studentId', v)}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Họ tên *</Text>
              <TextInput
                style={styles.input}
                placeholder="VD: Cao Văn Thượng"
                placeholderTextColor="#94A3B8"
                value={form.fullName}
                onChangeText={(v) => handleChange('fullName', v)}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Lớp *</Text>
              <TextInput
                style={styles.input}
                placeholder="VD: K18-CNTT"
                placeholderTextColor="#94A3B8"
                value={form.className}
                onChangeText={(v) => handleChange('className', v)}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email *</Text>
              <TextInput
                style={styles.input}
                placeholder="VD: thuong.cv@example.edu.vn"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                value={form.email}
                onChangeText={(v) => handleChange('email', v)}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Sở thích *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="VD: Lập trình React Native, đọc sách, chạy bộ"
                placeholderTextColor="#94A3B8"
                multiline
                value={form.hobbies}
                onChangeText={(v) => handleChange('hobbies', v)}
              />
            </View>

            <View style={styles.actions}>
              <Pressable
                style={[styles.btn, styles.saveBtn]}
                disabled={isLoading}
                onPress={handleSaveOrUpdate}
              >
                <Text style={styles.btnText}>
                  {savedProfile ? 'Cập nhật hồ sơ' : 'Lưu hồ sơ'}
                </Text>
              </Pressable>

              <Pressable
                style={[styles.btn, styles.deleteBtn]}
                disabled={isLoading}
                onPress={handleRequestDelete}
              >
                <Text style={styles.btnText}>Xóa hồ sơ</Text>
              </Pressable>
            </View>

            <Pressable style={styles.secondaryBtn} onPress={handleResetForm}>
              <Text style={styles.secondaryText}>
                {savedProfile ? 'Khôi phục bản lưu' : 'Làm trống form'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.previewCard}>
            <Text style={styles.previewHeading}>Hồ sơ đang lưu trữ</Text>
            {savedProfile ? (
              <View style={styles.previewList}>
                <Text style={styles.previewItem}>
                  <Text style={styles.bold}>Mã SV:</Text> {savedProfile.studentId}
                </Text>
                <Text style={styles.previewItem}>
                  <Text style={styles.bold}>Họ tên:</Text> {savedProfile.fullName}
                </Text>
                <Text style={styles.previewItem}>
                  <Text style={styles.bold}>Lớp:</Text> {savedProfile.className}
                </Text>
                <Text style={styles.previewItem}>
                  <Text style={styles.bold}>Email:</Text> {savedProfile.email}
                </Text>
                <Text style={styles.previewItem}>
                  <Text style={styles.bold}>Sở thích:</Text> {savedProfile.hobbies}
                </Text>
                <Text style={styles.metaText}>
                  Cập nhật lúc: {savedProfile.updatedAt}
                </Text>
              </View>
            ) : (
              <Text style={styles.emptyText}>
                Hiện chưa có dữ liệu hồ sơ nào trong bộ nhớ.
              </Text>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        transparent
        visible={deleteModalVisible}
        animationType="fade"
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Xác nhận xóa hồ sơ</Text>
            <Text style={styles.modalMessage}>
              Bạn có chắc chắn muốn xóa toàn bộ hồ sơ cá nhân đã lưu không?
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={styles.cancelText}>Hủy bỏ</Text>
              </Pressable>
              <Pressable style={styles.confirmDeleteBtn} onPress={performDelete}>
                <Text style={styles.confirmDeleteText}>Xóa</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  scrollContent: { padding: 18, gap: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  title: { fontSize: 23, fontWeight: '800', color: '#0F172A' },
  subtitle: { fontSize: 14, color: '#475569', marginTop: 4, marginBottom: 14 },
  feedbackBox: {
    backgroundColor: '#ECFDF5',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  feedbackError: { backgroundColor: '#FEF2F2' },
  feedbackText: { fontSize: 13, fontWeight: '600', color: '#065F46' },
  feedbackErrorText: { color: '#991B1B' },
  fieldGroup: { marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  btn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  saveBtn: { backgroundColor: '#2563EB' },
  deleteBtn: { backgroundColor: '#DC2626' },
  btnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  secondaryBtn: {
    marginTop: 10,
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
  },
  secondaryText: { color: '#0F172A', fontWeight: '700', fontSize: 14 },
  previewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  previewHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  previewList: { gap: 6 },
  previewItem: { fontSize: 14, color: '#1E293B' },
  bold: { fontWeight: '700', color: '#0F172A' },
  metaText: { fontSize: 12, color: '#64748B', marginTop: 6 },
  emptyText: { fontSize: 14, color: '#64748B' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalBox: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    gap: 12,
  },
  modalTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  modalMessage: { fontSize: 14, color: '#334155', lineHeight: 21 },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 6,
  },
  cancelBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  cancelText: { color: '#0F172A', fontWeight: '700' },
  confirmDeleteBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#DC2626',
  },
  confirmDeleteText: { color: '#FFFFFF', fontWeight: '700' },
});