import React, { useState } from 'react';
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [fallbackClipboard, setFallbackClipboard] = useState('');
  const [feedback, setFeedback] = useState('Sẵn sàng thao tác với Clipboard.');
  const [isError, setIsError] = useState(false);

  const notify = (title, message, error = false) => {
    setFeedback(message);
    setIsError(error);
    if (Platform.OS !== 'web') {
      Alert.alert(title, message);
    }
  };

  const handleCopy = async () => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      notify('Thông báo', 'Vui lòng nhập nội dung trước khi sao chép.', true);
      return;
    }

    Keyboard.dismiss();
    setFallbackClipboard(inputText);

    try {
      await Clipboard.setStringAsync(inputText);
      notify('Đã sao chép', 'Nội dung đã được sao chép vào Clipboard.', false);
    } catch (err) {
      if (Platform.OS === 'web' && navigator?.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(inputText);
          notify('Đã sao chép', 'Nội dung đã được sao chép vào Clipboard.', false);
          return;
        } catch {
          notify(
            'Đã lưu tạm',
            'Trình duyệt chặn Clipboard, đã lưu tạm để dán.',
            false
          );
          return;
        }
      }
      notify('Đã lưu tạm', 'Đã lưu tạm nội dung để dán.', false);
    }
  };

  const handlePaste = async () => {
    try {
      const content = await Clipboard.getStringAsync();
      if (content) {
        setPastedText(content);
        notify('Đã dán', 'Đã lấy nội dung từ Clipboard.', false);
        return;
      }
    } catch (err) {
      if (Platform.OS === 'web' && navigator?.clipboard?.readText) {
        try {
          const webContent = await navigator.clipboard.readText();
          if (webContent) {
            setPastedText(webContent);
            notify('Đã dán', 'Đã lấy nội dung từ Clipboard.', false);
            return;
          }
        } catch {
          // Bỏ qua, dùng fallback bên dưới
        }
      }
    }

    if (fallbackClipboard) {
      setPastedText(fallbackClipboard);
      notify('Đã dán', 'Đã dán nội dung (chế độ dự phòng Web).', false);
    } else {
      notify('Clipboard trống', 'Chưa có nội dung nào trong Clipboard.', true);
    }
  };

  const handleClear = () => {
    setInputText('');
    setPastedText('');
    setFallbackClipboard('');
    Keyboard.dismiss();
    notify('Đã xóa', 'Đã xóa nội dung nhập và nội dung đã dán.', false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.card}>
        <Text style={styles.badge}>Bài 3 • Clipboard API</Text>
        <Text style={styles.title}>Ứng dụng sao chép văn bản</Text>
        <Text style={styles.subtitle}>
          Nhập văn bản, sao chép (tự ẩn bàn phím), dán hoặc xóa.
        </Text>

        <View style={styles.inputHeader}>
          <Text style={styles.label}>Nội dung văn bản</Text>
          <Text style={styles.counter}>{inputText.length} ký tự</Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Nhập nội dung cần sao chép..."
          placeholderTextColor="#94A3B8"
          multiline
          value={inputText}
          onChangeText={(text) => {
            setInputText(text);
            if (isError && text.trim()) setIsError(false);
          }}
        />

        <View style={styles.actions}>
          <Pressable style={[styles.btn, styles.copyBtn]} onPress={handleCopy}>
            <Text style={styles.btnText}>Sao chép</Text>
          </Pressable>

          <Pressable style={[styles.btn, styles.pasteBtn]} onPress={handlePaste}>
            <Text style={styles.btnText}>Dán</Text>
          </Pressable>

          <Pressable style={[styles.btn, styles.clearBtn]} onPress={handleClear}>
            <Text style={styles.btnText}>Xóa</Text>
          </Pressable>
        </View>

        <View style={[styles.feedbackBox, isError && styles.feedbackError]}>
          <Text
            style={[styles.feedbackText, isError && styles.feedbackErrorText]}
          >
            {feedback}
          </Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Nội dung đã dán từ Clipboard</Text>
          <Text style={styles.resultText}>
            {pastedText ? pastedText : 'Chưa có nội dung được dán.'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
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
    marginBottom: 10,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
    marginTop: 4,
    marginBottom: 18,
  },
  inputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  counter: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563EB',
  },
  input: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  btn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  copyBtn: { backgroundColor: '#2563EB' },
  pasteBtn: { backgroundColor: '#0D9488' },
  clearBtn: { backgroundColor: '#DC2626' },
  btnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  feedbackBox: {
    marginTop: 14,
    backgroundColor: '#ECFDF5',
    borderRadius: 12,
    padding: 12,
  },
  feedbackError: {
    backgroundColor: '#FEF2F2',
  },
  feedbackText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#065F46',
  },
  feedbackErrorText: {
    color: '#991B1B',
  },
  resultBox: {
    marginTop: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 14,
    gap: 6,
  },
  resultLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
  },
  resultText: {
    fontSize: 15,
    color: '#0F172A',
    lineHeight: 22,
  },
});