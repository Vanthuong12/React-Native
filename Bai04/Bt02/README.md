# Bài tập 2: Ứng dụng sổ tay cá nhân (`NotebookApp`)

- **Học phần:** Bài 4 — Cơ sở dữ liệu và lưu trữ trên thiết bị di động
- **Tên bài nộp Expo:** `NotebookApp`
- **Repository:** `React-Native/Bai04/Bt02`
- **Link ứng dụng Expo:** `https://snack.expo.dev/@vanthuong/notebookapp`

## 1. Yêu cầu đã hoàn thành
- Thêm, sửa, xóa và tìm kiếm ghi chú (theo mã, tiêu đề, nội dung, danh mục).
- Mỗi ghi chú gồm: `id` (mã), `title` (tiêu đề), `content` (nội dung), `category` (danh mục) và `updatedAt` (ngày cập nhật).
- Hiển thị danh sách ghi chú bằng `FlatList`.
- Lưu danh sách ghi chú vào tệp `notes.json` bằng `expo-file-system` (có fallback an toàn khi chạy trên Web).
- Tự động đọc dữ liệu từ tệp khi khởi động ứng dụng; xử lý trường hợp tệp không tồn tại, rỗng hoặc dữ liệu JSON không hợp lệ.
- Sao lưu (`notes_backup.json`) và khôi phục dữ liệu kèm hộp thoại xác nhận.
- Hiển thị số lượng ghi chú theo từng danh mục.

## 2. Cấu trúc thư mục
```text
React-Native/Bai04/Bt02/
├── images/
│   ├── 01-home-list.png
│   ├── 02-create-edit.png
│   ├── 03-search-filter.png
│   ├── 04-cleared-notes.png
│   └── 05-restore-verified.png
├── App.js
├── package.json
└── README.md
```

## 3. Các đoạn code chính

### Đọc & chuẩn hóa dữ liệu `notes.json`
```javascript
const normalizeNotes = (rawText) => {
  if (!rawText || typeof rawText !== 'string') return [];
  const parsed = JSON.parse(rawText);
  if (!Array.isArray(parsed)) throw new Error('Invalid notes format');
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
```

### Đọc / ghi tệp bằng `expo-file-system`
```javascript
const writeStorage = async (fileUri, webKey, content) => {
  if (Platform.OS === 'web' || !fileUri) {
    memoryStore[webKey] = content;
    try {
      window.localStorage.setItem(webKey, content);
    } catch (err) {
      console.warn('localStorage fallback:', err);
    }
    return;
  }
  await FileSystem.writeAsStringAsync(fileUri, content, {
    encoding: FileSystem.EncodingType.UTF8,
  });
};
```

### Xóa toàn bộ dữ liệu trong `notes.json`
```javascript
const handleClearAll = () => {
  askConfirm(
    'Xóa toàn bộ ghi chú?',
    'Xóa hết danh sách hiện tại trong notes.json.',
    async () => {
      await saveNotes([], 'Đã xóa toàn bộ ghi chú trong notes.json.');
    }
  );
};
```

## 4. Hình ảnh sự thay đổi giao diện & kiểm thử
1. **Danh sách ghi chú & thống kê theo danh mục (10+ ghi chú):**
   ![Home List](images/01-home-list.png)
2. **Modal thêm / sửa ghi chú:**
   ![Create Edit](images/02-create-edit.png)
3. **Tìm kiếm & lọc theo danh mục:**
   ![Search Filter](images/03-search-filter.png)
4. **Đã xóa toàn bộ ghi chú trong `notes.json`:**
   ![Cleared Notes](images/04-cleared-notes.png)
5. **Khôi phục thành công & kiểm tra sau khi mở lại:**
   ![Restore Verified](images/05-restore-verified.png)

## 5. Kịch bản kiểm thử bắt buộc
1. Kiểm tra danh sách có ít nhất **10 ghi chú** rải ở các danh mục (hoặc thêm mới qua nút **+ Thêm**).
2. Bấm **Sao lưu**.
3. Bấm **Xóa hết** → **Xác nhận** (hiển thị *"Đã xóa toàn bộ ghi chú trong notes.json."* và `0 ghi chú`).
4. Bấm **Khôi phục** → **Xác nhận** (đủ 10+ ghi chú quay lại), sau đó tải lại ứng dụng để xác nhận dữ liệu vẫn giữ nguyên.