import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const [statusText, setStatusText] = useState(
    'Chưa có thao tác nào được thực hiện.'
  );
  const [lastAction, setLastAction] = useState('Sẵn sàng');
  const [sessionActive, setSessionActive] = useState(true);

  const [dialog, setDialog] = useState({
    visible: false,
    title: '',
    message: '',
    confirmText: 'Đồng ý',
    cancelText: 'Hủy bỏ',
    onConfirm: null,
    onCancel: null,
  });

  const closeDialog = () =>
    setDialog((prev) => ({ ...prev, visible: false }));

  const openConfirm = ({
    title,
    message,
    confirmText,
    cancelText,
    onConfirm,
    onCancel,
  }) => {
    if (Platform.OS === 'web') {
      setDialog({
        visible: true,
        title,
        message,
        confirmText,
        cancelText,
        onConfirm: () => {
          closeDialog();
          onConfirm?.();
        },
        onCancel: () => {
          closeDialog();
          onCancel?.();
        },
      });
      return;
    }

    Alert.alert(title, message, [
      { text: cancelText, style: 'cancel', onPress: onCancel },
      { text: confirmText, style: 'destructive', onPress: onConfirm },
    ]);
  };

  const handleSave = () => {
    setLastAction('Lưu thông tin');
    setStatusText('Đã lưu thông tin thành công.');
    if (Platform.OS === 'web') {
      setDialog({
        visible: true,
        title: 'Thông báo',
        message: 'Lưu thông tin thành công!',
        confirmText: 'OK',
        cancelText: '',
        onConfirm: closeDialog,
        onCancel: closeDialog,
      });
      return;
    }
    Alert.alert('Thông báo', 'Lưu thông tin thành công!', [{ text: 'OK' }]);
  };

  const handleDelete = () => {
    openConfirm({
      title: 'Xác nhận xóa dữ liệu',
      message: 'Bạn có chắc chắn muốn xóa dữ liệu này không?',
      confirmText: 'Đồng ý',
      cancelText: 'Hủy bỏ',
      onConfirm: () => {
        setLastAction('Đã xóa');
        setStatusText('Đã đồng ý xóa dữ liệu.');
      },
      onCancel: () => {
        setLastAction('Hủy xóa');
        setStatusText('Đã hủy bỏ thao tác xóa dữ liệu.');
      },
    });
  };

  const handleExit = () => {
    openConfirm({
      title: 'Xác nhận thoát',
      message: 'Bạn có muốn kết thúc phiên làm việc hiện tại không?',
      confirmText: 'Thoát',
      cancelText: 'Ở lại',
      onConfirm: () => {
        setSessionActive(false);
        setLastAction('Đã thoát');
        setStatusText('Phiên làm việc đã kết thúc.');
      },
      onCancel: () => {
        setLastAction('Tiếp tục');
        setStatusText('Người dùng chọn tiếp tục phiên làm việc.');
      },
    });
  };

  const handleRestartSession = () => {
    setSessionActive(true);
    setLastAction('Khởi động lại');
    setStatusText('Đã bắt đầu phiên làm việc mới.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.card}>
        <Text style={styles.badge}>Bài 3 • Alert API</Text>
        <Text style={styles.title}>Ứng dụng xác nhận thao tác</Text>
        <Text style={styles.subtitle}>
          Nhấn các nút bên dưới để kiểm tra hộp thoại xác nhận.
        </Text>

        <View style={styles.actions}>
          <Pressable
            style={[
              styles.btn,
              styles.saveBtn,
              !sessionActive && styles.disabled,
            ]}
            disabled={!sessionActive}
            onPress={handleSave}
          >
            <Text style={styles.btnText}>Lưu thông tin</Text>
          </Pressable>

          <Pressable
            style={[
              styles.btn,
              styles.deleteBtn,
              !sessionActive && styles.disabled,
            ]}
            disabled={!sessionActive}
            onPress={handleDelete}
          >
            <Text style={styles.btnText}>Xóa dữ liệu</Text>
          </Pressable>

          <Pressable
            style={[
              styles.btn,
              styles.exitBtn,
              !sessionActive && styles.disabled,
            ]}
            disabled={!sessionActive}
            onPress={handleExit}
          >
            <Text style={styles.btnText}>Thoát</Text>
          </Pressable>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Kết quả lựa chọn</Text>
          <Text style={styles.resultAction}>Trạng thái: {lastAction}</Text>
          <Text style={styles.resultText}>{statusText}</Text>
        </View>

        {!sessionActive && (
          <Pressable style={styles.reopenBtn} onPress={handleRestartSession}>
            <Text style={styles.reopenText}>Mở lại phiên làm việc</Text>
          </Pressable>
        )}
      </View>

      <Modal
        transparent
        visible={dialog.visible}
        animationType="fade"
        onRequestClose={closeDialog}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{dialog.title}</Text>
            <Text style={styles.modalMessage}>{dialog.message}</Text>
            <View style={styles.modalActions}>
              {dialog.cancelText ? (
                <Pressable style={styles.cancelBtn} onPress={dialog.onCancel}>
                  <Text style={styles.cancelText}>{dialog.cancelText}</Text>
                </Pressable>
              ) : null}
              <Pressable style={styles.confirmBtn} onPress={dialog.onConfirm}>
                <Text style={styles.confirmText}>{dialog.confirmText}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    padding: 24,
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
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
    marginTop: 6,
    marginBottom: 20,
  },
  actions: {
    gap: 12,
  },
  btn: {
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveBtn: { backgroundColor: '#16A34A' },
  deleteBtn: { backgroundColor: '#DC2626' },
  exitBtn: { backgroundColor: '#334155' },
  disabled: { opacity: 0.45 },
  btnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  resultBox: {
    marginTop: 22,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    gap: 6,
  },
  resultLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
  },
  resultAction: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  resultText: {
    fontSize: 15,
    color: '#1E293B',
  },
  reopenBtn: {
    marginTop: 14,
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  reopenText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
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
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  modalMessage: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 22,
  },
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
  cancelText: {
    color: '#0F172A',
    fontWeight: '700',
  },
  confirmBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#2563EB',
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});