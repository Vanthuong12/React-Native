import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as FileSystem from 'expo-file-system';

const CATEGORIES = ['Học tập', 'Công việc', 'Cá nhân', 'Ý tưởng'];
const NOTES_FILE = FileSystem.documentDirectory
  ? `${FileSystem.documentDirectory}notes.json`
  : null;
const BACKUP_FILE = FileSystem.documentDirectory
  ? `${FileSystem.documentDirectory}notes_backup.json`
  : null;
const WEB_NOTES_KEY = '@notebook_app_notes_v1';
const WEB_BACKUP_KEY = '@notebook_app_backup_v1';

const formatDate = (ts = Date.now()) => {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const normalizeNotes = (rawText) => {
  if (!rawText || typeof rawText !== 'string') return [];
  const parsed = JSON.parse(rawText);
  if (!Array.isArray(parsed)) {
    throw new Error('Invalid notes format');
  }
  return parsed
    .filter((item) => item && typeof item === 'object')
    .map((item, idx) => ({
      id: String(item.id || `NOTE-${Date.now()}-${idx}`),
      title: String(item.title || 'Không tiêu đề'),
      content: String(item.content || ''),
      category: CATEGORIES.includes(item.category) ? item.category : CATEGORIES[0],
      updatedAt: Number(item.updatedAt) || Date.now(),
    }));
};

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [statusMsg, setStatusMsg] = useState('');
  const [hasBackup, setHasBackup] = useState(false);

  const [editorVisible, setEditorVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [titleInput, setTitleInput] = useState('');
  const [contentInput, setContentInput] = useState('');
  const [categoryInput, setCategoryInput] = useState(CATEGORIES[0]);

  const [confirmState, setConfirmState] = useState({
    visible: false,
    title: '',
    message: '',
    onConfirm: null,
  });

  const readStorageFile = async (fileUri, webKey) => {
    if (Platform.OS === 'web' || !fileUri) {
      return window.localStorage.getItem(webKey);
    }
    const info = await FileSystem.getInfoAsync(fileUri);
    if (!info.exists) return null;
    return FileSystem.readAsStringAsync(fileUri, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  };

  const writeStorageFile = async (fileUri, webKey, content) => {
    if (Platform.OS === 'web' || !fileUri) {
      window.localStorage.setItem(webKey, content);
      return;
    }
    await FileSystem.writeAsStringAsync(fileUri, content, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  };

  const checkBackupExists = useCallback(async () => {
    try {
      if (Platform.OS === 'web' || !BACKUP_FILE) {
        setHasBackup(Boolean(window.localStorage.getItem(WEB_BACKUP_KEY)));
        return;
      }
      const info = await FileSystem.getInfoAsync(BACKUP_FILE);
      setHasBackup(Boolean(info.exists));
    } catch {
      setHasBackup(false);
    }
  }, []);

  const loadNotesFromFile = useCallback(async () => {
    setLoading(true);
    try {
      const raw = await readStorageFile(NOTES_FILE, WEB_NOTES_KEY);
      if (!raw) {
        setNotes([]);
        await writeStorageFile(NOTES_FILE, WEB_NOTES_KEY, JSON.stringify([]));
        setStatusMsg('Chưa có notes.json — đã khởi tạo tệp rỗng.');
      } else {
        const validNotes = normalizeNotes(raw);
        setNotes(validNotes);
        setStatusMsg(`Đã tải ${validNotes.length} ghi chú từ notes.json.`);
      }
    } catch {
      setNotes([]);
      await writeStorageFile(NOTES_FILE, WEB_NOTES_KEY, JSON.stringify([]));
      setStatusMsg('Dữ liệu notes.json không hợp lệ — đã khôi phục tệp rỗng an toàn.');
    } finally {
      await checkBackupExists();
      setLoading(false);
    }
  }, [checkBackupExists]);

  useEffect(() => {
    loadNotesFromFile();
  }, [loadNotesFromFile]);

  const saveNotesToFile = async (nextNotes, msg) => {
    const serialized = JSON.stringify(nextNotes, null, 2);
    await writeStorageFile(NOTES_FILE, WEB_NOTES_KEY, serialized);
    setNotes(nextNotes);
    if (msg) setStatusMsg(msg);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setTitleInput('');
    setContentInput('');
    setCategoryInput(CATEGORIES[0]);
    setEditorVisible(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setTitleInput(item.title);
    setContentInput(item.content);
    setCategoryInput(item.category);
    setEditorVisible(true);
  };

  const handleSaveNote = async () => {
    const cleanTitle = titleInput.trim();
    const cleanContent = contentInput.trim();
    if (!cleanTitle && !cleanContent) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tiêu đề hoặc nội dung ghi chú.');
      return;
    }

    const now = Date.now();
    let nextNotes;
    if (editingId) {
      nextNotes = notes.map((n) =>
        n.id === editingId
          ? {
              ...n,
              title: cleanTitle || 'Không tiêu đề',
              content: cleanContent,
              category: categoryInput,
              updatedAt: now,
            }
          : n
      );
      await saveNotesToFile(nextNotes, `Đã cập nhật ghi chú ${editingId}.`);
    } else {
      const newNote = {
        id: `N-${now.toString().slice(-6)}`,
        title: cleanTitle || 'Không tiêu đề',
        content: cleanContent,
        category: categoryInput,
        updatedAt: now,
      };
      nextNotes = [newNote, ...notes];
      await saveNotesToFile(nextNotes, `Đã thêm ghi chú ${newNote.id}.`);
    }
    setEditorVisible(false);
  };

  const askConfirm = (title, message, onConfirm) => {
    setConfirmState({ visible: true, title, message, onConfirm });
  };

  const handleDeleteNote = (item) => {
    askConfirm(
      'Xóa ghi chú?',
      `Bạn có chắc muốn xóa "${item.title}" (${item.id})?`,
      async () => {
        const nextNotes = notes.filter((n) => n.id !== item.id);
        await saveNotesToFile(nextNotes, `Đã xóa ghi chú ${item.id}.`);
      }
    );
  };

  const handleClearAll = () => {
    askConfirm(
      'Xóa toàn bộ ghi chú?',
      'Hành động này sẽ xóa hết danh sách hiện tại trong notes.json. Hãy sao lưu trước nếu cần.',
      async () => {
        await saveNotesToFile([], 'Đã xóa toàn bộ ghi chú trong notes.json.');
      }
    );
  };

  const handleBackup = async () => {
    try {
      const serialized = JSON.stringify(notes, null, 2);
      await writeStorageFile(BACKUP_FILE, WEB_BACKUP_KEY, serialized);
      setHasBackup(true);
      setStatusMsg(`Đã sao lưu ${notes.length} ghi chú thành công.`);
    } catch {
      setStatusMsg('Sao lưu dữ liệu thất bại.');
    }
  };

  const handleRestore = () => {
    askConfirm(
      'Khôi phục từ bản sao lưu?',
      'Dữ liệu hiện tại sẽ được thay thế bằng bản sao lưu gần nhất.',
      async () => {
        try {
          const raw = await readStorageFile(BACKUP_FILE, WEB_BACKUP_KEY);
          if (!raw) {
            setStatusMsg('Không tìm thấy bản sao lưu hợp lệ.');
            return;
          }
          const restored = normalizeNotes(raw);
          await saveNotesToFile(
            restored,
            `Đã khôi phục ${restored.length} ghi chú từ bản sao lưu.`
          );
        } catch {
          setStatusMsg('Bản sao lưu bị lỗi hoặc không hợp lệ.');
        }
      }
    );
  };

  const categoryCounts = useMemo(() => {
    const map = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
    for (const item of notes) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes.filter((item) => {
      const matchCat =
        selectedCategory === 'Tất cả' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [notes, search, selectedCategory]);

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.frame, Platform.OS === 'web' && styles.webFrame]}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Sổ tay cá nhân</Text>
            <Text style={styles.subtitle}>
              notes.json · {notes.length} ghi chú
            </Text>
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={openCreateModal}>
            <Text style={styles.addBtnText}>+ Thêm</Text>
          </TouchableOpacity>
        </View>

        {statusMsg ? (
          <View style={styles.statusBanner}>
            <Text style={styles.statusText}>{statusMsg}</Text>
          </View>
        ) : null}

        <View style={styles.statsRow}>
          {CATEGORIES.map((cat) => (
            <View key={cat} style={styles.statBox}>
              <Text style={styles.statNum}>{categoryCounts[cat] || 0}</Text>
              <Text style={styles.statLabel} numberOfLines={1}>
                {cat}
              </Text>
            </View>
          ))}
        </View>

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Tìm theo mã, tiêu đề, nội dung..."
          placeholderTextColor="#64748b"
          style={styles.searchInput}
        />

        <View style={styles.filterRow}>
          {['Tất cả', ...CATEGORIES].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.secBtn} onPress={handleBackup}>
            <Text style={styles.secBtnText}>Sao lưu</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.secBtn, !hasBackup && styles.btnDisabled]}
            disabled={!hasBackup}
            onPress={handleRestore}
          >
            <Text style={styles.secBtnText}>Khôi phục</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dangerBtn} onPress={handleClearAll}>
            <Text style={styles.dangerBtnText}>Xóa hết</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>Không có ghi chú phù hợp.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.noteCard}>
              <View style={styles.noteTop}>
                <Text style={styles.noteId}>{item.id}</Text>
                <Text style={styles.noteCat}>{item.category}</Text>
              </View>
              <Text style={styles.noteTitle}>{item.title}</Text>
              {item.content ? (
                <Text style={styles.noteContent} numberOfLines={3}>
                  {item.content}
                </Text>
              ) : null}
              <View style={styles.noteFooter}>
                <Text style={styles.noteDate}>{formatDate(item.updatedAt)}</Text>
                <View style={styles.noteActions}>
                  <TouchableOpacity onPress={() => openEditModal(item)}>
                    <Text style={styles.editLink}>Sửa</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDeleteNote(item)}>
                    <Text style={styles.deleteLink}>Xóa</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
      </View>

      <Modal
        transparent
        animationType="fade"
        visible={editorVisible}
        onRequestClose={() => setEditorVisible(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {editingId ? `Sửa ghi chú (${editingId})` : 'Thêm ghi chú mới'}
            </Text>

            <TextInput
              value={titleInput}
              onChangeText={setTitleInput}
              placeholder="Tiêu đề"
              placeholderTextColor="#64748b"
              style={styles.modalInput}
            />

            <TextInput
              value={contentInput}
              onChangeText={setContentInput}
              placeholder="Nội dung ghi chú"
              placeholderTextColor="#64748b"
              multiline
              numberOfLines={4}
              style={[styles.modalInput, styles.textArea]}
            />

            <View style={styles.filterRow}>
              {CATEGORIES.map((cat) => {
                const active = categoryInput === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setCategoryInput(cat)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setEditorVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSaveNote}>
                <Text style={styles.saveBtnText}>Lưu</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        transparent
        animationType="fade"
        visible={confirmState.visible}
        onRequestClose={() => setConfirmState((s) => ({ ...s, visible: false }))}
      >
        <View style={styles.backdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{confirmState.title}</Text>
            <Text style={styles.modalBody}>{confirmState.message}</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setConfirmState((s) => ({ ...s, visible: false }))}
              >
                <Text style={styles.cancelBtnText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmDangerBtn}
                onPress={async () => {
                  const fn = confirmState.onConfirm;
                  setConfirmState({
                    visible: false,
                    title: '',
                    message: '',
                    onConfirm: null,
                  });
                  if (fn) await fn();
                }}
              >
                <Text style={styles.saveBtnText}>Xác nhận</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#060913' },
  centered: {
    flex: 1,
    backgroundColor: '#060913',
    justifyContent: 'center',
    alignItems: 'center',
  },
  frame: {
    flex: 1,
    width: '100%',
    alignSelf: 'center',
    padding: 16,
    gap: 10,
    backgroundColor: '#0b1120',
  },
  webFrame: {
    maxWidth: 440,
    marginVertical: 14,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: { color: '#f8fafc', fontSize: 22, fontWeight: '800' },
  subtitle: { color: '#94a3b8', fontSize: 12.5, marginTop: 2 },
  addBtn: {
    backgroundColor: '#38bdf8',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
  },
  addBtnText: { color: '#060913', fontWeight: '800', fontSize: 14 },
  statusBanner: {
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  statusText: { color: '#7dd3fc', fontSize: 12.5, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 6 },
  statBox: {
    flex: 1,
    backgroundColor: '#111827',
    borderColor: 'rgba(148, 163, 184, 0.16)',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 6,
    alignItems: 'center',
  },
  statNum: { color: '#38bdf8', fontSize: 16, fontWeight: '800' },
  statLabel: { color: '#94a3b8', fontSize: 10.5, marginTop: 2 },
  searchInput: {
    backgroundColor: '#111827',
    borderColor: 'rgba(148, 163, 184, 0.2)',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#f8fafc',
    fontSize: 14,
  },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.25)',
    backgroundColor: '#111827',
  },
  chipActive: { backgroundColor: '#38bdf8', borderColor: '#38bdf8' },
  chipText: { color: '#cbd5e1', fontSize: 12, fontWeight: '600' },
  chipTextActive: { color: '#060913', fontWeight: '700' },
  actionRow: { flexDirection: 'row', gap: 8 },
  secBtn: {
    flex: 1,
    backgroundColor: '#172033',
    borderColor: 'rgba(148, 163, 184, 0.25)',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: 'center',
  },
  secBtnText: { color: '#e2e8f0', fontSize: 12.5, fontWeight: '700' },
  dangerBtn: {
    backgroundColor: 'rgba(248, 113, 113, 0.14)',
    borderColor: 'rgba(248, 113, 113, 0.45)',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 9,
    alignItems: 'center',
  },
  dangerBtnText: { color: '#f87171', fontSize: 12.5, fontWeight: '700' },
  btnDisabled: { opacity: 0.4 },
  listContent: { gap: 8, paddingBottom: 24 },
  emptyBox: { paddingVertical: 32, alignItems: 'center' },
  emptyText: { color: '#64748b', fontSize: 14 },
  noteCard: {
    backgroundColor: '#111827',
    borderColor: 'rgba(148, 163, 184, 0.16)',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    gap: 5,
  },
  noteTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  noteId: { color: '#38bdf8', fontSize: 11.5, fontWeight: '700' },
  noteCat: {
    color: '#cbd5e1',
    fontSize: 11,
    backgroundColor: '#1e293b',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  noteTitle: { color: '#f8fafc', fontSize: 15.5, fontWeight: '700' },
  noteContent: { color: '#94a3b8', fontSize: 13.5, lineHeight: 19 },
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  noteDate: { color: '#64748b', fontSize: 11.5 },
  noteActions: { flexDirection: 'row', gap: 14 },
  editLink: { color: '#34d399', fontSize: 12.5, fontWeight: '700' },
  deleteLink: { color: '#f87171', fontSize: 12.5, fontWeight: '700' },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#111827',
    borderColor: 'rgba(148, 163, 184, 0.25)',
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    gap: 10,
  },
  modalTitle: { color: '#f8fafc', fontSize: 17, fontWeight: '800' },
  modalBody: { color: '#94a3b8', fontSize: 13.5, lineHeight: 20 },
  modalInput: {
    backgroundColor: '#0f172a',
    borderColor: 'rgba(148, 163, 184, 0.25)',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#f8fafc',
    fontSize: 14,
  },
  textArea: { minHeight: 96, textAlignVertical: 'top' },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },
  cancelBtnText: { color: '#e2e8f0', fontWeight: '600' },
  saveBtn: {
    flex: 1,
    backgroundColor: '#38bdf8',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },
  confirmDangerBtn: {
    flex: 1,
    backgroundColor: '#ef4444',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },
  saveBtnText: { color: '#060913', fontWeight: '800' },
});